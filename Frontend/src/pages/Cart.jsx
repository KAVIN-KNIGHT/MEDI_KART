import { Link, useNavigate } from 'react-router-dom';
import { getSession } from '../config/api';
import '../styles/cart.css';

export default function Cart({ cartItems, removeFromCart, updateQuantity }) {
  const navigate = useNavigate();
  const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const tax = Math.round(subtotal * 10) / 100;
  const checkout = () => {
    if (!getSession().token) return window.alert('Please log in to proceed to checkout.');
    navigate('/checkout');
  };
  return <div className="cart-container">
    <div className="cart-items"><div className="cart-header"><h2>Your Cart ({cartItems.length} items)</h2></div>
      {!cartItems.length ? <div className="empty-cart"><h3>Your cart is empty</h3><Link to="/products" className="continue-shopping">Continue Shopping</Link></div> :
        cartItems.map(item => <div className="cart-item" key={item._id}>
          <img src={item.image} alt={item.name} className="cart-item-img" />
          <div className="cart-item-details"><h3>{item.name}</h3><div className="cart-item-price">₹{Number(item.price).toFixed(2)}</div>
            <div className="quantity-control"><button className="quantity-btn minus" onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button><input className="quantity-input" type="number" value={item.quantity} readOnly /><button className="quantity-btn plus" onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button></div>
            <button className="remove-item" onClick={() => removeFromCart(item._id)}>Remove</button>
          </div>
        </div>)}
    </div>
    <div className="cart-summary"><h3>Order Summary</h3><div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div><div className="summary-row"><span>Tax</span><span>₹{tax.toFixed(2)}</span></div><div className="summary-row total"><span>Total</span><span>₹{(subtotal + tax).toFixed(2)}</span></div><button className="checkout-btn" onClick={checkout} disabled={!cartItems.length}>Proceed to Checkout</button></div>
  </div>;
}
