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
import Signup from './page/Sinup'
import Login from './page/Login'
import { Price } from './component/home/Pricing'




function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/payment-refund-policy" element={<RefundPolicy />} />
      <Route path='/products' element={<Products />} />
      <Route path='/dashboard' element={<Dashboard />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/login' element={<Login />} />
      <Route path='/price' element={<Price />} />
    </Routes>
  )
}

export default App
