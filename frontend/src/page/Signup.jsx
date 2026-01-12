

import React, { useState } from 'react';
import { Eye, EyeOff, LogIn } from 'lucide-react';
import api from '../api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [adminCode, setAdminCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-4 py-12">
      {/* Card with glassmorphism */}
      <div className="w-full max-w-md bg-white/70 backdrop-blur-xl border border-white/30 rounded-3xl shadow-2xl p-8 md:p-10 transition-all duration-300 hover:shadow-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Create Your Account
          </h2>
          <p className="text-gray-500 text-sm">
            Join JSR Services and start testing & building today
          </p>
        </div>

        {/* Google Signup Button */}
        <button className="w-full flex items-center justify-center gap-3 border border-gray-300 py-3.5 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 shadow-sm hover:shadow-md mb-6 group">
          <img
            src="https://www.svgrepo.com/show/475656/google-color.svg"
            alt="Google"
            className="w-5 h-5 group-hover:scale-110 transition-transform"
          />
          <span className="font-medium text-gray-700">Sign up with Google</span>
        </button>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white/80 text-gray-500">or continue with email</span>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={async (e) => {
          e.preventDefault();
          setLoading(true); setError(null);
          try {
            const payload = { name, email, password };
            if (role) payload.role = role;
            if (role === 'admin') payload.adminCode = adminCode;
            const res = await api.signup(payload);
            login(res);
            if (res && res.user && res.user.role === 'admin') navigate('/admin/dashboard'); else navigate('/dashboard');
          } catch (err) {
            setError((err && err.message) || 'Signup failed');
          } finally { setLoading(false); }
        }}>

             {/* name Field */}
          <div className="relative">
            
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="peer w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder-transparent"
              placeholder="enter your name"
              required
            />
            <label
              htmlFor="name"
              className="absolute left-4 -top-2.5 px-1 bg-white text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-black"
            >
              Name
            </label>
          </div>
          {/* Email Field */}
          <div className="relative">
            
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="peer w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder-transparent"
              placeholder="you@example.com"
              required
            />
            <label
              htmlFor="email"
              className="absolute left-4 -top-2.5 px-1 bg-white text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-black"
            >
              Email address
            </label>
          </div>

          {/* Password Field with Toggle */}
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="peer w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder-transparent pr-12"
              placeholder="••••••••"
              required
            />
            <label
              htmlFor="password"
              className="absolute left-4 -top-2.5 px-1 bg-white text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-black"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Submit Button */}
          {error && <div className="text-red-600 text-sm">{error}</div>}
          {/* Role selector (user/admin) */}
          <div className="flex items-center gap-4">
            <label className="text-sm text-gray-700">Role:</label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="role" value="user" checked={role==='user'} onChange={() => setRole('user')} />
              <span className="text-sm">User</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input type="radio" name="role" value="admin" checked={role==='admin'} onChange={() => setRole('admin')} />
              <span className="text-sm">Admin</span>
            </label>
          </div>

          {role === 'admin' && (
            <div className="relative">
              <input
                type="password"
                id="adminCode"
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                className="peer w-full px-4 py-3.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all placeholder-transparent"
                placeholder="admin signup code"
                required
              />
              <label
                htmlFor="adminCode"
                className="absolute left-4 -top-2.5 px-1 bg-white text-sm text-gray-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:-top-2.5 peer-focus:text-sm peer-focus:text-black"
              >
                Admin signup code
              </label>
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-100 flex items-center justify-center gap-2"
          >
            <LogIn size={18} />
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-gray-600 mt-8">
          Already have an account?{' '}
          <a
            href="/login"
            className="text-black font-semibold hover:underline transition"
          >
            Login here
          </a>
        </p>

        {/* Optional terms */}
        <p className="text-center text-xs text-gray-500 mt-6">
          By signing up, you agree to our{' '}
          <a href="/terms" className="text-gray-700 hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="/privacy" className="text-gray-700 hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default Signup;