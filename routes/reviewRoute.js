import express from 'express'
import { CreateReview, DeleteReview, GetReviewById, GetReviews, UpdateReview } from '../controllers/reviewcontroller.js'
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js'

const reviewRouter = express.Router()
reviewRouter.post("/review", AuthenticateUser, authorizeRole("User"), CreateReview)
reviewRouter.get("/allreviews", AuthenticateUser, authorizeRole("User"), GetReviews)
reviewRouter.get("/review/:reviewId", AuthenticateUser, authorizeRole("User"), GetReviewById)
reviewRouter.put("/update/review/:reviewId", AuthenticateUser, authorizeRole("User"), UpdateReview)
reviewRouter.delete("/delete/review/:reviewId", AuthenticateUser, authorizeRole("User"), DeleteReview)

export default reviewRouter