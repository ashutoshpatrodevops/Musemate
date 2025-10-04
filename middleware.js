const Listing = require("./models/listing")
const Review = require("./models/review")
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("./schema.js");
module.exports.isLoggedIn = (req,res,next)=>{
    // console.log(req.path) the path that we are willing to go which is relativw
    // there is alos req.originalurl which is the original complete url

    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","You Must be Logged In To Use This Service");
        return res.redirect("/login");
}
next();
    }

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner =async  (req,res,next)=>{
    let {id} = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req,res,next)=>{
    if (typeof req.body.listing.image === "string") {
    req.body.listing.image = req.body.listing.image
      .split(",")
      .map(url => url.trim())
      .filter(url => url !== "");
  }
  if (req.body.listing.geometry?.type) {
    req.body.listing.geometry.type = "Point";
  }

  
  if (req.body.listing.geometry?.coordinates) {
    req.body.listing.geometry.coordinates = req.body.listing.geometry.coordinates.map(Number);
  }
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errmsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errmsg);
    }
    else{
        next();
    }
}

module.exports.validateReview = (req,res,next)=>{
     let {error} = reviewSchema.validate(req.body);
    if(error){
        let errmsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errmsg);
    }
    else{
        next();
    }
}

module.exports.isReviewAuthor =async  (req,res,next)=>{
    let {id,reviewId} = req.params;
    let listing = await Review.findById(reviewId);
    if(!listing.author._id.equals(res.locals.currUser._id)){
        req.flash("error","You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}