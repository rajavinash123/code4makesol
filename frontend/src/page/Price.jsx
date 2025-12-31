import React from 'react';
import { Check, Star } from 'lucide-react';

export const Price = () => {
    
    
  const plans = [
    {
      testers: 20,
      price: 1499,
      description: "20+ testers + extra safety testers",
      guarantee: "100% testing approval guarantee",
      popularity: 64,
      isPopular: true,
    },
    {
      testers: 12,
      price: 1199,
      description: "Standard testing package",
      popularity: 25,
      isPopular: false,
    },
    {
      testers: 8,
      price: 899,
      description: "Basic testing coverage",
      popularity: 7,
      isPopular: false,
    },
    {
      testers: 5,
      price: 649,
      description: "Minimal testing package",
      popularity: 4,
      isPopular: false,
    },
  ];

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Tester Package
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Real device testing • Detailed reports • Fast turnaround
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {plans.map((plan) => (
            <div
              key={plan.testers}
              className={`relative rounded-3xl border-2 ${
                plan.isPopular
                  ? 'border-yellow-500 shadow-2xl scale-105 sm:scale-110'
                  : 'border-gray-200 shadow-lg'
              } bg-white overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2`}
            >
              {/* Popular badge */}
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-yellow-500 text-black text-xs font-bold px-4 py-1 rounded-bl-xl rounded-tr-xl shadow-md">
                  Most Popular
                </div>
              )}

              <div className="p-6 sm:p-8">
                {/* Testers count */}
                <div className="text-center mb-6">
                  <h3 className="text-5xl sm:text-6xl font-extrabold text-gray-900">
                    {plan.testers}
                  </h3>
                  <p className="text-lg font-semibold text-gray-600 mt-1">
                    Testers
                  </p>
                </div>

                {/* Price */}
                <div className="text-center mb-6">
                  <span className="text-4xl sm:text-5xl font-bold text-gray-900">
                    ₹{plan.price}
                  </span>
                  <span className="text-gray-500 text-lg"> / package</span>
                </div>

                {/* Description */}
                <p className="text-center text-gray-600 mb-6 text-sm sm:text-base">
                  {plan.description}
                </p>

                {plan.guarantee && (
                  <p className="text-center text-green-600 font-medium mb-8 text-sm">
                    {plan.guarantee}
                  </p>
                )}

                {/* Features list */}
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Real device testing</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Detailed bug reports</span>
                  </li>
                  <li className="flex items-center gap-2 text-gray-700">
                    <Check className="w-5 h-5 text-green-500" />
                    <span>Fast delivery</span>
                  </li>
                </ul>

                {/* Popularity bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Client choice</span>
                    <span>{plan.popularity}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-500 transition-all duration-1000"
                      style={{ width: `${plan.popularity}%` }}
                    />
                  </div>
                </div>

                {/* Order Button */}
                <a
                  href="https://api.whatsapp.com/message/UVXXVUFK2VG5K1?autoload=1&app_absent=0"
                  className={`block w-full py-4 px-6 rounded-xl font-bold text-center transition-all duration-300 ${
                    plan.isPopular
                      ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-lg hover:shadow-xl'
                      : 'bg-gray-800 hover:bg-gray-900 text-white'
                  } transform hover:scale-[1.02] active:scale-100`}
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Trust / FAQ small text */}
        <div className="text-center mt-12 text-gray-600">
          <p className="text-lg mb-2">
            Not sure which package? <span className="font-medium text-yellow-600">Contact us</span> for free consultation.
          </p>
          <p className="text-sm">All packages include full report + 48-hour support after delivery.</p>
        </div>
      </div>
    </section>
  );
};