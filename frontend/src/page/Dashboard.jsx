import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingCart,
  Layers,
  LifeBuoy,
  User,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from '../auth/AuthProvider';

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", link: "/dashboard", icon: LayoutDashboard },
    { name: "My Services", link: "/dashboard/services", icon: Layers },
    { name: "My Orders", link: "/dashboard/orders", icon: ShoppingCart },
    { name: "Support", link: "/dashboard/support", icon: LifeBuoy },
    { name: "Profile", link: "/dashboard/profile", icon: User },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-black text-white transform transition-transform duration-300
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:relative`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h2 className="text-xl font-bold text-yellow-400">JSR Dashboard</h2>
          <button
            className="lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {navItems.map((item, i) => (
            <NavLink
              key={i}
              to={item.link}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${
                  isActive
                    ? "bg-yellow-400 text-black font-semibold"
                    : "hover:bg-gray-800"
                }`
              }
              onClick={() => setIsSidebarOpen(false)}
            >
              <item.icon size={20} />
              {item.name}
            </NavLink>
          ))}

          <LogoutButton />
        </nav>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <header className="bg-white shadow p-4 flex items-center gap-4">
          <button
            className="lg:hidden"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu />
          </button>
          <h1 className="text-xl font-semibold">
            Welcome back 👋
          </h1>
        </header>

        {/* CONTENT */}
        <main className="p-6 space-y-8">
          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Total Orders" value="12" />
            <StatCard title="Active Services" value="3" color="blue" />
            <StatCard title="Completed" value="7" color="green" />
            <StatCard title="Pending" value="2" color="yellow" />
          </div>

          {/* ACTIVE SERVICES */}
          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">My Active Services</h2>

            <ServiceRow
              title="App Testing (20 Testers)"
              desc="14 Days • Real Devices"
              status="In Progress"
              statusColor="blue"
            />

            <ServiceRow
              title="App Publishing"
              desc="Google Play Store"
              status="Completed"
              statusColor="green"
            />
          </div>

          {/* QUICK ACTIONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ActionButton text="Buy App Testers" bg="black" />
            <ActionButton text="Submit App for Testing" bg="yellow" />
            <ActionButton text="Raise Support Ticket" bg="blue" />
          </div>
        </main>
      </div>

      {/* OVERLAY */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};

/* ================= COMPONENTS ================= */

const StatCard = ({ title, value, color }) => {
  const colors = {
    blue: "text-blue-600",
    green: "text-green-600",
    yellow: "text-yellow-600",
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className={`text-3xl font-bold ${colors[color]}`}>{value}</p>
    </div>
  );
};

const ServiceRow = ({ title, desc, status, statusColor }) => {
  const colors = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    yellow: "bg-yellow-100 text-yellow-600",
  };

  return (
    <div className="flex justify-between items-center border-b py-4 last:border-none">
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-sm text-gray-500">{desc}</p>
      </div>
      <span
        className={`px-3 py-1 rounded-full text-sm ${colors[statusColor]}`}
      >
        {status}
      </span>
    </div>
  );
};

const ActionButton = ({ text, bg }) => {
  const colors = {
    black: "bg-black text-white",
    yellow: "bg-yellow-400 text-black font-semibold",
    blue: "bg-blue-600 text-white",
  };

  return (
    <button
      className={`${colors[bg]} p-5 rounded-xl hover:opacity-90 transition`}
    >
      {text}
    </button>
  );
};

const LogoutButton = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <button
      className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-600 w-full mt-6"
      onClick={() => { logout(); navigate('/login'); }}
    >
      <LogOut size={20} />
      Logout
    </button>
  );
};

export default Dashboard;
