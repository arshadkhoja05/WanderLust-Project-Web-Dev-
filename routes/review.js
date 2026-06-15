const express = require("express");
const router = express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js");
const {reviewSchema} = require("../schema.js");
const Listing = require("../models/listings.js");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middlewares.js")
const Review = require("../models/review.js");
const reviewControllers = require("../controllers/review.js")


//post review route

router.post("/",validateReview,isLoggedIn, wrapAsync(reviewControllers.postReview));


//delete review route

router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(reviewControllers.destroyReview))

module.exports=router;