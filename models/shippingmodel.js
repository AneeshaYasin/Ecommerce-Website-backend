import mongoose from 'mongoose';

const ShippingSchema = new mongoose.Schema({
    country: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    street: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
});

const ShippingModel = mongoose.model('Shipping', ShippingSchema);
export default ShippingModel;