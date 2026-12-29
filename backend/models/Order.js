import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  firstName: String,
  lastName: String,
  email: String,
  address: String,
  city: String,
  state: String,
  zipCode: String,
  country: String,
  paymentMethod: String,
  items: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],
  subtotal: { type: Number, required: true },
  tax: { type: Number, required: true },
  total: { type: Number, required: true },
  orderDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Pending', 'Cancelled', 'Delivered'],
    default: 'Pending'
  }
});

// ✅ Prevent re-declaring the model
const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

export default Order;
