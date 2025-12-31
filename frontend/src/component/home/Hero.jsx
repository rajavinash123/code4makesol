import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export const Hero = () => {
  const navigate = useNavigate();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div>
      <section
        className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] 
                   w-full bg-no-repeat bg-cover bg-center pb-32 md:pb-44"
      >
        {/* Navbar */}
        <nav className="flex items-center justify-between p-4 md:px-16 lg:px-24 xl:px-32 md:py-6 w-full bg-white/90 backdrop-blur-md sticky top-0 z-50">
          <a href="/" aria-label="Home">
            <img
              src="/src/assets/code4makelogo.png" // ← Important: Vite uses /src/... or put in public/
              alt="code4make Logo"
              className="w-20 h-auto rounded-3xl"
            />
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            <a href="#" className="hover:text-gray-700 transition-colors">
              Home
            </a>

            <div className="relative group flex items-center gap-1 cursor-pointer">
              <span>Service</span>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path
                  d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2"
                  stroke="#050040"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="absolute bg-white shadow-xl rounded-xl p-5 top-10 left-0 opacity-0 -translate-y-4 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 min-w-[180px] flex flex-col gap-3">
                <a href="service" className="hover:text-blue-600 transition">
                  Game dev
                </a>
                <a href="service" className="hover:text-blue-600 transition">
                  App dev
                </a>
                <a href="service" className="hover:text-blue-600 transition">
                  App Testing
                </a>
                <a href="service" className="hover:text-blue-600 transition">
                  Bug Fixing & Publish
                </a>
              </div>
            </div>

            <a
              href="/products"
              className="hover:text-gray-700 transition-colors"
            >
              Buy
            </a>
            <a href="/blog" className="hover:text-gray-700 transition-colors">
              Blog
            </a>

            <button
              onClick={() => navigate("/dashboard")}
              className="mt-4 bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-black transition"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={toggleMenu}
            className="md:hidden bg-gray-900 text-white p-3 rounded-full"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </nav>

        {/* Mobile Menu Panel – controlled by React state */}
        <div
          className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
            isMenuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className={`fixed inset-y-0 left-0 w-4/5 max-w-xs bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            } flex flex-col`}
          >
            <div className="flex items-center justify-between p-5 border-b">
              <img
                src="/assets/code4makelogo.png"
                alt="code4make Logo"
                className="w-16 h-auto rounded-3xl"
              />
              <button
                onClick={toggleMenu}
                className="text-gray-700 p-2 rounded-full hover:bg-gray-100"
                aria-label="Close menu"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col p-5 gap-6 font-medium text-lg">
              <a
                href="#"
                className="hover:text-indigo-600 transition"
                onClick={toggleMenu}
              >
                Home
              </a>
              <a
                href="#"
                className="hover:text-indigo-600 transition"
                onClick={toggleMenu}
              >
                services
              </a>
              <a
                href="#"
                className="hover:text-indigo-600 transition"
                onClick={toggleMenu}
              >
                Testing work
              </a>
              <Link
                to="/price"
                className="hover:text-indigo-600 transition"
                onClick={toggleMenu}
              >
                Price
              </Link>
              <button
                onClick={() => navigate("/dashboard")}
                className="mt-4 bg-gray-900 text-white px-6 py-3 rounded-full font-medium hover:bg-black transition"
              >
                Get Started
              </button>
            </div>
          </div>

          {/* Overlay – click to close */}
          <div className="flex-1" onClick={toggleMenu}></div>
        </div>

        {/* Hero Content */}
        {/* Hero Content */}
        <div className="text-center px-5 mt-24 md:mt-32 text-white">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 border border-yellow-400/60 
                  hover:border-b-yellow-300 rounded-full px-5 py-2 text-sm mb-8 
                  bg-black/60 backdrop-blur-sm"
          >
            <span className="text-gray-200">
              Trusted by App & Game Developers
            </span>
            <span className="text-yellow-400 font-semibold">→ Get Started</span>
          </div>

          {/* Title */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl 
                 font-extrabold tracking-tight max-w-5xl mx-auto leading-tight"
          >
            JSR Services
            <span className="block text-yellow-400 mt-2">
              20+ Testers • Apps • Games • Bug Fixing
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-base md:text-lg text-black max-w-3xl mx-auto">
            Closed Testing, App Development & Game QA using real devices. 14
            days continuous testing with publishing guarantee.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button   onClick={() => navigate("/price")}
              className="bg-yellow-400 hover:bg-yellow-500 text-black 
                       px-8 py-4 rounded-full font-bold transition 
                       shadow-lg transform hover:scale-105 active:scale-100"
            >
              Get App Testers
            </button>

            <button
              className="border-2 border-yellow-400 text-yellow-400 
                       hover:bg-yellow-400 hover:text-black 
                       px-8 py-4 rounded-full font-semibold transition 
                       flex items-center gap-2 group"
            >
              View Game & App Work
              <svg
                className="group-hover:translate-x-1 transition-transform"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
