import axios from "axios";
import { useState } from "react";

function Product({ product, fetchCart }) {

      const [quantity, setQuantity] = useState("1");
  const [addedMessage, setAddedMessage] = useState(false);

  function selectQuantity(event) {
    setQuantity(event.target.value);
  }

  function addToCart() {
    axios.post("/api/cart-items", {
      productId: product.id,
      quantity: Number(quantity),
    });
    fetchCart();
    setAddedMessage(true);

    setTimeout(() => {
      setAddedMessage(false);
    }, 2000);
  }

  return (
      <div key={product.id} className="product-container">
      <div className="product-image-container">
        <img className="product-image" src={product.image} />
      </div>

      <div className="product-name limit-text-to-2-lines">{product.name}</div>

      <div className="product-rating-container">
        <img
          className="product-rating-stars"
          src="images/ratings/rating-45.png"
        />
        <div className="product-rating-count link-primary">87</div>
      </div>

      <div className="product-price">$10.90</div>

      <div className="product-quantity-container">
        <select onChange={selectQuantity}>
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div className="product-spacer"></div>

      <div
        className="added-to-cart"
        style={{ opacity: addedMessage === true ? 1 : 0 }}
      >
        <img src="images/icons/checkmark.png" />
        Added
      </div>

      <button className="add-to-cart-button button-primary" onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default Product;
