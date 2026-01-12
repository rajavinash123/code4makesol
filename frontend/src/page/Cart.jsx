import React, { useEffect, useState } from 'react'
import { getCart, removeFromCart, updateQuantity, cartTotal } from '../utils/cart';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(()=>{ setItems(getCart()); }, []);

  const onRemove = (id) => { setItems(removeFromCart(id)); };
  const onQty = (id, q) => { setItems(updateQuantity(id, q)); };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {items.length === 0 ? (
        <div className="bg-white p-4 rounded shadow">Your cart is empty.</div>
      ) : (
        <div className="space-y-4">
          {items.map(it=> (
            <div key={it.productId} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <p className="font-semibold">{it.title}</p>
                <p className="text-sm text-gray-500">${it.price}</p>
              </div>
              <div className="flex items-center gap-3">
                <input className="w-16 p-1 border rounded" type="number" min="1" value={it.quantity} onChange={e=>onQty(it.productId, Number(e.target.value)||1)} />
                <button onClick={()=>onRemove(it.productId)} className="px-3 py-1 bg-red-600 text-white rounded">Remove</button>
              </div>
            </div>
          ))}

          <div className="bg-white p-4 rounded shadow flex justify-between items-center">
            <p className="font-bold">Total: ${cartTotal(items).toFixed(2)}</p>
            <div>
              <button onClick={()=>navigate('/checkout')} className="px-4 py-2 bg-green-600 text-white rounded">Proceed to Checkout</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart