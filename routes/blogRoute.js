import express from 'express'
import { CreateBlog, DeleteBlog, GetAllBlogs, GetBlogById, UpdateBlog } from "../controllers/blogcontroller.js";
import { AuthenticateUser } from '../middleware/middleware.js';

const blogrouter = express.Router();

blogrouter.post("/create-blog", AuthenticateUser, CreateBlog);
blogrouter.get("/allblogs", GetAllBlogs);
blogrouter.get("/blog/:blogId", GetBlogById);
blogrouter.put("/update/blog/:blogId", UpdateBlog);
blogrouter.delete("/delete/blog/:blogId", DeleteBlog);

export default blogrouter;