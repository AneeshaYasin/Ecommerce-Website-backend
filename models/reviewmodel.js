import mongoose from 'mongoose'

const ReviewSchema = new mongoose.Schema({
    rating: {
        type: Number
    },
    comment: {
        type: String
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
})
const ReviewModel = mongoose.model("Review", ReviewSchema)
export default ReviewModel