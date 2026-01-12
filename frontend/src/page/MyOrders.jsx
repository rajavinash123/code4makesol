import React, { useEffect, useState } from 'react';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await (await fetch('/api/orders/me', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })).json();
        setOrders(data || []);
      } catch (e) { console.error(e); }
    };
    fetchOrders();
  }, []);

  const payOrder = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/pay`, { method: 'POST', headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
      if (!res.ok) throw new Error('Payment failed');
      const updated = await res.json();
      setOrders((prev) => prev.map(o => o.id === updated.id ? updated : o));
    } catch (e) { console.error(e); alert(e.message || 'Payment failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      <div className="space-y-4">
        {orders.length === 0 && <div className="bg-white p-4 rounded shadow">No orders yet.</div>}
        {orders.map(order => (
          <div key={order.id} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="text-sm text-gray-500">Order #{order.id}</p>
                <p className="font-semibold">Placed: {new Date(order.createdAt).toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-semibold">{order.status}</p>
              </div>
            </div>

            <div className="border-t pt-3">
              {order.OrderItems && order.OrderItems.length > 0 ? (
                <ul className="space-y-2">
                  {order.OrderItems.map(item => (
                    <li key={item.id} className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold">{item.Product ? item.Product.title : 'Product'}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity} • ${item.price}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        {item.Product && item.Product.file_url && (
                          <a href={item.Product.file_url} className="px-3 py-1 bg-black text-white rounded" target="_blank" rel="noreferrer">Download</a>
                        )}
                        <span className="text-sm text-gray-500">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-gray-500">No items found in this order.</p>
              )}
            </div>

            <div className="mt-3 flex justify-between items-center">
              <p className="text-lg font-bold">Total: ${order.totalAmount}</p>
              {order.status === 'pending' ? (
                <button onClick={()=>payOrder(order.id)} className="px-4 py-2 bg-green-600 text-white rounded">Pay Now</button>
              ) : (
                <span className="text-sm text-green-600 font-semibold">{order.status}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
