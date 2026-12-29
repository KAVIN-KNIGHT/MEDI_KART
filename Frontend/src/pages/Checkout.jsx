import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch, getSession } from '../config/api';
import '../styles/checkout.css';

export default function Checkout({ cartItems, clearCart }) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', address: '', city: '', state: '', zipCode: '', country: '' });
  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const tax = Math.round(subtotal * 10) / 100;

  const handleSubmit = async event => {
    event.preventDefault();
    if (!cartItems.length) return setError('Your cart is empty');
    if (!getSession().token) return setError('Please log in to place an order');
    setIsLoading(true);
    setError('');
    try {
      const response = await apiFetch('/checkout', { method: 'POST', body: JSON.stringify({ ...formData, paymentMethod: 'cash-on-delivery', items: cartItems.map(item => ({ productId: item._id, quantity: item.quantity })) }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Order submission failed');
      localStorage.setItem('lastOrder', JSON.stringify(data.order));
      clearCart();
      navigate('/order-confirmation', { state: data.order });
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return <div className="checkout-container">
    <h1>Checkout</h1>
    <div className="checkout-content">
      <form className="checkout-form" onSubmit={handleSubmit}>
        <h2>Shipping Information</h2>
        {Object.keys(formData).map(key => <div className="form-group" key={key}>
          <label htmlFor={key}>{({ zipCode: 'Zip/Postal Code' })[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, letter => letter.toUpperCase())}</label>
          <input id={key} type={key === 'email' ? 'email' : 'text'} required value={formData[key]} onChange={event => setFormData(current => ({ ...current, [key]: event.target.value }))} disabled={isLoading} />
        </div>)}
        <h2>Payment Method</h2>
        <p>Cash on delivery. Payment is collected when your order arrives.</p>
        {error && <p role="alert" className="error-msg">{error}</p>}
        <button className="place-order-btn" type="submit" disabled={isLoading || !cartItems.length}>{isLoading ? 'Placing Order...' : 'Place Order'}</button>
      </form>
      <div className="order-summary"><h2>Order Summary</h2>
        {cartItems.map(item => <div className="order-item" key={item._id}><span>{item.name} × {item.quantity}</span><span>₹{(Number(item.price) * item.quantity).toFixed(2)}</span></div>)}
        <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
        <div className="summary-row"><span>Tax (10%)</span><span>₹{tax.toFixed(2)}</span></div>
        <div className="summary-row total"><span>Total</span><span>₹{(subtotal + tax).toFixed(2)}</span></div>
      </div>
    </div>
  </div>;
}
