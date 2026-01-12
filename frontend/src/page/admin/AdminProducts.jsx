import React, { useEffect, useState } from 'react';
import api from '../../api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price: '', category: '' });
  const [file, setFile] = useState(null);

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    try { const res = await api.getProducts(); setProducts(res || []); } catch (e) { console.error(e); }
  };

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('description', form.description);
    fd.append('price', parseFloat(form.price));
    fd.append('category', form.category);
    if (file) fd.append('image', file);
    const token = localStorage.getItem('token');
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` }, // DO NOT set Content-Type
      body: fd
    });
    if (!res.ok) throw await res.json();
    setForm({ title: '', description: '', price: '', category: '' });
    setFile(null);
    await fetchProducts();
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error('Delete failed');
      await fetchProducts();
    } catch (e) { console.error(e); }
  };

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', price: '', category: '' });

  const startEdit = (p) => { setEditId(p.id); setEditForm({ title: p.title||'', description: p.description||'', price: p.price||'', category: p.category||'' }); };

  const cancelEdit = () => { setEditId(null); setEditForm({ title: '', description: '', price: '', category: '' }); }

  const saveEdit = async (id) => {
    try {
      const fd = new FormData();
      fd.append('title', editForm.title);
      fd.append('description', editForm.description);
      fd.append('price', parseFloat(editForm.price));
      fd.append('category', editForm.category);
      if (file) fd.append('image', file);
      const token = localStorage.getItem('token');
      const res = await fetch(`/api/products/${id}`, { method: 'PUT', headers: { Authorization: `Bearer ${token}` }, body: fd });
      if (!res.ok) throw await res.json();
      setEditId(null); setFile(null);
      await fetchProducts();
    } catch (e) { console.error(e); }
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
            <input type="file" onChange={e => setFile(e.target.files[0])} className="p-2 border rounded mb-3" />
            <button className="bg-black text-white px-4 py-2 rounded">Add Product</button>
          </div>
        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <table className="w-full text-left">
          <thead><tr><th>Title</th><th>Price</th><th>Category</th><th>Actions</th></tr></thead>
          <tbody>
            {products.map(p=> (
              <tr key={p.id} className="border-t">
                <td className="py-2">
                  {editId === p.id ? <input value={editForm.title} onChange={e=>setEditForm({...editForm,title:e.target.value})} className="p-1 border rounded w-full"/> : p.title}
                </td>
                <td>{editId === p.id ? <input value={editForm.price} onChange={e=>setEditForm({...editForm,price:e.target.value})} className="p-1 border rounded w-20"/> : p.price}</td>
                <td>{editId === p.id ? <input value={editForm.category} onChange={e=>setEditForm({...editForm,category:e.target.value})} className="p-1 border rounded w-28"/> : p.category}</td>
                <td>
                  {editId === p.id ? (
                    <>
                      <button onClick={()=>saveEdit(p.id)} className="bg-green-600 text-white px-2 py-1 rounded mr-2">Save</button>
                      <button onClick={cancelEdit} className="bg-gray-300 px-2 py-1 rounded">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={()=>startEdit(p)} className="bg-blue-600 text-white px-2 py-1 rounded mr-2">Edit</button>
                      <button onClick={()=>deleteProduct(p.id)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProducts;
