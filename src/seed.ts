import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product';

dotenv.config();

const PRODUCTS = [
    {
        name: 'Midnight Adire Boubou',
        price: 45000,
        category: 'Ready-to-Wear',
        image: "/eight.jpeg",
        description: "Flowing silk silhouette hand-dyed in deep indigo traditions."
    },
    {
        name: 'Hand-Dyed Adire Silk',
        price: 25000,
        category: 'Adire fabrics',
        image: "/four.jpeg",
        description: "Premium hand-dyed Adire fabric with intricate resist patterns."
    },
    {
        name: 'Desert Sun Ankara Set',
        price: 38000,
        category: 'Ready-to-Wear',
        image: "/six.jpeg",
        description: "Vibrant two-piece tailored for warmth and contemporary elegance."
    },
    {
        name: 'Royal Asoebi Lace',
        price: 85000,
        category: 'Asoebi collections',
        image: "/two.jpeg",
        description: "Exquisite corded lace for special ceremonies and grandeur."
    },
    {
        name: 'Indigo Dreams Wrap',
        price: 32000,
        category: 'Ready-to-Wear',
        image: "/eight.jpeg",
        description: "Versatile wrap dress in premium hand-dyed cotton."
    },
    {
        name: 'Lush Ankara Print',
        price: 15000,
        category: 'Ankara fabrics',
        image: "/four.jpeg",
        description: "High-quality 6-yard Ankara fabric with modern geometric motifs."
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/atmos_vestiary');

        await Product.deleteMany();
        await Product.insertMany(PRODUCTS);

        console.log('Data Seeded Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
