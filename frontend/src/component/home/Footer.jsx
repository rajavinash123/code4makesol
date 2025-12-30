import React from 'react';
import { Twitter, Github, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white bg-amber-100 text-black-300">
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 mx-auto max-w-screen-2xl">
        <div className="py-12 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
          {/* Brand + Description + Socials */}
          <div className="space-y-6">
            <a href="/" className="inline-block">
              <img
                src="src/assets/code4makelogo.png" // better to keep in public/assets
                alt="code4make Logo"
                className="w-16 h-auto rounded-3xl shadow-sm"
              />
            </a>
            <p className="text-sm text-black-400 leading-relaxed max-w-xs">
              From Testing to Launch — We Make Your App & Game Production Ready.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com/yourhandle"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com/company/yourcompany"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-yellow-400 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-10 md:gap-16 col-span-2">
            {/* Resources */}
            <div>
              <h3 className="font-semibold text-yellow-400 mb-5 text-base">RESOURCES</h3>
              <ul className="space-y-3 text-sm">
                <li><a href="/" className="hover:text-yellow-400 transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-yellow-400 transition-colors">About Us</a></li>
                <li><a href="/blog" className="hover:text-yellow-400 transition-colors">Blog</a></li>
                <li><a href="/shop" className="hover:text-yellow-400 transition-colors">Shop</a></li>
              </ul>
            </div>
             
            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold text-yellow-400 mb-5">Services</h3>
              <ul className="space-y-3 text-sm">
                <li><a href="/services" className="hover:text-yellow-400 transition-colors">App Development</a></li>
                <li><a href="/testing" className="hover:text-yellow-400 transition-colors">App Testing</a></li>
                <li><a href="/game-dev" className="hover:text-yellow-400 transition-colors">Game Development</a></li>
                <li><a href="/bug-fixing" className="hover:text-yellow-400 transition-colors">Bug Fixing & Publish</a></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold text-yellow-400 mb-5 text-base">COMPANY</h3>
              <ul className="space-y-3 text-sm">
                <li><a href="/contact" className="hover:text-yellow-400 transition-colors">Contact Us</a></li>
                <li><a href="/my-account" className="hover:text-yellow-400 transition-colors">My Account</a></li>
                <li><a href="/cart" className="hover:text-yellow-400 transition-colors">Cart</a></li>
                <li><a href="/payment-refund-policy" className="hover:text-yellow-400 transition-colors">Payment & Refund Policy</a></li>
                <li><a href="/privacy-policy" className="hover:text-yellow-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>
            Copyright © {new Date().getFullYear()}{" "}
            <a href="/" className="hover:text-yellow-400 transition-colors">code4make</a>.  
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
