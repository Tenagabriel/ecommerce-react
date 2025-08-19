import axios from "axios";
import { useEffect, useState } from "react";
import CartContainer from "./cartItemContainer";


function OrderSummary({ cart, fetchCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);


  useEffect(() => {
    const fetchDeliveryOptions = async () => {
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime"
      );
      setDeliveryOptions(response.data);
    };

    fetchDeliveryOptions();
  }, []);

  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          const cartDeliveryDate = deliveryOptions.find(
            (deliveryOption) => {
              return deliveryOption.id === cartItem.deliveryOptionId;
            }
          );

          return (
            <CartContainer key={cartItem.productId} 
            cartItem={cartItem} 
            cartDeliveryDate={cartDeliveryDate} 
            fetchCart={fetchCart}
            deliveryOptions={deliveryOptions}
            />
        
          );
        })}
    </div>
  );
}

export default OrderSummary;
