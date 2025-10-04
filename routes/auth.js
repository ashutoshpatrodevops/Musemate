const express = require('express');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oidc');
const User = require('../models/user'); // Adjust path if needed
const router = express.Router();

// ✅ Google OAuth Strategy
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/oauth2/redirect/google',
  scope: ['profile', 'email']
}, async function verify(issuer, profile, done) {
  try {
    let user = await User.findOne({ googleId: profile.id });

    if (!user) {
      user = await User.create({
        username: profile.displayName,
        googleId: profile.id,
        email: profile.emails?.[0]?.value
      });
    }

    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

// ✅ Login page (local + Google option)
router.get('/login', (req, res) => {
  res.render('login'); // EJS login view
});

// ✅ Google login redirect
router.get('/login/federated/google', passport.authenticate('google'));

// ✅ Google OAuth callback
router.get('/oauth2/redirect/google',
  passport.authenticate('google', {
    successRedirect: '/listings',     // Redirect to homepage or dashboard
    failureRedirect: '/login' // Redirect back on failure
  })
);


router.get('/logout', (req, res, next) => {
  req.logout(function(err) {
    if (err) return next(err);
    res.redirect('/listings');
  });
});

module.exports = router;
