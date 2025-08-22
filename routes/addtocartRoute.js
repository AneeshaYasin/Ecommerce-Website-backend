import express from "express";
import { AuthenticateUser } from "../middleware/middleware.js";
import {
  updateCart,
  deleteCart,
  getAllCarts,
  getCartById,
  CreateAddToCart,
} from "../controllers/addtocartcontroller.js";

const cartRouter = express.Router();
cartRouter.post("/CreateAddToCart/:productId", AuthenticateUser, CreateAddToCart);
cartRouter.put("/updateQuantity/:cartId/:productId", AuthenticateUser, updateCart);
cartRouter.delete("/deleteCart/:cartId/:productId", AuthenticateUser, deleteCart);
cartRouter.get("/getAllCarts", AuthenticateUser, getAllCarts);
cartRouter.get("/getCart/:cartId", AuthenticateUser, getCartById);

export default cartRouter;
