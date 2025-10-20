const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require("./reviews.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        filename:{
            type: String,
            default: "listingimage"
        },
        url:{
            type: String,
            set: v =>
                    v === "" || !v
                        ? "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWx8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000"
                        : v,
        },
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        },
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

listingSchema.post("findOneAndDelete", async(listing) => {
    if(listing){
        await Review.deleteMany({_id : {$in: listing.reviews}});
    }
});
const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;

// const mongoose = require('mongoose');
// const Schema = mongoose.Schema;
// const listingSchema = new Schema({
//     title: {
//         type: String,
//         required: true,
//     },
//     description: String,
//     image: {
//         type: String,
//         // default: "https://unsplash.com/photos/turned-on-pendant-lamps-mQ6wX5zfdUk",
//         set: v => v === ""
//             ? "https://unsplash.com/photos/turned-on-pendant-lamps-mQ6wX5zfdUk"
//             : v,
//     },
    
//     price: Number,
//     location: String,
//     country: String
// });

// const Listing = mongoose.model('Listing', listingSchema);
// module.exports = Listing;