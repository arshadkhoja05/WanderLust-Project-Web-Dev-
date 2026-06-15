const express = require("express");
const router = express.Router();
const multer = require("multer")
const {cloudinary, storage} = require("../cloudConfig.js")
const upload = multer({ storage })


const wrapAsync = require("../utils/wrapAsync.js")
const Listing = require("../models/listings.js");
const { isLoggedIn, isOwner, validateListing } = require("../middlewares.js");
const listingControllers = require("../controllers/listing.js")

router
    .route("/")
    .get( wrapAsync(listingControllers.index))
    .post( isLoggedIn, validateListing, upload.single("listing[image]"), wrapAsync(listingControllers.createListing));

//New Route
router.get("/new", isLoggedIn, listingControllers.renderNewForm)

router
    .route("/:id")
    .get( wrapAsync(listingControllers.showListing))
    .put( isLoggedIn, isOwner,upload.single("listing[image]"), validateListing, wrapAsync(listingControllers.updateListing))
    .delete( isLoggedIn, isOwner, wrapAsync(listingControllers.destroyListing))


//Edit Route

router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingControllers.renderEditForm))



module.exports = router;