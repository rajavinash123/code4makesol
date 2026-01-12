import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { getCart } from '../../utils/cart';

const Hero = ({
  title = "JSR Services",
  subtitle = "Apps • Games • Testing • Bug Fixing",
  badgeText = "Trusted by App & Game Developers",
  paragraph = "App Development, Game QA, Closed Testing & Google Play Publishing with real devices and guaranteed results.",
  ctaPrimary = { text: "Get App Testers", path: "/price" },
  ctaSecondary = { text: "View Products", path: "/products" },
  navLinksProp = null,
  showNav = true,
}) => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(() => getCart().length);

  useEffect(() => {
    const onStorage = () => setCartCount(getCart().length);
    const onCustom = (e) => setCartCount((e && e.detail && typeof e.detail.count === 'number') ? e.detail.count : getCart().length);
    window.addEventListener('storage', onStorage);
    window.addEventListener('cartUpdated', onCustom);
    return () => { window.removeEventListener('storage', onStorage); window.removeEventListener('cartUpdated', onCustom); };
  }, []);

  const defaultNavLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/service" },
    { name: "Blog", path: "/blog" },
    { name: "Price", path: "/price" },
  ];

  const navLinks = navLinksProp || defaultNavLinks;

  return (
    <section
      className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] bg-cover bg-center pb-28 md:pb-40"
    >
      {showNav && (
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md">
          <div className="flex items-center justify-between px-5 md:px-16 py-4">
            <Link to="/">
              <img
                src="/src/assets/code4makelogo.png"
                alt="Code4Make"
                className="w-20 rounded-3xl"
              />
            </Link>

            <div className="hidden md:flex items-center gap-8 font-medium">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="hover:text-indigo-600 transition"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                to="/products"
                className="flex items-center gap-2 bg-yellow-400 px-5 py-2 rounded-full font-semibold hover:bg-yellow-500 transition"
              >
                <ShoppingCart size={16} className="mr-2" />
                Products
                {cartCount > 0 && <span className="ml-3 bg-black text-white px-2 py-1 rounded-full text-xs">{cartCount}</span>}
              </Link>

              <button
                onClick={() => navigate("/signup")}
                className="bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-black transition"
              >
                Get Started
              </button>
            </div>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="md:hidden bg-gray-900 text-white p-3 rounded-full"
            >
              ☰
            </button>
          </div>
        </nav>
      )}

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden bg-black/40">
          <div className="bg-white w-72 h-full p-6 shadow-xl">
            <div className="flex justify-between items-center mb-6">
              <img
                src="/src/assets/code4makelogo.png"
                alt="logo"
                className="w-16 rounded-3xl"
              />
              <button onClick={() => setIsMenuOpen(false)}>✕</button>
            </div>

            <div className="flex flex-col gap-5 font-medium">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="hover:text-indigo-600"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                to="/products"
                onClick={() => setIsMenuOpen(false)}
                className="font-semibold"
              >
                Products
              </Link>

              <button
                onClick={() => navigate("/signup")}
                className="mt-4 bg-gray-900 text-white px-6 py-3 rounded-full"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="text-center px-5 mt-20 md:mt-32">
        <span className="inline-block bg-black/70 text-yellow-400 px-5 py-2 rounded-full text-sm mb-6">
          {badgeText}
        </span>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold">
          {title}
          <span className="block text-yellow-400 mt-2">{subtitle}</span>
        </h1>

        <p className="mt-6 max-w-3xl mx-auto text-gray-800">{paragraph}</p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => navigate(ctaPrimary.path)}
            className="bg-yellow-400 px-8 py-4 rounded-full font-bold hover:bg-yellow-500 transition"
          >
            {ctaPrimary.text}
          </button>

          <button
            onClick={() => navigate(ctaSecondary.path)}
            className="border-2 border-yellow-400 text-yellow-400 px-8 py-4 rounded-full hover:bg-yellow-400 hover:text-black transition"
          >
            {ctaSecondary.text}
          </button>

          <button
            onClick={() => navigate('/dashboard/orders')}
            className="flex items-center gap-2 border-2 border-gray-900 text-gray-900 px-5 py-3 rounded-full hover:bg-gray-900 hover:text-white transition"
          >
            <ShoppingCart /> View Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
