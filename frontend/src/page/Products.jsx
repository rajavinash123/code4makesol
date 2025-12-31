import React from 'react';
import { Star, Heart, ShoppingCart } from 'lucide-react';

const products = () => {
  // Example product data (you can pass this as props or fetch from API)
  const product = {
    name: "unity ads app",
    shortDesc: "this is a complete unity ads app with full source code and documentation.",
    price: 3499,
    discountPrice: 2799,
    discountPercent: 20,
    rating: 4.7,
    reviewsCount: 1243,
    imageUrl: "https://jsrdeveloper.com/wp-content/uploads/2023/09/Copy-of-How-to-2.png",
    inStock: true,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: Product Image / Banner */}
          <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Main product image */}
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-auto object-cover aspect-[4/3] md:aspect-square transition-transform duration-500 hover:scale-105"
            />

            {/* Badges */}
            {product.discountPercent > 0 && (
              <div className="absolute top-4 left-4 bg-red-500 text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-md">
                -{product.discountPercent}%
              </div>
            )}

            {/* Wishlist button */}
            <button className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors">
              <Heart className="w-6 h-6 text-gray-600 hover:text-red-500 transition-colors" />
            </button>

            {/* Small gallery thumbnails (optional) */}
            <div className="absolute bottom-4 left-4 right-4 flex gap-3 justify-center">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-16 h-16 bg-white rounded-lg overflow-hidden border-2 border-white shadow-sm cursor-pointer hover:border-blue-500 transition"
                >
                  <img
                    src={product.imageUrl}
                    alt={`Thumbnail ${i}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-center">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              {product.name}
            </h1>

            {/* Short description */}
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              {product.shortDesc}
            </p>

            {/* Reviews */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 font-medium">
                {product.rating} ({product.reviewsCount} reviews)
              </span>
            </div>

            {/* Price / Discount */}
            <div className="flex items-end gap-4 mb-8">
              {product.discountPrice ? (
                <>
                  <span className="text-4xl md:text-5xl font-bold text-gray-900">
                    ₹{product.discountPrice.toLocaleString()}
                  </span>
                  <span className="text-2xl text-gray-500 line-through">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-lg font-semibold text-green-600">
                    {product.discountPercent}% off
                  </span>
                </>
              ) : (
                <span className="text-4xl md:text-5xl font-bold text-gray-900">
                  ₹{product.price.toLocaleString()}
                </span>
              )}
            </div>

            {/* Stock status */}
            {product.inStock ? (
              <p className="text-green-600 font-medium mb-6">In Stock – Ready to Ship</p>
            ) : (
              <p className="text-red-600 font-medium mb-6">Out of Stock</p>
            )}

            {/* Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition shadow-lg flex items-center justify-center gap-3 text-lg">
                <ShoppingCart className="w-6 h-6"  />
                Add to Cart
              </button>

              <button className="flex-1 border-2 border-gray-300 hover:bg-gray-100 text-gray-800 font-bold py-4 px-8 rounded-xl transition flex items-center justify-center gap-3 text-lg">
                Buy Now
              </button>
            </div>

            {/* Extra info */}
            <div className="mt-10 text-sm text-gray-500 space-y-2">
              <p>✓ Free Shipping on orders above ₹999</p>
              <p>✓ 7-day easy return policy</p>
              <p>✓ Cash on Delivery available</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default products;