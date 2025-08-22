import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    UserName: {
        type: String,
        required: true,

    },
    Email: {
        type: String,
        required: true,
        unique: true
    },
    Password: {
        type: String,
        required: true,
        minlength: [8, 'Password must be at least 8 characters long']
    },
    Address: {
        type: String,
        required: true,
    },
    Phone: {
        type: String,
        required: true,
        unique: true
    },
    Avatar: {
        type: String,
        required: true
    },
    Role: {
        type: String,
        default: "User",
        enum: ["User", "Admin"],
    },
    wishlist: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Wishlist"
    },
    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "CartItems"
    },
    order: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Order"
    }
})
const Usermodel = mongoose.model("User", UserSchema)
export default Usermodel