import dayjs from 'dayjs'
import { formatMoney } from "../utils/formatMoney";

function DeliveryOptions({deliveryOptions, cartItem}) {

  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>
      {deliveryOptions.map((deliveryOption) => {
        
    
        return (
          <div key={deliveryOption.id} 
          className="delivery-option">
            <input
              type="radio"
              className="delivery-option-input"
              name={`deliveryOption-${cartItem.id}`}
            defaultChecked={deliveryOption.id === cartItem.deliveryOptionId}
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
