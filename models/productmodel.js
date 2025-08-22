import mongoose from "mongoose";


const ProductSchema = new mongoose.Schema({
  Name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true,
  },
  price: {
    type: String,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  review: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Review"
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  }
})
const ProductModel = mongoose.model("Product", ProductSchema)
export default ProductModel