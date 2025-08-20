import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import "./header.css";


type HeadersProp =  {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
}




function Headers({cart} : HeadersProp) {
const Navigate = useNavigate()
const [searchParams] = useSearchParams();
const searchText = searchParams.get('search')
const [search, setSearch] = useState(searchText || '')

function searchInput(event: React.ChangeEvent<HTMLInputElement>) {
  setSearch(event.target.value)
}

function searchItem() {
  Navigate(`/?search=${search}`)
}

  let cartQuantity = 0;
   
  cart.forEach((cartItem) => {
    cartQuantity = cartItem.quantity + cartQuantity
  })


    return (
           <div className="header">
        <div className="left-section">
          <a href="/" className="header-link">
            <img className="logo" src="images/logo-white.png" />
            <img className="mobile-logo" src="images/mobile-logo-white.png" />
          </a>
        </div>

        <div className="middle-section">
          <input className="search-bar" type="text" placeholder="Search" onChange={searchInput}/>

          <button className="search-button" onClick={searchItem}>
            <img className="search-icon" src="images/icons/search-icon.png" />
          </button>
        </div>

        <div className="right-section">
          <a className="orders-link header-link" href="/orders">
            <span className="orders-text">Orders</span>
          </a>

          <a className="cart-link header-link" href="/checkout">
            <img className="cart-icon" src="images/icons/cart-icon.png" />
            <div className="cart-quantity">{cartQuantity}</div>
            <div className="cart-text">Cart</div>
          </a>
        </div>
      </div>
    )
}

export default Headers;