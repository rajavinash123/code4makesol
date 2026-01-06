import React from 'react';

const DashboardHome = () => {
  return (
    <div>
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border">
          <p className="text-gray-400 text-sm">Total Orders</p>
          <p className="text-3xl font-bold">12</p>
        </div>
        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border">
          <p className="text-gray-400 text-sm">Active Services</p>
          <p className="text-3xl font-bold text-blue-600">3</p>
        </div>
        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border">
          <p className="text-gray-400 text-sm">Completed</p>
          <p className="text-3xl font-bold text-green-600">7</p>
        </div>
        <div className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl shadow-md border">
          <p className="text-gray-400 text-sm">Pending</p>
          <p className="text-3xl font-bold text-yellow-600">2</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">My Active Services</h2>
        <div className="flex justify-between items-center border-b py-4">
          <div>
            <p className="font-semibold">App Testing (20 Testers)</p>
            <p className="text-sm text-gray-500">14 Days • Real Devices</p>
          </div>
          <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-600">In Progress</span>
        </div>
        <div className="flex justify-between items-center border-b py-4">
          <div>
            <p className="font-semibold">App Publishing</p>
            <p className="text-sm text-gray-500">Google Play Store</p>
          </div>
          <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-600">Completed</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <button className="bg-black text-white p-5 rounded-xl">Buy App Testers</button>
        <button className="bg-yellow-400 text-black p-5 rounded-xl">Submit App for Testing</button>
        <button className="bg-blue-600 text-white p-5 rounded-xl">Raise Support Ticket</button>
      </div>
    </div>
  );
};

export default DashboardHome;
