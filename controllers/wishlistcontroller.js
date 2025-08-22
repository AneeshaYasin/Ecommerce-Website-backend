import Wishlist from "../models/wishlistmodel.js";

// ✅ Add product to wishlist
export const CreateWishlist = async (req, res) => {
    try {
        const { product } = req.body;
        const userId = req.user.id;

        if (!product) {
            return res.status(400).json({ message: "Product ID is required" });
        }

        // check if wishlist exists for user
        let wishlist = await Wishlist.findOne({ user: userId });

        if (!wishlist) {
            // create new wishlist if not exists
            wishlist = new Wishlist({ user: userId, items: [{ product }] });
        } else {
            // check if product already exists
            const exists = wishlist.items.some(
                (item) => item.product.toString() === product
            );
            if (exists) {
                return res.status(400).json({ message: "Product already in wishlist" });
            }
            wishlist.items.push({ product });
        }

        await wishlist.save();

        res.status(201).json({
            success: true,
            message: "Product added to wishlist",
            wishlist,
        });
    } catch (error) {
        console.error("CreateWishlist error:", error);
        res.status(500).json({ message: "Internal server error", error });
    }
};

// ✅ Get all wishlists of logged in user
export const GetAllWishlists = async (req, res) => {
    try {
        const userId = req.user.id;
        const wishlists = await Wishlist.find({ user: userId }).populate(
            "items.product"
        );
        res.status(200).json(wishlists);
    } catch (error) {
        console.error("GetAllWishlists error:", error);
        res.status(500).json({ message: "Internal server error", error });
    }
};

// ✅ Get wishlist by Id
export const GetWishlistById = async (req, res) => {
    try {
        const { wishlistId } = req.params;
        const wishlist = await Wishlist.findById(wishlistId)
            .populate("user")
            .populate("items.product");

        if (!wishlist) {
            return res.status(404).json({ message: "Wishlist not found" });
        }

        res.status(200).json(wishlist);
    } catch (error) {
        console.error("GetWishlistById error:", error);
        res.status(500).json({ message: "Internal server error", error });
    }
};

// ✅ Delete entire wishlist
export const deleteWishlist = async (req, res) => {
    try {
        const { wishlistId } = req.params;
        const wishlist = await Wishlist.findByIdAndDelete(wishlistId);
        if (!wishlist) {
            return res.status(404).json({ message: "Wishlist not found" });
        }
        res.status(200).json({ message: "Wishlist deleted successfully" });
    } catch (error) {
        console.error("DeleteWishlist error:", error);
        res.status(500).json({ message: "Internal server error", error });
    }
};

// ✅ Remove single product from wishlist
export const removeProductFromWishlist = async (req, res) => {
    try {
        const { wishlistId, productId } = req.params;

        if (!productId) {
            return res.status(400).json({ message: "Product ID is required" });
        }

        const wishlist = await Wishlist.findById(wishlistId);
        if (!wishlist) {
            return res.status(404).json({ message: "Wishlist not found" });
        }

        // Filter out the product
        wishlist.items = wishlist.items.filter(
            (item) => item.product.toString() !== productId
        );

        await wishlist.save();

        res.status(200).json({
            message: "Product removed from wishlist successfully",
            wishlist,
        });
    } catch (error) {
        console.error("RemoveProductFromWishlist error:", error);
        res.status(500).json({ message: "Internal server error", error });
    }
};

// ✅ Update wishlist (only to replace items array)
export const UpdateWishlist = async (req, res) => {
    const { wishlistId } = req.params;
    const { items } = req.body; // frontend should send items as [{ product: 'id' }, ...]
    
    if (!items || !Array.isArray(items)) {
        return res.status(400).json({ message: "Items array is required" });
    }

    try {
        const updatedWishlist = await Wishlist.findByIdAndUpdate(
            wishlistId,
            { items },
            { new: true }
        ).populate("items.product");

        if (!updatedWishlist) {
            return res.status(404).json({ message: "Wishlist not found" });
        }

        res.status(200).json({
            message: "Wishlist updated successfully",
            wishlist: updatedWishlist,
        });
    } catch (error) {
        console.error("UpdateWishlist error:", error);
        res.status(500).json({ message: "Internal Server Error", error });
    }
};
