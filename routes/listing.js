const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");


router
    .route("/")
    .get(wrapAsync(listingController.index))//index route to show all listings
    .post(
        isLoggedIn,
        validateListing,
        wrapAsync(listingController.createListing)
    );//Create route to add new listing to the database


//New route to show form to create new listing
router.get('/new',isLoggedIn,listingController.renderNewForm);

router
    .route("/:id")
    .get(wrapAsync(listingController.showListing))//show route to show details of a particular listing
    .put(isLoggedIn,
        isOwner,
        validateListing,
        wrapAsync(listingController.updateListing)//Update route
    )
    .delete(
        isLoggedIn,
        isOwner,
        wrapAsync(listingController.destroyListing)
    );//Delete route

//Edit route
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;




//Update route
// app.put('/listings/:id', wrapAsync(async (req, res) => {
//     const { id } = req.params;
//     const { title, description, price, location, country, image } = req.body.listing;

//     await Listing.findByIdAndUpdate(id, {
//         $set: {
//             title,
//             description,
//             price,
//             location,
//             country,
//             // nested field properly set, default if empty
//             "image.url": image?.url || "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?fm=jpg&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWx8ZW58MHx8MHx8fDA%3D&ixlib=rb-4.1.0&q=60&w=3000"
//         }
//     });

//     res.redirect("/listings");
// })
// );