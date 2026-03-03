import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
    {
        orderNumber: { type: String, required: true },
        customerName: { type: String, required: true },
        totalAmount: { type: Number, required: true },
        status: { type: String, default: 'Completed' },
        createdAt: { type: Date, default: Date.now },
    },
    {
        timestamps: true,
    }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
