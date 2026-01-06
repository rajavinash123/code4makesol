import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './page/Home'
import PrivacyPolicy from './page/PrivacyPolicy'
import RefundPolicy from './page/RefundPolicy'  
import Products from './page/Products'
import Dashboard from './page/Dashboard'
import DashboardHome from './page/DashboardHome'
import MyServices from './page/MyServices'
import MyOrders from './page/MyOrders'
import Support from './page/Support'
import Login from './page/Login'
import { Price } from './component/home/Pricing'
import Cart from './page/Cart'
import ProductDetails from './page/ProductDetails'
import Checkout from './page/Checkout'
import Services from './page/Service'
import Blog from './page/Blog'
import Signup from './page/Signup'
import BlogDetail from './page/BlogDetail'
import ProtectedRoute from './auth/ProtectedRoute'
import Profile from './page/Profile'
import AdminLayout from './page/admin/AdminLayout'
import AdminDashboard from './page/admin/AdminDashboard'
import AdminProducts from './page/admin/AdminProducts'
import AdminBlogs from './page/admin/AdminBlogs'
import AdminUsers from './page/admin/AdminUsers'
import AdminRoute from './auth/AdminRoute'





function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/payment-refund-policy" element={<RefundPolicy />} />
      <Route path='/products' element={<Products />} />
      <Route path='/product/:id' element={<ProductDetails />} />
       <Route path='/service' element={<Services />} />
      <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
        <Route index element={<DashboardHome/>} />
        <Route path='services' element={<MyServices/>} />
        <Route path='orders' element={<MyOrders/>} />
        <Route path='support' element={<Support/>} />
        <Route path='profile' element={<Profile/>} />
      </Route>
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/login' element={<Login />} />
       
      <Route path='/price' element={<Price />} />
      <Route path='/cart' element={<Cart />} />
        <Route path='/blog' element={<Blog />} />
        <Route path='/blog/:id' element={<BlogDetail />} />
          {/* Admin routes */}
          <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="blogs" element={<AdminBlogs />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
       <Route path='/checkout' element={<Checkout />} />
    </Routes>
  )
}

export default App
