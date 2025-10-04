if(process.env.NODE_ENV!="production"){
    require('dotenv').config();
}
// console.log(process.env.secret);
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const mongo_url = "mongodb://127.0.0.1:27017/musemate";
const Listing = require("./models/listing")
const methodOverride = require("method-override")
const engine = require("ejs-mate");
const { wrap } = require('module');
const listingRouter  = require("./routes/listing.js")
const reviewRouter = require("./routes/review.js")
const userRouter  = require("./routes/user.js")
const session = require("express-session");
const flash = require('connect-flash')
const MongoStore = require('connect-mongo');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require("./models/user.js");
const { serialize } = require('v8');
const bookingsRouter = require("./routes/booking.js");
var logger = require('morgan');

var authRouter = require('./routes/auth');
//implement sessions - kindly revisit the concep for bettr understanding
const sessionOptions={
    secret:"ijfekjfleklf",
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now() + 7 * 24 *60 *60*1000,
        maxAge:7 * 24 *60 *60*1000,
        httpOnly:true,  //for preventing cross scripting attacks
    }
}

const multer= require("multer");
const upload = multer({dest:'uploads/'})

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"/public")))
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: 'mongodb://localhost:27017/musemate', // or your actual connection string
    collectionName: 'sessions'
  })
}));
app.use(methodOverride("_method"));
app.engine("ejs",engine);

main()
.then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect(mongo_url);
}





app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    // console.log(res.locals.success)
    next();
})

//after shifting routes t the routes.listing.js
app.get("/",(req,res)=>{
    res.render("home.ejs");
})
app.use("/listings",listingRouter)
app.use("/listings/:id/reviews",reviewRouter)
app.use("/", userRouter);

app.use('/', authRouter);
app.use("/listings/:id/bookings", bookingsRouter);

//reviews route


//server side validation for review model


// app.all("*", (req, res, next) => {
//     next(new ExpressError(404, "Page Not Found"));
// });

// Generic Error Handler
app.use((err, req, res, next) => {
    const { statusCode = 500, message = "Something went wrong!" } = err;
    if (!err.message) err.message = "Something went wrong!";
    res.status(statusCode).render("error.ejs",{err})
});




app.listen(8080, ()=>{
    console.log("server is listening at 8080")
})