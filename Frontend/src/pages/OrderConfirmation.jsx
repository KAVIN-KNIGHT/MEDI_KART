import { useLocation, useNavigate } from 'react-router-dom';
import { safeReadStorage } from '../config/api';
import '../styles/confirmation.css';

export default function OrderConfirmation() {
  const navigate = useNavigate();
  const order = useLocation().state || safeReadStorage('lastOrder');
  if (!order?._id) return <div className="confirmation-container"><p>No recent order found.</p></div>;
  return <div className="confirmation-container"><div className="confirmation-card">
    <div className="confirmation-icon">✓</div><h1>Order Confirmed!</h1>
    <p className="confirmation-message">Thank you for your purchase. Your order has been placed successfully.</p>
    <div className="order-details"><h2>Order Summary</h2>
      <div className="detail-row"><span>Order Number:</span><span>{order._id}</span></div>
      <div className="detail-row"><span>Date:</span><span>{new Date(order.orderDate).toLocaleDateString()}</span></div>
      <div className="detail-row"><span>Total:</span><span>₹{Number(order.total).toFixed(2)}</span></div>
      <h3>Shipping Information</h3><p>{order.firstName} {order.lastName}<br />{order.address}<br />{order.city}, {order.state} {order.zipCode}<br />{order.country}</p>
      <h3>Items Ordered</h3><div className="ordered-items">{order.items.map(item => <div className="ordered-item-row" key={item.productId || item._id}><span>{item.name} × {item.quantity}</span><span>₹{(Number(item.price) * item.quantity).toFixed(2)}</span></div>)}</div>
    </div><button className="continue-shopping-btn" onClick={() => navigate('/products')}>Continue Shopping</button>
  </div></div>;
}
