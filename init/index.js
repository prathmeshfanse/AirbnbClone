const mongoose = require('mongoose');
const initData = require('./data');
const Listing = require('../models/listing.js');
const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

main()
    .then(() => {
        console.log("Database connected");
    })
    .catch(err => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({ //Adding owner property in db afterwards
        ...obj,
        owner: "68f3bf8b14dbcd5148c676db",
    }));
        
    await Listing.insertMany(initData.data);
    console.log("Database initialized with data");
    mongoose.connection.close();    
}

initDB();
