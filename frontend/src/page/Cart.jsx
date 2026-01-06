import React from 'react'
import { Link } from 'react-router-dom'

const Cart = () => {
  return (
    <>
      {/* Empty Cart Example */}
      <div className="max-w-3xl mx-auto my-10">
        <div className="text-center py-10">
          <h1 className="text-2xl font-semibold text-gray-700 mb-4">
            Your Cart is Empty
          </h1>
          <Link
            to={"/"}
            className="px-6 py-2 bg-yellow-500 text-white rounded-md shadow hover:bg-yellow-600 transition"
          >
            Continue Shopping...
          </Link>
        </div>
      </div>

      {/* Example Product Card (Static Design) */}
      <div className="max-w-3xl mx-auto my-10">
        <div className="flex bg-white shadow-md rounded-lg overflow-hidden mb-6">
          <div className="w-1/3 bg-gray-200 flex items-center justify-center">
            <span className="text-gray-500">Image</span>
          </div>
          <div className="w-2/3 p-6 text-center">
            <h5 className="text-lg font-bold text-gray-800 mb-2">
              Product Title
            </h5>
            <p className="text-gray-600 mb-4">
              This is a short product description for design purposes.
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md shadow hover:bg-blue-700 transition">
                999 ₹
              </button>
              <button className="px-4 py-2 bg-yellow-500 text-white rounded-md shadow hover:bg-yellow-600 transition">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Buttons */}
      <div className="flex justify-center items-center gap-6 my-10">
        <button className="px-6 py-2 bg-yellow-500 text-white rounded-md shadow hover:bg-yellow-600 transition">
          CheckOut
        </button>
        <button className="px-6 py-2 bg-red-600 text-white rounded-md shadow hover:bg-red-700 transition">
          Clear Cart
        </button>
      </div>
    </>
  )
}

export default Cart
