import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { verifyStoredPassword } from '../utils/passwords.js';

const publicUser = user => ({ _id: user._id, fullname: user.fullname, email: user.email, phone: user.phone, role: user.role, createdAt: user.createdAt });
const tokenFor = user => jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' });

export const getCurrentUser = (req, res) => res.json({ user: publicUser(req.user) });

export const signupUser = async (req, res) => {
  try {
    const { fullname, email, password, phone } = req.body || {};
    if (![fullname, email, password, phone].every(value => typeof value === 'string' && value.trim()) || password.length < 8 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: 'Enter all fields and a password of at least 8 characters' });
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) return res.status(409).json({ message: 'User already exists' });
    const user = await User.create({ fullname: fullname.trim(), email: normalizedEmail, phone: phone.trim(), password: await bcrypt.hash(password, 12) });
    return res.status(201).json({ user: publicUser(user), token: tokenFor(user) });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'User already exists' });
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string') return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    const { valid, needsUpgrade } = user
      ? await verifyStoredPassword(password, user.password)
      : { valid: false, needsUpgrade: false };
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });
    if (needsUpgrade) {
      await User.updateOne(
        { _id: user._id, password: user.password },
        { $set: { password: await bcrypt.hash(password, 12) } }
      );
    }
    return res.json({ user: publicUser(user), token: tokenFor(user) });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Server error' });
  }
};
