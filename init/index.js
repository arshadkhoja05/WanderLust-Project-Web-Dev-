const mongoose=require("mongoose");
const initData = require("./data.js");
const Listing= require("../models/listings.js");


const MONGODB_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("Connected to Mongodb");
    }).catch((err) => {
        console.log("Error Connecting to Mongodb", err);
    });

async function main() {
    await mongoose.connect(MONGODB_URL);
}


const initDB = async()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj,
        owner:'6a069e63425caa3515d2953d',
}))
    await Listing.insertMany(initData.data);
    console.log("Data initialized");
}


initDB();