import express from 'express';
import Product from '../models/Product';
import Order from '../models/Order';

const router = express.Router();

// Get all products (Public)
router.get('/products', async (req, res) => {
    const products = await Product.find({});
    res.json(products);
});

// Submit checkout intent (Public)
router.post('/checkout', async (req, res) => {
    const { items, totalAmount, customerPhone, customerName, email, address } = req.body;
    const order = new Order({
        items,
        totalAmount,
        customerPhone,
        customerName,
        email,
        address,
        status: 'Pending'
    });
    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
});

export default router;
