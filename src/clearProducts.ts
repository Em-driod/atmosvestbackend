
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product';
import connectDB from './config/db';

dotenv.config();

const clearData = async () => {
    try {
        await connectDB();
        await Product.deleteMany({});
        console.log('Data Destroyed!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

clearData();
