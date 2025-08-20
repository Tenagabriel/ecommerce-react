import axios from "axios";
import dayjs from "dayjs";
import { useState } from "react";
import DeliveryOptions from "./deliveryOptions";
import { formatMoney } from "../utils/formatMoney.ts";

function CartContainer({cartItem, 
    fetchCart,
    cartDeliveryDate, 
    deliveryOptions, 
    }) {
  const [isUpdating, setIsUpdating] = useState(true);
  const [inputValue, setInputValue] = useState(cartItem.quantity);

  function quantityInput(event) {
    setInputValue(event.target.value);
  }

  function updateQuantity() {
    setIsUpdating(false);
  }

 async function saveQuantity() {
    setIsUpdating(true);
  await axios.put(`/api/cart-items/${cartItem.productId}`, {
        quantity: Number(inputValue)
    })
   await fetchCart();
  }

  const deleteItem = async () => {
   await axios.delete(`/api/cart-items/${cartItem.productId}`);
   await fetchCart();
  };

  return (
    <div className="cart-item-container">
      <div className="delivery-date">
        Delivery date:{" "}
        {dayjs(cartDeliveryDate.estimatedDeliveryTimeMs).format(
          "dddd, MMMM D"
        )}
      </div>

      <div className="cart-item-details-grid">
        <img className="product-image" src={cartItem.product.image} />

        <div className="cart-item-details">
          <div className="product-name">{cartItem.product.name}</div>
          <div className="product-price">
            {formatMoney(cartItem.product.priceCents)}
          </div>
          <div className="product-quantity">
            <span>
              Quantity:{" "}
              <span
                className="quantity-label"
                style={{
                  display: isUpdating === false ? "none" : "initial",
                }}
              >
                {inputValue}
              </span>
              <input
                type="Number"
                className="quantity-input"
                value={inputValue}
                max={10}
                onChange={quantityInput}
                style={{
                  display: isUpdating === true ? "none" : "initial",
                }}
              />
              <span
                className="save-quantity-link link-primary"
                onClick={saveQuantity}
                style={{
                  display: isUpdating === true ? "none" : "initial",
                }}
              >
                save
              </span>
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={updateQuantity}
              style={{
                display: isUpdating === false ? "none" : "initial",
              }}
            >
              Update
            </span>
            <span
              className="delete-quantity-link link-primary"
              onClick={deleteItem}
            >
              Delete
            </span>
          </div>
        </div>

        <DeliveryOptions
          deliveryOptions={deliveryOptions}
          cartItem={cartItem}
          fetchCart={fetchCart}
        />
      </div>
    </div>
  );
}

export default CartContainer;
