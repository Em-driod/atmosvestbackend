import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
    type: 'Income' | 'Expense' | 'Asset';
    category: 'Sales' | 'Salary' | 'Rent' | 'Supplies' | 'Marketing' | 'Debt' | 'Equipment' | 'Inventory' | 'Investment' | 'Other';
    amount: number;
    description: string;
    date: Date;
}

const TransactionSchema: Schema = new Schema({
    type: { type: String, enum: ['Income', 'Expense', 'Asset'], required: true },
    category: { type: String, enum: ['Sales', 'Salary', 'Rent', 'Supplies', 'Marketing', 'Debt', 'Equipment', 'Inventory', 'Investment', 'Other'], required: true },
    amount: { type: Number, required: true },
    description: { type: String },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<ITransaction>('Transaction', TransactionSchema);
