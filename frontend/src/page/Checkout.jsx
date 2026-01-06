import React from "react";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const navigate = useNavigate();

  const handlePayment = () => {
    // yahan tum apna payment logic ya API call kar sakte ho
    // aur successful hone ke baad redirect karna hai
    navigate("/success"); // success page par redirect
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-6">Checkout Page</h1>
      <button
        onClick={handlePayment}
        className="px-6 py-2 bg-green-600 text-white rounded-md shadow hover:bg-green-700 transition"
      >
        Proceed to Payment
      </button>
    </div>
  );
};

export default Checkout;
