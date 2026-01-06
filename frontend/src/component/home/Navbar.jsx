import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const user = { name: "avinash" };
  const navigate = useNavigate();

  const logoutUser = () => {
    navigate("/");
  };

  return (
    <div className="shadow bg-white">
      <nav className="flex items-center justify-between max-w-7xl mx-auto px-4 py-3 text-slate-800 transition-all">
        <Link to="/home">
         <img
              src="/src/assets/code4makelogo.png" // ← Important: Vite uses /src/... or put in public/
              alt="code4make Logo"
              className="w-20 h-auto rounded-3xl"
            />
        </Link>

        <div className="flex items-center gap-4 text-sm">
          <p className="max-sm:hidden">Hi, {user?.name}</p>
          <button
            onClick={logoutUser}
            className="bg-green-500 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-green-600 hover:shadow-lg active:scale-95 transition-all duration-200"
          >
            Logout
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
