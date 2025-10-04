const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review  = require("./review")
const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url: [String],
    filename:[String]
  },
  price: Number,
  location: String,
  country: String, // changed from "Country"
  category: {
    type: String,
    required: true,
    enum: [
      "Art Museums",
      "History Museums",
      "Science Museums",
      "Technology & Innovation Museums",
      "Biographical Museums",
      "War & Military Museums",
      "Fashion & Textile Museums",
      "Aviation & Aerospace Museums"
    ]
  },
  geometry: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
      required: true
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  opening: String, // e.g., "09:00"
  closing: String, // e.g., "18:00"
  reviews:[
    {
      type:Schema.Types.ObjectId,
      ref:"Review"
    }
  ],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User"
  }
}, { timestamps: true });

listingSchema.post("findOneAndDelete",async(listing)=>{
  if(listing){
  await Review.deleteMany({_id:{$in:listing.reviews}});
  }
})


const Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;
