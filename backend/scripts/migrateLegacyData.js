import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Order from '../models/Order.js';

dotenv.config();
if (!process.env.MONGO_URI) throw new Error('MONGO_URI required');
try {
  await mongoose.connect(process.env.MONGO_URI);
  const result = await Order.collection.updateMany({}, { $unset: { cardNumber: '', cardExpiry: '', cardCvc: '' } });
  const users = await User.find();
  for (const user of users) {
    if (!/^\$2[aby]\$/.test(user.password)) {
      user.password = await bcrypt.hash(user.password, 12);
      await user.save();
    }
  }
  let linked = 0;
  for await (const order of Order.collection.find({ userId: { $exists: false } })) {
    const matches = users.filter(user => user.email === String(order.email || '').trim().toLowerCase());
    if (matches.length === 1) {
      const total = Number(order.total);
      await Order.collection.updateOne({ _id: order._id }, { $set: { userId: matches[0]._id, ...(Number.isFinite(total) ? { total } : {}) } });
      linked += 1;
    }
  }
  console.log(`Checked ${users.length} user passwords, removed legacy card fields from ${result.modifiedCount} orders, and linked ${linked} orders by unique email`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
