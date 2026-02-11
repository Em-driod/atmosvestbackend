import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
    productId: mongoose.Types.ObjectId;
    name: string;
    price: number;
    quantity: number;
}

export interface IOrder extends Document {
    items: IOrderItem[];
    totalAmount: number;
    customerPhone?: string;
    customerName?: string;
    email?: string;
    address?: string;
    status: 'Pending' | 'Completed' | 'Cancelled';
    manualId?: string;
    createdAt: Date;
}

const OrderSchema: Schema = new Schema({
    items: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
        name: { type: String, required: true },
        price: { type: Number, required: true },
        quantity: { type: Number, required: true }
    }],
    totalAmount: { type: Number, required: true },
    customerPhone: { type: String },
    customerName: { type: String },
    email: { type: String },
    address: { type: String },
    status: { type: String, enum: ['Pending', 'Completed', 'Cancelled'], default: 'Pending' },
    manualId: { type: String }
}, { timestamps: true });

export default mongoose.model<IOrder>('Order', OrderSchema);
