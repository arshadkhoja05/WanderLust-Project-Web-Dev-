const mongoose=require("mongoose");
const initData = require("./data.js");
const Listing= require("../models/listings.js");


require("dotenv").config();

const MONGODB_URL = process.env.ATLASDB_URL;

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
        owner:'6a2fbcf866ec552d5120ec7a',
}))
    await Listing.insertMany(initData.data);
    console.log("Data initialized");
}


initDB();