import Order from "../models/ordermodel.js";

export const CreateOrder = async (req, res) => {
    try {
        const { paymentMethod, totalPrice, shipping, product } = req.body;
        const userId = req.user.id;
        if (!paymentMethod || !shipping || !totalPrice) {
            return res.status(400).json({ message: "All required fields must be provided" });
        }
        const newOrder = new Order({
            paymentMethod,
            totalPrice,
            shipping,
            user: userId,
            items: [{ product: product }]
        });
        await newOrder.save();
        res.status(201).json({ success: true, message: "Order created successfully", order: newOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const GetAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("user").populate("shipping").populate("items.product");
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const GetOrderById = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findById(orderId).populate("user").populate("items.product").populate("shipping");
        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const UpdateOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const updatedOrder = await Order.findByIdAndUpdate(orderId, req.body, { new: true }).populate("user").populate("items.product").populate("shipping");
        if (!updatedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.status(200).json({ message: "Order updated successfully", order: updatedOrder });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const DeleteOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const deletedOrder = await Order.findByIdAndDelete(orderId);
        if (!deletedOrder) {
            return res.status(404).json({ message: "Order not found" });
        }
        res.status(200).json({ message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};
