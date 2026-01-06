import React, { useEffect, useState } from 'react';
import api from '../../api';

const AdminDashboard = () => {
  const [counts, setCounts] = useState({ products: 0, blogs: 0, orders: 0 });

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const products = await api.getProducts();
        const blogs = await api.getBlogs();
        const orders = await fetch('/api/orders', { headers: { 'Content-Type': 'application/json' } }).then(r=>r.json()).catch(()=>[]);
        setCounts({ products: products.length || 0, blogs: blogs.length || 0, orders: orders.length || 0 });
      } catch (e) { console.error(e); }
    };
    fetchCounts();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded shadow"> <p className="text-sm text-gray-500">Total Products</p> <p className="text-3xl font-bold">{counts.products}</p></div>
        <div className="bg-white p-6 rounded shadow"> <p className="text-sm text-gray-500">Total Blogs</p> <p className="text-3xl font-bold">{counts.blogs}</p></div>
        <div className="bg-white p-6 rounded shadow"> <p className="text-sm text-gray-500">Total Orders</p> <p className="text-3xl font-bold">{counts.orders}</p></div>
      </div>
    </div>
  );
};

export default AdminDashboard;
