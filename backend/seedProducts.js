import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';

dotenv.config();

const products = [
  { name: 'Smartphone', price: 29999, image: '/images/phone.jpg', description: 'Latest 5G smartphone' },
  { name: 'Laptop', price: 74999, image: '/images/laptop.jpg', description: 'Powerful laptop for work and play' },
  { name: 'Headphones', price: 1999, image: '/images/headphones.jpg', description: 'Wireless noise-cancelling headphones' },
];

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/vibecommerce';

mongoose.connect(MONGODB_URI)
  .then(async () => {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('✅ Products seeded');
    process.exit();
  })
  .catch(err => {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  });
