import Blog from "../models/blogmodel.js";

export const CreateBlog = async (req, res) => {
    try {
        const { title, content, author, image, tags } = req.body;
        if (!title || !content) {
            return res.status(400).json({ msg: "Title and Content are required" });
        }
        const userId = req.user.id
        const newBlog = new Blog({ title, content, author, image, tags, user: userId });
        await newBlog.save();
        res.status(201).json({ msg: "Blog created successfully", blog: newBlog });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetAllBlogs = async (req, res) => {
    try {
        const blogs = await Blog.find({}).populate("user");
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetBlogById = async (req, res) => {
    const { blogId } = req.params;
    try {
        const blog = await Blog.findById({ blogId }).populate("user");
        if (!blog) return res.status(404).json({ msg: "Blog not found" });
        res.status(200).json(blog);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const UpdateBlog = async (req, res) => {
    const { blogId } = req.params;
    const changes = req.body;
    if (!changes) {
        res.status(404).json("Changes required")
    }
    try {
        const updatedBlog = await Blog.findByIdAndUpdate(blogId, changes, { new: true });
        if (!updatedBlog) {
            return res.status(404).json({ msg: "Blog not found" });
        }
        res.status(200).json({ msg: "Blog updated successfully", updatedBlog });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};
export const DeleteBlog = async (req, res) => {
    const { blogId } = req.params;
    try {
        const blog = await Blog.findByIdAndDelete({ blogId });
        if (!blog) {
            return res.status(404).json("blog not found")
        }
        res.status(200).json("user deconsted successfully")
    } catch (error) {
        console.log(error)
        res.status(500).json({ msg: "Internal server error" })
    }
}

