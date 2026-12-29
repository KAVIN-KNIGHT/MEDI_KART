import Product from '../models/Product.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import mongoose from 'mongoose';

const productFields = ['name', 'category', 'price', 'originalPrice', 'image', 'badge', 'rating', 'reviews', 'description', 'stock', 'dosage', 'ingredients', 'tags'];
const pickProduct = body => Object.fromEntries(productFields.filter(key => Object.hasOwn(body || {}, key)).map(key => [key, body[key]]));
const validProduct = product => typeof product.name === 'string' && product.name.trim() && product.price !== '' && Number.isFinite(Number(product.price)) && Number(product.price) >= 0 && product.stock !== '' && Number.isSafeInteger(Number(product.stock)) && Number(product.stock) >= 0;

export const addProduct = async (req, res) => {
  try {
    const fields = pickProduct(req.body);
    if (!validProduct(fields)) return res.status(400).json({ message: 'Valid name, price and stock are required' });
    const newProduct = new Product(fields);
    await newProduct.save();
    res.status(201).json({ message: 'Product added successfully', product: newProduct });
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(400).json({ message: 'Invalid product details.' });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ message: 'Failed to fetch products.' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid product ID' });
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ message: 'Failed to delete product' });
  }
};
export const updateProduct = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid product ID' });
    const fields = pickProduct(req.body);
    const current = await Product.findById(req.params.id);
    if (!current) return res.status(404).json({ message: 'Product not found' });
    if (!validProduct({ ...current.toObject(), ...fields })) return res.status(400).json({ message: 'Invalid product details' });
    Object.assign(current, fields);
    await current.save();
    res.json(current);
  } catch (error) {
    res.status(400).json({ message: 'Could not update product' });
  }
};
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().select('-cardNumber -cardExpiry -cardCvc').sort({ orderDate: -1 });
    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};
