import {Routes, Route} from 'react-router';
import HomePage from './Home/HomePage'
import CheckoutPage from './Checkout/Checkout';
import OrdersPage from './Orders/Orders';
import TrackingPage from './Tracking/Tracking';
import './App.css'

function App() {


  return (
    <>
    <Routes>
      <Route path='/' element={<HomePage />}/>
      <Route path='/checkout' element={<CheckoutPage />}/>
      <Route path='/orders' element={<OrdersPage />}/>
      <Route path='/tracking' element={<TrackingPage />}/>
    </Routes>  
    </>
  )
}

export default App
