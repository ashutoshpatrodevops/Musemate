const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Listing  = require("./listing")
const User = require("./user");
const { required } = require('joi');
const bookingSchema = new Schema({
    owner: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
   visitors: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    age: {
      type: Number,
      min: 0,
      required: true
    }
  }],
  phone: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  identityType: {
    type: String,
    enum: ["aadhaar", "pan card", "voter-id", "passport", "driving-licence"],
    required: true
  },
  listing: {
    type: Schema.Types.ObjectId,
    ref: "Listing",
    required: true
  },
  address:{
    type:String,
    required:true,
  },
  preferredDate: {
    type: Date,        
    required: true
  },
  preferredTime: {
    type: String,        
    required: true
  },
  bookedAt: {
    type: Date,
    default: Date.now
  }
})

module.exports = mongoose.model("Booking", bookingSchema);