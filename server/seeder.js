import mongoose from 'mongoose';
import dotenv from 'dotenv';
import products from './data/products.js';
import Product from './models/Product.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/buildiot')
    .then(async () => {
        console.log('Connected to MongoDB for Seeding...');
        try {
            await Product.deleteMany(); // Clear existing
            await Product.insertMany(products); // Insert new data
            console.log('Data Imported!');
            process.exit();
        } catch (error) {
            console.error('Error importing data:', error);
            process.exit(1);
        }
    })
    .catch((error) => {
        console.error('Connection fault', error);
    });
