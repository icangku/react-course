import { CheckoutHeader } from './CheckoutHeader';
import axios from 'axios';
import {useState, useEffect} from 'react'
import './CheckoutPage.css'
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({cart}) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchDeliveryOptions = async() => {
      const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
      setDeliveryOptions(response.data)
    }

    const fetchPaymentSummary = async() => {
      const response = await axios.get('/api/payment-summary')
      setPaymentSummary(response.data)
    }

    fetchDeliveryOptions()
    fetchPaymentSummary()
  }, []);

  return (
    <>
      <link rel="icon" type="image/png" href="public/cart-favicon.png" />
      <title>Checkout</title>

      <CheckoutHeader cart={cart}/>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />

          <PaymentSummary paymentSummary={paymentSummary}/>
        </div>
      </div>
    </>
  );
}
