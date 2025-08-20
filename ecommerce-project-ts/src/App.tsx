import { Routes, Route } from "react-router";
import axios from "axios";
import { useEffect, useState } from "react";
import HomePage from "./pages/Home/HomePage";
import CheckoutPage from "./pages/Checkout/Checkout";
import OrdersPage from "./pages/Orders/Orders";
import TrackingPage from "./pages/Tracking/Tracking";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  };


  

  useEffect(() => {
    fetchCart();
  }, []);

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={<HomePage cart={cart} fetchCart={fetchCart} />}
        />
        <Route path="/checkout" element={<CheckoutPage cart={cart} fetchCart={fetchCart}/>} />
        <Route path="/orders" element={<OrdersPage cart={cart}/>} />
        <Route path="/tracking" element={<TrackingPage />} />
      </Routes>
    </>
  );
}

export default App;
