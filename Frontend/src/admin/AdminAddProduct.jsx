import { apiFetch } from '../config/api';
import { useState } from 'react';


export default function AdminAddProduct() {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    price: '',
    originalPrice: '',
    image: '',
    badge: '',
    rating: '',
    reviews: '',
    description: '',
    stock: '',
    dosage: '',
    ingredients: '',
    tags: ''
  });

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formattedProduct = {
      ...product,
      price: parseFloat(product.price),
      originalPrice: product.originalPrice ? parseFloat(product.originalPrice) : undefined,
      rating: product.rating ? parseFloat(product.rating) : undefined,
      reviews: product.reviews ? parseInt(product.reviews, 10) : undefined,
      stock: parseInt(product.stock, 10),
      ingredients: product.ingredients.split(',').map(item => item.trim()).filter(Boolean),
      tags: product.tags.split(',').map(item => item.trim()).filter(Boolean)
    };

    try {
      const res = await apiFetch('/admin/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formattedProduct)
      });

      const data = await res.json();
      if (res.ok) {
        alert('✅ Product added!');
        setProduct({
          name: '',
          category: '',
          price: '',
          originalPrice: '',
          image: '',
          badge: '',
          rating: '',
          reviews: '',
          description: '',
          stock: '',
          dosage: '',
          ingredients: '',
          tags: ''
        });
      } else {
        alert('❌ Failed to add product: ' + data.message);
      }
    } catch (error) {
      console.error(error);
      alert('⚠️ Server error while adding product');
    }
  };

  return (
    <form className="add-product-form" onSubmit={handleSubmit}>
      <h2>Add New Product</h2>

      <input type="text" name="name" placeholder="Product Name" value={product.name} onChange={handleChange} required />
      <input type="text" name="category" placeholder="Category" value={product.category} onChange={handleChange} />
      <input type="number" min="0" step="0.01" name="price" placeholder="Price" value={product.price} onChange={handleChange} required />
      <input type="number" min="0" step="0.01" name="originalPrice" placeholder="Original Price" value={product.originalPrice} onChange={handleChange} />
      <input type="text" name="badge" placeholder="Badge (e.g. -15%)" value={product.badge} onChange={handleChange} />
      <input type="number" min="0" max="5" step="0.1" name="rating" placeholder="Rating (e.g. 4.5)" value={product.rating} onChange={handleChange} />
      <input type="number" min="0" step="1" name="reviews" placeholder="Reviews count" value={product.reviews} onChange={handleChange} />
      <input type="text" name="image" placeholder="Image URL" value={product.image} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={product.description} onChange={handleChange}></textarea>
      <input type="number" min="0" step="1" name="stock" placeholder="Stock" value={product.stock} onChange={handleChange} required />
      <input type="text" name="dosage" placeholder="Dosage info" value={product.dosage} onChange={handleChange} />
      <input type="text" name="ingredients" placeholder="Ingredients (comma-separated)" value={product.ingredients} onChange={handleChange} />
      <input type="text" name="tags" placeholder="Tags (comma-separated)" value={product.tags} onChange={handleChange} />

      <button type="submit">Add Product</button>
    </form>
  );
}
