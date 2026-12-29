import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiFetch, getSession } from '../config/api';

export default function UserOrders() {
  const userId = getSession().user?._id;
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!userId) return;
    apiFetch(`/orders/user/${userId}`).then(async res => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not load orders');
      setOrders(data);
    }).catch(err => setError(err.message));
  }, [userId]);
  const cancelOrder = async id => {
    if (!window.confirm('Cancel this order?')) return;
    try {
      const res = await apiFetch(`/orders/${id}/cancel`, { method: 'PATCH' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Could not cancel order');
      setOrders(current => current.map(order => order._id === id ? data.order : order));
    } catch (err) { setError(err.message); }
  };
  return <main className="profile-container"><h1>Your Orders</h1>
    {!userId && <p>Please log in to view your orders.</p>}
    {error && <p role="alert">{error}</p>}
    {userId && !orders.length && !error && <p>No orders yet.</p>}
    {orders.map(order => <div key={order._id} className="order-card">
      <p><Link to={`/orders/${order._id}`}>Order #{order._id}</Link></p>
      <p>Date: {new Date(order.orderDate).toLocaleString()}</p><p>Status: {order.status}</p><p>Total: ₹{Number(order.total).toFixed(2)}</p>
      {order.status === 'Pending' && Date.now() - new Date(order.orderDate).getTime() <= 12 * 60 * 60 * 1000 && <button onClick={() => cancelOrder(order._id)}>Cancel Order</button>}
    </div>)}
  </main>;
}
