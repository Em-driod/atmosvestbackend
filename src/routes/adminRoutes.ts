import express from 'express';
import jwt from 'jsonwebtoken';
import Product from '../models/Product';
import Order from '../models/Order';
import Transaction from '../models/Transaction';
import { protect } from '../middleware/auth';
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, path.join(__dirname, '../../uploads'));
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    },
});

const upload = multer({ storage });

const router = express.Router();

// @desc    Admin login
// @route   POST /api/admin/login
router.post('/login', (req, res) => {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD || 'atmos2024';

    if (password === adminPassword) {
        const token = jwt.sign({ id: 'admin' }, process.env.JWT_SECRET || 'atmos_secret_2024', {
            expiresIn: '30d',
        });
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid password' });
    }
});

// --- Product Management ---

router.get('/products', protect, async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error: any) {
        res.status(500).json({
            message: 'Failed to fetch products',
            error: error.message
        });
    }
});

router.post('/products', protect, upload.single('image'), async (req, res) => {
    try {
        const { name, price, category, description, isTopProduct } = req.body;

        // Use uploaded file path if available, otherwise fallback to body image (for URLs)
        const image = req.file ? `/uploads/${req.file.filename}` : req.body.image;

        const product = new Product({
            name,
            price,
            category,
            image,
            description,
            isTopProduct: isTopProduct === 'true' || isTopProduct === true
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error: any) {
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({
                message: 'Product validation failed',
                errors: messages
            });
        }
        // Handle other errors
        res.status(500).json({
            message: 'Failed to create product',
            error: error.message
        });
    }
});

router.put('/products/:id', protect, upload.single('image'), async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        product.name = req.body.name || product.name;
        product.price = req.body.price || product.price;
        product.category = req.body.category || product.category;

        // If a new file is uploaded, use it. Else if image string is sent (fallback), use it.
        if (req.file) {
            product.image = `/uploads/${req.file.filename}`;
        } else if (req.body.image) {
            product.image = req.body.image;
        }

        product.description = req.body.description || product.description;
        product.isTopProduct = req.body.isTopProduct !== undefined ? (req.body.isTopProduct === 'true' || req.body.isTopProduct === true) : product.isTopProduct;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } catch (error: any) {
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({
                message: 'Product validation failed',
                errors: messages
            });
        }
        // Handle other errors
        res.status(500).json({
            message: 'Failed to update product',
            error: error.message
        });
    }
});

router.delete('/products/:id', protect, async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product removed' });
    } catch (error: any) {
        res.status(500).json({
            message: 'Failed to delete product',
            error: error.message
        });
    }
});

// --- Order (Checkout Intent) Tracking ---


router.get('/orders', protect, async (req, res) => {
    const { month, year } = req.query;
    let query = {};

    if (month && year) {
        const startDate = new Date(Number(year), Number(month) - 1, 1);
        const endDate = new Date(Number(year), Number(month), 0);
        query = { createdAt: { $gte: startDate, $lte: endDate } };
    }

    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
});

router.post('/orders', protect, async (req, res) => {
    try {
        const { customerName, customerPhone, email, address, totalAmount, items, status, manualId } = req.body;

        const order = new Order({
            customerName,
            customerPhone,
            email,
            address,
            totalAmount,
            items: items || [], // Allow empty or manual items
            status: status || 'Pending',
            manualId
        });

        const createdOrder = await order.save();

        // Automatically log to Business Ledger if created as Completed
        if (status === 'Completed') {
            await Transaction.create({
                type: 'Income',
                category: 'Sales',
                amount: totalAmount,
                description: `Order #${manualId || createdOrder._id.toString().slice(-6)} - ${customerName}`,
                date: new Date()
            });
        }

        res.status(201).json(createdOrder);
    } catch (error: any) {
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({
                message: 'Order validation failed',
                errors: messages
            });
        }
        // Handle other errors
        res.status(500).json({
            message: 'Failed to create order',
            error: error.message
        });
    }
});

router.put('/orders/:id', protect, async (req, res) => {
    try {
        const order = await Order.findById(req.params.id);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        const oldStatus = order.status;
        order.status = req.body.status || order.status;
        const updatedOrder = await order.save();

        // Automatically log to Business Ledger if marked as Completed
        if (req.body.status === 'Completed' && oldStatus !== 'Completed') {
            await Transaction.create({
                type: 'Income',
                category: 'Sales',
                amount: order.totalAmount,
                description: `Order #${order._id.toString().slice(-6)} - ${order.customerName}`,
                date: new Date()
            });
        }

        res.json(updatedOrder);
    } catch (error: any) {
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({
                message: 'Order validation failed',
                errors: messages
            });
        }
        // Handle other errors
        res.status(500).json({
            message: 'Failed to update order',
            error: error.message
        });
    }
});

// --- Business Accounting (Transactions) ---

router.get('/transactions', protect, async (req, res) => {
    const { month, year } = req.query;
    let query = {};

    if (month && year) {
        const startDate = new Date(Number(year), Number(month) - 1, 1);
        const endDate = new Date(Number(year), Number(month), 0);
        query = { date: { $gte: startDate, $lte: endDate } };
    }

    const transactions = await Transaction.find(query).sort({ date: -1 });
    res.json(transactions);
});

router.post('/transactions', protect, async (req, res) => {
    try {
        const { type, category, amount, description, date } = req.body;
        const transaction = new Transaction({ type, category, amount, description, date });
        const createdTransaction = await transaction.save();
        res.status(201).json(createdTransaction);
    } catch (error: any) {
        // Handle Mongoose validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((err: any) => err.message);
            return res.status(400).json({
                message: 'Transaction validation failed',
                errors: messages
            });
        }
        // Handle other errors
        res.status(500).json({
            message: 'Failed to create transaction',
            error: error.message
        });
    }
});

export default router;
