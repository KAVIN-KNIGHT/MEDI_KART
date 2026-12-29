import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import orderRoutes from './routes/order.js';
import userRoutes from './routes/users.js';
import adminRoutes from './routes/adminRoutes.js';
import productRoutes from './routes/productRoutes.js';
import contactRoutes from './routes/contact.js';

dotenv.config();
if (!process.env.MONGO_URI || !process.env.JWT_SECRET || !process.env.CLIENT_URL) {
  throw new Error('MONGO_URI, JWT_SECRET and CLIENT_URL must be configured');
}
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL.split(',').map(origin => origin.trim()) }));
app.use(express.json({ limit: '32kb' }));
app.use('/api', orderRoutes, userRoutes, adminRoutes, productRoutes, contactRoutes);
app.get('/', (_req, res) => res.send('Welcome to MediKart API'));

mongoose.connect(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 5000, () => console.log(`Server running on port ${process.env.PORT || 5000}`));
}).catch(error => { console.error('MongoDB connection error:', error); process.exitCode = 1; });
