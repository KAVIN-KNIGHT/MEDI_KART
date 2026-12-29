import { useEffect, useState } from 'react';
import { apiFetch } from '../config/api';

export default function AdminEditProduct() {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    apiFetch('/admin/products').then(async res => {
      if (!res.ok) throw new Error('Could not load products');
      setProducts(await res.json());
    }).catch(err => setError(err.message));
  }, []);
  const save = async event => {
    event.preventDefault();
    try {
      const response = await apiFetch(`/admin/products/${editing._id}`, { method: 'PUT', body: JSON.stringify({ name: editing.name, category: editing.category, price: Number(editing.price), stock: Number(editing.stock), description: editing.description }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not save product');
      setProducts(current => current.map(product => product._id === data._id ? data : product));
      setEditing(null);
      setError('');
    } catch (err) { setError(err.message); }
  };
  const remove = async id => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const response = await apiFetch(`/admin/products/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Could not delete product');
      setProducts(current => current.filter(product => product._id !== id));
    } catch (err) { setError(err.message); }
  };
  return <div className="admin-edit-product"><h2>Edit / Delete Products</h2>
    {error && <p role="alert">{error}</p>}
    {editing && <form onSubmit={save} className="add-product-form">
      {['name', 'category', 'price', 'stock', 'description'].map(field => <label key={field}>{field}<input type={field === 'price' || field === 'stock' ? 'number' : 'text'} min={field === 'price' || field === 'stock' ? '0' : undefined} step={field === 'price' ? '0.01' : '1'} required={field !== 'description'} value={editing[field] ?? ''} onChange={event => setEditing(current => ({ ...current, [field]: event.target.value }))} /></label>)}
      <button type="submit">Save</button><button type="button" onClick={() => setEditing(null)}>Cancel</button>
    </form>}
    <ul>{products.map(product => <li key={product._id}><strong>{product.name}</strong> — ₹{product.price} <button onClick={() => setEditing(product)}>Edit</button><button onClick={() => remove(product._id)}>Delete</button></li>)}</ul>
  </div>;
}
