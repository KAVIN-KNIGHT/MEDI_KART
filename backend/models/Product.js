import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: String,
  price: { type: Number, required: true, min: 0 },
  originalPrice: Number,
  image: String,
  badge: String,
  rating: Number,
  reviews: Number,
  description: String,
  stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
  dosage: String,
  ingredients: [String],
  tags: [String],
  createdAt: { type: Date, default: Date.now }
});


const Product = mongoose.model('Product', productSchema);

export default Product; // ✅ Make sure it's a default export
