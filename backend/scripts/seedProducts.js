import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

const placeholder = name => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240"><rect width="100%" height="100%" fill="#eaf7f3"/><text x="50%" y="50%" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#146b5b">${name}</text></svg>`)}`;
const defaultProducts = [
  { name: 'Paracetamol 500 mg', category: 'Pain Relief', price: 45, stock: 100, description: 'Pain and fever relief tablets.' },
  { name: 'Ibuprofen 200 mg', category: 'Pain Relief', price: 60, stock: 80, description: 'Anti-inflammatory tablets.' },
  { name: 'Aspirin 75 mg', category: 'Cardiac Care', price: 55, stock: 70, description: 'Low-dose aspirin tablets.' },
  { name: 'Antacid Tablets', category: 'Stomach Care', price: 90, stock: 60, description: 'Relief for occasional acidity.' },
  { name: 'Cough Syrup', category: 'Cold and Cough', price: 120, stock: 45, description: 'Cough relief syrup.' },
  { name: 'Digital Thermometer', category: 'Devices', price: 250, stock: 35, description: 'Digital thermometer.' },
  { name: 'Disposable Masks', category: 'First Aid', price: 100, stock: 150, description: 'Pack of disposable masks.' },
  { name: 'Adhesive Bandages', category: 'First Aid', price: 75, stock: 95, description: 'Pack of adhesive bandages.' }
].map(product => ({ ...product, image: placeholder(product.name), ingredients: [], tags: [] }));

async function seedDefaultProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('🌱 Connected to MongoDB');

    for (const product of defaultProducts) {
      const exists = await Product.findOne({ name: product.name });
      if (!exists) {
        await Product.create(product);
        console.log(`✅ Added default product: ${product.name}`);
      } else {
        console.log(`⚠️ Already exists: ${product.name}`);
      }
    }

    console.log('🌟 Default products seeding complete');
    process.exit();
  } catch (err) {
    console.error('❌ Error seeding products:', err.message);
    process.exit(1);
  }
}

seedDefaultProducts();
