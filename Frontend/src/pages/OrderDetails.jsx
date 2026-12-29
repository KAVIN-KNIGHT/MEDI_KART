import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiFetch } from '../config/api';

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    apiFetch(`/orders/${id}`).then(async response => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not load order');
      setOrder(data);
    }).catch(err => setError(err.message));
  }, [id]);
  if (error) return <main className="profile-container"><p>{error}</p><Link to="/orders">Back to orders</Link></main>;
  if (!order) return <main className="profile-container">Loading order...</main>;
  return <main className="profile-container">
    <Link to="/orders">Back to orders</Link>
    <h1>Order #{order._id}</h1>
    <p>{new Date(order.orderDate).toLocaleString()} · {order.status}</p>
    <p>{order.firstName} {order.lastName}, {order.address}, {order.city}, {order.state} {order.zipCode}, {order.country}</p>
    <ul>{order.items.map(item => <li key={item.productId || item._id}>{item.name} × {item.quantity} — ₹{(Number(item.price) * item.quantity).toFixed(2)}</li>)}</ul>
    <strong>Total: ₹{Number(order.total).toFixed(2)}</strong>
  </main>;
}
