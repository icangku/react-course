import { Route, Routes } from 'react-router'
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { NotFound } from './pages/NotFound'
import axios from 'axios'
import { useEffect, useState } from 'react'
import './App.css'
window.axios = axios

function App() {
  const [cart, setCart] = useState([]);
  const getCartItems = async() => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data)
  }
  useEffect(() => {
    getCartItems()
  }, [])
  return (
    <Routes>
      <Route index element={<HomePage cart={cart} loadCart={getCartItems} />}/>
      <Route path="checkout" element={<CheckoutPage cart={cart} loadCart={getCartItems} />}/>
      <Route path="orders" element={<OrdersPage cart={cart} loadCart={getCartItems}/>}/>
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart}/>}/>
      <Route path="*" element={<NotFound cart={cart}/>} />
    </Routes>
  )
}

export default App
