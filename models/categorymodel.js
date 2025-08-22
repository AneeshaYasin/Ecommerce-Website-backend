import mongoose from 'mongoose'

const CategorySchema = new mongoose.Schema({
    name: {
        type: String,
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
    }
})

const CategoryModel = mongoose.model("Category", CategorySchema)
export default CategoryModel