import mongoose from "mongoose";
import Cart from "../models/addtocartmodel.js";
import User from "../models/usermodel.js";
import Product from "../models/productmodel.js";

// Helper
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const CreateAddToCart = async (req, res) => {
  const { productId } = req.params;
  const userId = req.user.id;

  if (!isValidObjectId(productId))
    return res.status(400).json({ message: "Invalid product ID" });

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Get user's cart or create new
    let cart = await Cart.findOne({ user: userId });

    if (!cart) {
      cart = new Cart({
        user: userId,
        items: [{ product: product._id, quantity: 1 }],
      });
    } else {
      // Check if product already exists in cart
      const index = cart.items.findIndex(
        (item) => item.product.toString() === productId
      );

      if (index === -1) {
        // Not in cart, push new product
        cart.items.push({ product: product._id, quantity: 1 });
      } else {
        // Already in cart, increment quantity
        cart.items[index].quantity += 1;
      }
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      cart,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// Get logged-in user's cart
export const getAllCarts = async (req, res) => {
  const userId = req.user.id;
  try {
    const cart = await Cart.findOne({ user: userId }).populate("items.product");
    if (!cart) return res.status(200).json({ success: true, cart: { items: [] } });
    return res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// Update quantity of a product
export const updateCart = async (req, res) => {
  const { cartId, productId } = req.params;
  const { quantity } = req.body;
  const userId = req.user.id;

  if (!isValidObjectId(cartId) || !isValidObjectId(productId))
    return res.status(400).json({ message: "Invalid cart or product ID" });

  try {
    const cart = await Cart.findOne({ _id: cartId, user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const index = cart.items.findIndex((item) => item.product.toString() === productId);
    if (index === -1) return res.status(404).json({ message: "Product not in cart" });

    cart.items[index].quantity = quantity;
    await cart.save();

    return res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

// Delete entire cart or specific product
export const deleteCart = async (req, res) => {
  const { cartId, productId } = req.params;
  const userId = req.user.id;

  try {
    const cart = await Cart.findOne({ _id: cartId, user: userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    if (productId) {
      // Remove specific product
      const index = cart.items.findIndex((item) => item.product.toString() === productId);
      if (index === -1) return res.status(404).json({ message: "Product not in cart" });

      cart.items.splice(index, 1);
      await cart.save();
      return res.status(200).json({ success: true, message: "Product removed", cart });
    } else {
      // Remove whole cart
      await Cart.findByIdAndDelete(cartId);
      return res.status(200).json({ success: true, message: "Cart deleted" });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};
// Get cart by ID
export const getCartById = async (req, res) => {
  const { cartId } = req.params;
  const userId = req.user.id;

  if (!isValidObjectId(cartId))
    return res.status(400).json({ message: "Invalid cart ID" });

  try {
    const cart = await Cart.findOne({ _id: cartId, user: userId }).populate("items.product");
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    return res.status(200).json({ success: true, cart });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};
