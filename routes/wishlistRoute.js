import express from "express";
import { CreateWishlist, deleteWishlist, GetAllWishlists, GetWishlistById, removeProductFromWishlist, UpdateWishlist, } from "../controllers/wishlistcontroller.js";
import { AuthenticateUser, authorizeRole } from "../middleware/middleware.js";

const wishlistRouter = express.Router();
wishlistRouter.post("/wishlist", AuthenticateUser, CreateWishlist);
wishlistRouter.get("/wishlist/:wishlistId", AuthenticateUser, authorizeRole("User"), GetWishlistById);
wishlistRouter.get("/allwishlists", AuthenticateUser, GetAllWishlists);
wishlistRouter.delete("/remove/:wishlistId/:productId", AuthenticateUser, removeProductFromWishlist);
wishlistRouter.delete("/delete/wishlist/:wishlistId", AuthenticateUser, deleteWishlist);
wishlistRouter.put("/update/:wishlistId", AuthenticateUser, authorizeRole("User"), UpdateWishlist);

export default wishlistRouter;
