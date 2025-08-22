import User from "../models/usermodel.js";
import Shipping from '../models/shippingmodel.js'


export const CreateShipping = async (req, res) => {
    const { country, state, city, street, phone } = req.body;
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }
        const createShipping = new Shipping({ country, state, city, street, phone, user: userId });
        await createShipping.save();
        return res.status(201).json({ success: true, message: "shipping address created successfully", createShipping });
    } catch (error) {
        console.log(error);
        res.status(500).json("internal server error ");
    }
};

export const GetAllShippings = async (req, res) => {
    try {
        const Shippings = await Shipping.find({}).populate("user");
        res.status(200).json(Shippings);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetShippingById = async (req, res) => {
    const { shippingId } = req.params;
    try {
        const shippingaddress = await Shipping.findById(shippingId)
        if (!shippingaddress) return res.status(404).json({ msg: "Shipping not found" });
        res.status(200).json(shippingaddress);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const UpdateShipping = async (req, res) => {
    const { shippingId } = req.params;
    const changes = req.body;
    if (!changes) {
        res.status(404).json("Changes required")
    }
    try {
        const updatedShipping = await Shipping.findByIdAndUpdate(shippingId, changes, { new: true });
        if (!updatedShipping) {
            return res.status(404).json({ msg: "Shipping not found" });
        }
        res.status(200).json({ msg: "Shipping updated successfully", updatedShipping });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const DeleteShipAddress = async (req, res) => {
    const { shippingId } = req.params
    try {
        const shippingaddress = await Shipping.findByIdAndDelete(shippingId);
        if (!shippingaddress) {
            return res.status(404).json({ msg: "Shipping not found" });
        }
        res.status(200).json({ msg: "Shipping deleted successfully" });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};
