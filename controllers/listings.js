
const Listing = require("../models/listing")
const {listingSchema} = require("../schema")

module.exports.index = async (req,res)=>{
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings,category:"",query:""});
}

module.exports.search = async (req, res) => {
  const { query, category } = req.query;
  const regex = new RegExp(escapeRegex(query || ""), "i");

  let filter = {
    $or: [
      { title: regex },
      { location: regex },
      { category: regex }
    ]
  };

  if (category && category !== "") {
    filter.category = category; // override for exact category filter
  }

  const foundListings = await Listing.find(filter);
  res.render('listings/index', {
    allListings: foundListings,
    query,
    category,
  });
};

function escapeRegex(text) {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}


module.exports.renderNewForm = (req,res)=>{
    if(!req.isAuthenticated()){
        req.flash("error","You Must be Logged In To Use This Service");
        return res.redirect("/login");
    }
    res.render("listings/new.ejs")
}

module.exports.showListing = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({
        path:"reviews",
        populate:{
            path:"author",
        },
    })
    .populate("owner");
    if(!listing){
            req.flash("error", "Listing you requested for doesnot exist");
            return res.redirect("/listings")
    }
    res.render("listings/show.ejs",{listing})
}

module.exports.createListing = async (req, res, next) => {
  try {
    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    /* ---------- Geocode ---------- */
    const locationQuery = encodeURIComponent(newListing.location);
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${locationQuery}`;
    const geoResponse = await fetch(url, {
      headers: { 'User-Agent': 'MuseMateApp/1.0' }
    });
    const geoData = await geoResponse.json();

    if (!geoData.length) {
      req.flash('error', 'Invalid location. Please try again.');
      return res.redirect('/listings/new');
    }

    const { lat, lon } = geoData[0];
    newListing.geometry = {
      type: 'Point',
      coordinates: [parseFloat(lon), parseFloat(lat)]
    };

    /* ---------- Images ---------- */
    newListing.image = { url: [], filename: [] };      // make sure the keys exist
    req.files.forEach(f => {
      newListing.image.url.push(f.path);
      newListing.image.filename.push(f.filename);
    });

    await newListing.save();
    req.flash('success', 'New listing created successfully!');
    res.redirect(`/listings/${newListing._id}`);
  } catch (err) {
    next(err);
  }
};

module.exports.renderEditForm = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs",{listing})
}

// UPDATE  (optional add‑more‑images support)
module.exports.updateListing = async (req, res) => {
  const { id } = req.params;

  // Step 1: update the scalar/text fields
  const listing = await Listing.findByIdAndUpdate(id, req.body.listing, { new: true });

  // Step 2: if user uploaded more images, append them
  if (req.files && req.files.length) {
    req.files.forEach(f => {
      listing.image.url.push(f.path);
      listing.image.filename.push(f.filename);
    });
    await listing.save();
  }

  req.flash("success", "Listing updated successfully!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing deleted sucessfully");
    res.redirect("/listings");  
}












// module.exports.createListing = async(req,res,next)=>{
//     let url = req.file.path;
//     let filename = req.file.filename;
//     const newListing = new Listing(req.body.listing);
//     newListing.owner = req.user._id;
//     newListing.image= {url, filename}
//     await newListing.save();
//     req.flash("success", "new Listing created sucessfully");
//     res.redirect("/listings");
// }


// module.exports.updateListing = async(req,res)=>{
//     let {id} = req.params;
//     await Listing.findByIdAndUpdate(id,{...req.body.listing})
//     req.flash("success", "Listing updated sucessfully");
//     res.redirect(`/listings/${id}`);
// }