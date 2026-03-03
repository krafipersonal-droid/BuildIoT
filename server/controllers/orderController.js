import Order from '../models/Order.js';

// @desc    Fetch sales data for current month
// @route   GET /api/orders/sales
// @access  Public
export const getSalesData = async (req, res) => {
    try {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        startDate.setHours(0, 0, 0, 0);

        const orders = await Order.find({
            createdAt: {
                $gte: startDate,
                $lte: endDate,
            },
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};
