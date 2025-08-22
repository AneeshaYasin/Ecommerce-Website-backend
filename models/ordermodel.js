import mongoose from 'mongoose'

const OrderSchema = new mongoose.Schema({
    paymentMethod: {
        type: String,
        required: true,
    },
    totalPrice: {
        type: Number,
    },
    shipping: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Shipping",
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true,
            },
        }
    ]
},
    {
        timestamps: true
    }
);

const Order = mongoose.model("Order", OrderSchema);
export default Order;
