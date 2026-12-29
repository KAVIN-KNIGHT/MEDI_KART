import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();
const email = process.argv.find(arg => arg.startsWith('--email='))?.slice(8).trim().toLowerCase();
if (!process.env.MONGO_URI || !email) {
  console.error('Usage: node scripts/updateAdminRole.js --email=user@example.com (MONGO_URI required)');
  process.exit(1);
}
try {
  await mongoose.connect(process.env.MONGO_URI);
  const user = await User.findOneAndUpdate({ email }, { $set: { role: 'admin' } }, { new: true });
  if (!user) throw new Error('User not found');
  console.log(`Admin role granted to ${user.email}`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
