const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const initData = require("./data");
const Listing = require('../models/listing');
const mongo_url = "mongodb://127.0.0.1:27017/musemate";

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

const initDB = async()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj, owner:"686e5f5cf9e3cdf67bd2a556"}))
    await Listing.insertMany(initData.data);

    console.log("data was saved");
}

initDB();