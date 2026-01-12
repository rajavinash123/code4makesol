import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCart, clearCart, cartTotal } from '../utils/cart';
import api from '../api';

const Checkout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    const items = getCart();
    if (!items || items.length === 0) return alert('Cart is empty');
    const payload = { totalAmount: Number(cartTotal(items).toFixed(2)), items: items.map(i=>({ productId: i.productId, quantity: i.quantity, price: i.price })) };
    try {
      setLoading(true);
      // Here you would integrate with payment provider. For now we create order directly.
      const res = await api.createOrder(payload);
      clearCart();
      navigate('/dashboard/orders');
    } catch (e) {
      console.error(e);
      alert(e.message || 'Payment / order failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <p className="mb-4">Total: ${cartTotal()}</p>
      <button
        onClick={handlePayment}
        disabled={loading}
        className="px-6 py-2 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition"
      >
        {loading ? 'Processing...' : 'Proceed to Payment'}
      </button>
    </div>
  );
};

export default Checkout;
