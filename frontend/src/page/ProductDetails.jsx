import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from '../api';
import { addToCart } from '../utils/cart';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    api.getProduct(id)
      .then((data) => { if (mounted) setProduct(data); })
      .catch((err) => { if (mounted) setError(err.message || 'Failed to load'); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [id]);

  if (loading) return <div className="p-8 text-center">Loading product...</div>;
  if (error) return <div className="p-8 text-center text-red-600">{error}</div>;
  if (!product) return <div className="p-8 text-center">Product not found</div>;

  return (
    <>
      <div className="max-w-4xl mx-auto my-10 p-6 bg-white shadow-md rounded-lg">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 flex justify-center items-center bg-gray-200 rounded-lg h-64">
            {product.image ? <img src={product.image} alt={product.title} className="object-contain h-full" /> : <span className="text-gray-500">Image</span>}
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">{product.title}</h1>
            <p className="text-gray-600 mb-6">{product.description}</p>
            <div className="flex justify-center md:justify-start gap-4">
              <button className="px-5 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition">{product.price} ₹</button>
              <button onClick={()=>{ addToCart(product); alert('Added to cart'); }} className="px-5 py-2 bg-yellow-500 text-white rounded-md shadow hover:bg-yellow-600 transition">Add To Cart</button>
            </div>
          </div>
        </div>
      </div>

      <h1 className="text-center text-xl font-semibold my-8">Related Products</h1>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Related products placeholder - could fetch similar items */}
      </div>
    </>
  );
};

export default ProductDetails;
