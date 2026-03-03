import Order from '../models/Order.js';

// @desc    Fetch sales data for current month
// @route   GET /api/orders/sales
// @access  Public
export const getSalesData = async (req, res) => {
    try {
        const date = new Date();
        const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
        const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59, 999);

        const orders = await Order.find({
            createdAt: {
                $gte: startOfMonth,
                $lt: endOfMonth,
            },
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
