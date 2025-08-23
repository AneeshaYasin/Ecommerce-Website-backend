import User from "../models/usermodel.js";
import Shipping from '../models/shippingmodel.js'

export const CreateShipping = async (req, res) => {
    const { country, state, city, street, phone } = req.body;
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        const createShipping = new Shipping({ country, state, city, street, phone, user: userId });
        await createShipping.save();

        // ✅ return direct object
        return res.status(201).json(createShipping);
    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetAllShippings = async (req, res) => {
    try {
        const shippings = await Shipping.find({}).populate("user");
        res.status(200).json(shippings);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const GetShippingById = async (req, res) => {
    const { shippingId } = req.params;
    try {
        const shippingaddress = await Shipping.findById(shippingId);
        if (!shippingaddress) return res.status(404).json({ msg: "Shipping not found" });
        res.status(200).json(shippingaddress);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const UpdateShipping = async (req, res) => {
    const { shippingId } = req.params;
    const changes = req.body;
    if (!changes) return res.status(400).json("Changes required");

    try {
        const updatedShipping = await Shipping.findByIdAndUpdate(shippingId, changes, { new: true });
        if (!updatedShipping) return res.status(404).json({ msg: "Shipping not found" });

        // ✅ return updated object directly
        res.status(200).json(updatedShipping);
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};

export const DeleteShipAddress = async (req, res) => {
    const { shippingId } = req.params;
    try {
        const shippingaddress = await Shipping.findByIdAndDelete(shippingId);
        if (!shippingaddress) return res.status(404).json({ msg: "Shipping not found" });

        // ✅ return deleted id
        res.status(200).json({ id: shippingaddress._id });
    } catch (error) {
        res.status(500).json({ msg: "Internal Server Error", error });
    }
};
