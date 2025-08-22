import express from 'express';
import { CreateProduct, DeleteProduct, GetAllProducts, GetProductById, UpdateProduct } from '../controllers/productcontroller.js';
import { AuthenticateUser, authorizeRole } from '../middleware/middleware.js';
import upload from '../uploads/multer.js';

const productRouter = express.Router();

productRouter.get("/allproducts", GetAllProducts);         
productRouter.get("/product/:productId", GetProductById); 
productRouter.post("/create/product", AuthenticateUser, authorizeRole("Admin"), upload.single("image"), CreateProduct);
productRouter.put("/update/product/:productId", AuthenticateUser, authorizeRole("Admin"), upload.single("image"), UpdateProduct);
productRouter.delete("/delete/product/:productId", AuthenticateUser, authorizeRole("Admin"), DeleteProduct);

export default productRouter;
