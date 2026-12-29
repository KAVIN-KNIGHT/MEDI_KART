import { apiFetch } from './config/api';


export const fetchUsers = () => apiFetch(`/admin/users`).then(r => r.json());
export const fetchProducts = () => apiFetch(`/admin/products`).then(r => r.json());
export const fetchOrders = () => apiFetch(`/admin/orders`).then(r => r.json());
export const addProduct = data => apiFetch(`/admin/products`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
});
