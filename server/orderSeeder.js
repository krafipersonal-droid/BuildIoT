import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Order from './models/Order.js';

dotenv.config();

const mockOrders = [
    { orderNumber: 'ORD-1001', customerName: 'Alice Johnson', totalAmount: 149.99, status: 'Completed', createdAt: new Date() },
    { orderNumber: 'ORD-1002', customerName: 'Bob Smith', totalAmount: 49.99, status: 'Processing', createdAt: new Date() },
    { orderNumber: 'ORD-1003', customerName: 'Charlie Brown', totalAmount: 299.50, status: 'Completed', createdAt: new Date(new Date().setDate(new Date().getDate() - 2)) },
    { orderNumber: 'ORD-1004', customerName: 'David Lee', totalAmount: 12.50, status: 'Completed', createdAt: new Date(new Date().setDate(new Date().getDate() - 5)) },
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/buildiot')
    .then(async () => {
        console.log('Connected to MongoDB for Order Seeding...');
        try {
            await Order.deleteMany(); // Clear existing
            await Order.insertMany(mockOrders); // Insert new data
            console.log('Order Data Imported!');
            process.exit();
        } catch (error) {
            console.error('Error importing data:', error);
            process.exit(1);
        }
    })
    .catch((error) => {
        console.error('Connection fault', error);
    });
