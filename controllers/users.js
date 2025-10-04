const Listing = require("../models/listing")
const Review = require("../models/review")
const User = require("../models/user")
const Booking = require("../models/booking")

module.exports.renderSignupForm = (req,res)=>{
    res.render("users/signup.ejs");
}



module.exports.signup = async(req,res)=>{
    try{
        let {username, email, password} = req.body;
    const newUser = new User({email, username});
    const registeredUser = await User.register(newUser,password);
    req.login(registeredUser,(err)=>{
        if(err){
            return newxt(err);
        }
    req.flash("success", "Welcome To MuseMate");
    res.redirect("/listings");
    });
    }
    catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginForm = (req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login = async(req,res)=>{
    req.flash("success","Welcome Back to MuseMate!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logOut = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","You Have been Logged out");
        res.redirect("/listings");
    })
}

module.exports.renderdashBoard = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const bookings = await Booking.find({ owner: userId }).populate("listing");
    const reviews = await Review.find({ author: userId }).populate("listing");
    const listingsOwned = await Listing.find({ owner: userId }); 
    res.render("users/dashboard.ejs", {
      currUser: req.user,
      bookings,      
      reviews,
      listingsOwned        
    });
  } catch (err) {
    next(err);
  }
};