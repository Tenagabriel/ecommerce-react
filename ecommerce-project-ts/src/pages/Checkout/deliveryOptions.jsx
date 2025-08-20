import axios from 'axios';
import dayjs from 'dayjs'
import { formatMoney } from "../../utils/formatMoney";

function DeliveryOptions({deliveryOptions, cartItem, fetchCart}) {

  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        
       async function DeliveryDate() {
        await axios.put(`/api/cart-items/${cartItem.productId}`, {
           deliveryOptionId: deliveryOption.id
         })
          await fetchCart();
        }
       

        return (
          <div key={deliveryOption.id} 
          className="delivery-option"
          onClick={DeliveryDate}
          >
            <input
              type="radio"
              onChange={() => {}}
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              className="delivery-option-input"
              name={`deliveryOption-${cartItem.id}`}
            />
            <div>
              <div className="delivery-option-date">{dayjs(deliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}</div>
              <div className="delivery-option-price">{deliveryOption.priceCents > 0 ? `${formatMoney(deliveryOption.priceCents)}-Shipping` : 'FREE Shipping'}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DeliveryOptions;
