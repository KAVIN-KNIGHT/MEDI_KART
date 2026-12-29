import { randomBytes } from 'node:crypto';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const argument = name => process.argv.find(value => value.startsWith(`--${name}=`))?.slice(name.length + 3).trim();
const email = argument('email')?.toLowerCase();
const fullname = argument('name');
const phone = argument('phone');

if (!process.env.MONGO_URI || !email || !fullname || !phone || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error('Usage: node scripts/createAdmin.js --email=admin@example.com --name="Admin Name" --phone=1234567890 (MONGO_URI required)');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGO_URI);
  if (await User.exists({ email })) throw new Error('An account with this email already exists');

  const temporaryPassword = randomBytes(24).toString('base64url');
  await User.create({
    email,
    fullname,
    phone,
    password: await bcrypt.hash(temporaryPassword, 12),
    role: 'admin'
  });

  console.log(`Created admin account for ${email}`);
  console.log(`Temporary password: ${temporaryPassword}`);
  console.log('Save this password now; it will not be shown again.');
} catch (error) {
  console.error(error.code === 11000 ? 'An account with this email already exists' : error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
