import express from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();
router.use('/checkout', requireAuth);
router.use('/orders', requireAuth);

router.post('/checkout', async (req, res) => {
  const { items, paymentMethod, firstName, lastName, email, address, city, state, zipCode, country } = req.body || {};
  const shipping = { firstName, lastName, email, address, city, state, zipCode, country };
  if (Object.values(shipping).some(value => typeof value !== 'string' || !value.trim()) || paymentMethod !== 'cash-on-delivery' || !Array.isArray(items) || !items.length || items.length > 50) {
    return res.status(400).json({ message: 'Valid shipping details, payment method and items are required' });
  }
  const quantities = new Map();
  for (const item of items) {
    if (!mongoose.isValidObjectId(item.productId) || !Number.isSafeInteger(item.quantity) || item.quantity < 1 || item.quantity > 100) {
      return res.status(400).json({ message: 'Invalid cart item' });
    }
    const id = String(item.productId);
    quantities.set(id, (quantities.get(id) || 0) + item.quantity);
    if (quantities.get(id) > 100) return res.status(400).json({ message: 'Invalid quantity' });
  }
  const session = await mongoose.startSession();
  try {
    let order;
    await session.withTransaction(async () => {
      const savedItems = [];
      for (const [productId, quantity] of quantities) {
        const product = await Product.findOneAndUpdate(
          { _id: productId, stock: { $gte: quantity } },
          { $inc: { stock: -quantity } },
          { new: true, session }
        );
        if (!product) throw Object.assign(new Error('Product unavailable or insufficient stock'), { status: 409 });
        if (!Number.isFinite(product.price) || product.price < 0) throw Object.assign(new Error('Invalid product price'), { status: 409 });
        savedItems.push({ productId, quantity, name: product.name, image: product.image, price: product.price });
      }
      const subtotal = Math.round(savedItems.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100) / 100;
      const tax = Math.round(subtotal * 10) / 100;
      [order] = await Order.create([{ userId: req.user._id, ...Object.fromEntries(Object.entries(shipping).map(([key, value]) => [key, value.trim()])), paymentMethod, items: savedItems, subtotal, tax, total: Math.round((subtotal + tax) * 100) / 100 }], { session });
    });
    return res.status(201).json({ message: 'Order placed successfully', order });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    console.error(error);
    return res.status(500).json({ message: 'Could not place order' });
  } finally {
    await session.endSession();
  }
});

router.get('/orders/user/:userId', async (req, res) => {
  if (req.params.userId !== String(req.user._id)) return res.status(403).json({ message: 'Access denied' });
  const orders = await Order.find({ userId: req.user._id }).select('-cardNumber -cardExpiry -cardCvc').sort({ orderDate: -1 });
  res.json(orders);
});

router.get('/orders/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid order ID' });
  const order = await Order.findOne({ _id: req.params.id, userId: req.user._id }).select('-cardNumber -cardExpiry -cardCvc');
  return order ? res.json(order) : res.status(404).json({ message: 'Order not found' });
});

router.patch('/orders/:id/cancel', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid order ID' });
  const cutoff = new Date(Date.now() - 12 * 60 * 60 * 1000);
  const session = await mongoose.startSession();
  try {
    let order;
    await session.withTransaction(async () => {
      order = await Order.findOneAndUpdate({ _id: req.params.id, userId: req.user._id, status: 'Pending', orderDate: { $gte: cutoff } }, { $set: { status: 'Cancelled' } }, { new: true, session }).select('-cardNumber -cardExpiry -cardCvc');
      if (!order) throw Object.assign(new Error('Order cannot be cancelled'), { status: 409 });
      for (const item of order.items) if (item.productId) await Product.updateOne({ _id: item.productId }, { $inc: { stock: item.quantity } }, { session });
    });
    res.json({ message: 'Order cancelled', order });
  } catch (error) {
    if (error.status) return res.status(error.status).json({ message: error.message });
    console.error(error);
    res.status(500).json({ message: 'Could not cancel order' });
  } finally {
    await session.endSession();
  }
});

export default router;
