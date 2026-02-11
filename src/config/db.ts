import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    console.log('Connecting to MongoDB...');
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/atmos_vestiary');
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error('MongoDB Connection Error Details:');
        console.error(`Name: ${(error as Error).name}`);
        console.error(`Message: ${(error as Error).message}`);
        if ((error as any).code) console.error(`Code: ${(error as any).code}`);
        process.exit(1);
    }
};

export default connectDB;
