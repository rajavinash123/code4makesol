import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from '../api';
import { addToCart } from '../utils/cart';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    api.getProducts()
      .then((data) => { if (mounted) setProducts(data); })
      .catch((err) => { if (mounted) setError(err.message || 'Failed to load'); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-8 text-center">Loading products...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto my-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p) => (
          <div key={p.id} className="bg-white shadow-md rounded-lg overflow-hidden text-center">
            <Link to={`/product/${p.id}`} className="flex justify-center items-center bg-gray-200 h-48">
              {p.image ? <img src={p.image} alt={p.title} className="object-contain h-full" /> : <span className="text-gray-500">Image</span>}
            </Link>
              <div className="p-4">
              <h5 className="text-lg font-bold text-gray-800 mb-2">{p.title}</h5>
              <p className="text-gray-600 mb-4">{p.description}</p>
              <div className="flex justify-center gap-4">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition">{p.price} ₹</button>
                <button onClick={()=>{ addToCart(p); alert('Added to cart'); }} className="px-4 py-2 bg-yellow-500 text-white rounded-md shadow hover:bg-yellow-600 transition">Add To Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
