import React, { useEffect, useState } from 'react';

const DashboardHome = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch('/api/orders/me', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
        if (!res.ok) return;
        const data = await res.json();
        setOrders(data || []);
      } catch (e) { console.error(e); }
    };
    fetchOrders();
  }, []);

  const total = orders.reduce((s, o) => s + Number(o.totalAmount || 0), 0).toFixed(2);

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard title="My Orders" value={orders.length} />
        <StatCard title="Total Spent" value={`$${total}`} color="blue" />
        <StatCard title="Pending" value={orders.filter(o => o.status === 'pending').length} color="green" />
        <StatCard title="Paid" value={orders.filter(o => o.status === 'paid').length} color="yellow" />
      </div>

      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
        {orders.length === 0 && <p className="text-sm text-gray-500">No orders yet.</p>}
        {orders.slice(0, 5).map(order => (
          <div key={order.id} className="border-b py-3 last:border-none">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">Order #{order.id}</p>
                <p className="font-semibold">{new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${order.totalAmount}</p>
                <p className="text-sm text-gray-500">{order.status}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StatCard = ({ title, value, color }) => (
  <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border">
    <p className="text-gray-400 text-sm">{title}</p>
    <p className={`text-3xl font-bold ${color === 'blue' ? 'text-blue-600' : color === 'green' ? 'text-green-600' : color === 'yellow' ? 'text-yellow-600' : ''}`}>{value}</p>
  </div>
);

export default DashboardHome;
