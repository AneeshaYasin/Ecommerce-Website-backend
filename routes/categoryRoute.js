import express from "express";
import { CreateCategory, DeleteCategory, GetAllCategories, GetCategoryById, UpdateCategory } from "../controllers/categorycontroller.js";
import { AuthenticateUser} from "../middleware/middleware.js";

const categoryrouter = express.Router();

categoryrouter.post("/category", AuthenticateUser, CreateCategory);
categoryrouter.get("/allcategory", GetAllCategories);
categoryrouter.get("/category/:categoryId", GetCategoryById);
categoryrouter.put("/update/category/:categoryId", UpdateCategory);
categoryrouter.delete("/delete/category/:categoryId", DeleteCategory);

export default categoryrouter;
