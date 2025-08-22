import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    author: {
        type: String,
    },
    image: {
        type: String,
    },
    tags:
    {
        type: String
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
},
    {
        timestamps: true
    }
);

const BlogModel = mongoose.model("Blog", blogSchema);
export default BlogModel
