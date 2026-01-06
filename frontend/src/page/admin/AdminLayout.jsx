import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Layers, FileText, ShoppingCart, Users } from 'lucide-react';

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-xl font-bold mb-6">Code4Make Admin</h2>
        <nav className="space-y-2">
          <NavLink to="/admin/dashboard" className={({isActive})=> isActive? 'block px-3 py-2 bg-yellow-400 text-black rounded':'block px-3 py-2 hover:bg-gray-800 rounded'}>
            <LayoutDashboard size={16} className="inline mr-2"/> Dashboard
          </NavLink>
          <NavLink to="/admin/products" className={({isActive})=> isActive? 'block px-3 py-2 bg-yellow-400 text-black rounded':'block px-3 py-2 hover:bg-gray-800 rounded'}>
            <Layers size={16} className="inline mr-2"/> Products
          </NavLink>
          <NavLink to="/admin/blogs" className={({isActive})=> isActive? 'block px-3 py-2 bg-yellow-400 text-black rounded':'block px-3 py-2 hover:bg-gray-800 rounded'}>
            <FileText size={16} className="inline mr-2"/> Blogs
          </NavLink>
          <NavLink to="/admin/orders" className={({isActive})=> isActive? 'block px-3 py-2 bg-yellow-400 text-black rounded':'block px-3 py-2 hover:bg-gray-800 rounded'}>
            <ShoppingCart size={16} className="inline mr-2"/> Orders
          </NavLink>
          <NavLink to="/admin/users" className={({isActive})=> isActive? 'block px-3 py-2 bg-yellow-400 text-black rounded':'block px-3 py-2 hover:bg-gray-800 rounded'}>
            <Users size={16} className="inline mr-2"/> Users
          </NavLink>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-100">
        {children}
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
