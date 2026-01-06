import React, { useEffect, useState } from 'react';
import api from '../../api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '' });

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try { const res = await api.getProducts(); setProducts(res || []); } catch (e) { console.error(e); }
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      // Basic create via API (requires admin token)
      const res = await fetch('/api/products', { method: 'POST', headers: { 'Content-Type':'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ ...form, price: parseFloat(form.price) }) });
      if (!res.ok) throw await res.json();
      setForm({ title: '', description: '', price: '', category: '' });
      fetchProducts();
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="bg-white p-4 rounded shadow mb-6">
        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="p-2 border rounded" required />
          <input value={form.price} onChange={e=>setForm({...form,price:e.target.value})} placeholder="Price" className="p-2 border rounded" required />
          <input value={form.category} onChange={e=>setForm({...form,category:e.target.value})} placeholder="Category" className="p-2 border rounded" />
          <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" className="p-2 border rounded" />
          <div className="sm:col-span-2">
            <button className="bg-black text-white px-4 py-2 rounded">Add Product</button>
          </div>
        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <table className="w-full text-left">
          <thead><tr><th>Title</th><th>Price</th><th>Category</th></tr></thead>
          <tbody>
            {products.map(p=> (
              <tr key={p.id} className="border-t"><td className="py-2">{p.title}</td><td>{p.price}</td><td>{p.category}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
