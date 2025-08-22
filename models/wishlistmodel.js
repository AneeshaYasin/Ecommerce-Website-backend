import mongoose from 'mongoose'

const WhislistSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    items:[
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true,
            },
        }
    ]
})

const WishlistModel = mongoose.model('Whislist', WhislistSchema);
export default WishlistModel;
