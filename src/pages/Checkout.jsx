import React, { useState, useEffect } from 'react';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { getStripe } from '../services/paymentService';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import orderService from '../services/orderService';
import toast from 'react-hot-toast';
import useOrders from '../hooks/useOrders';


const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const { getTotalPrice, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingAddress, setShippingAddress] = useState({ street: '', city: '', state: '', zip: '', country: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setIsProcessing(true);

    try {
      const address = `${shippingAddress.street}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zip}, ${shippingAddress.country}`;
      const response = await orderService.createOrder({ shippingAddress: address });
      
      const { error } = await stripe.confirmPayment({ elements, confirmParams: { return_url: `${window.location.origin}/orders` }, redirect: 'if_required' });
      
      if (error) toast.error(error.message);
      else { toast.success('Order placed!'); clearCart(); navigate('/orders'); }
    } catch (error) { toast.error('Failed to process order'); }
    finally { setIsProcessing(false); }
  };

  return (<form onSubmit={handleSubmit} className="space-y-6">
    <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-xl font-semibold mb-4">Shipping Address</h3>
      <div className="space-y-4"><input placeholder="Street" className="input-field" onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})} required />
        <div className="grid grid-cols-2 gap-4"><input placeholder="City" className="input-field" onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})} required /><input placeholder="State" className="input-field" onChange={(e) => setShippingAddress({...shippingAddress, state: e.target.value})} required /></div>
        <div className="grid grid-cols-2 gap-4"><input placeholder="ZIP" className="input-field" onChange={(e) => setShippingAddress({...shippingAddress, zip: e.target.value})} required /><input placeholder="Country" className="input-field" onChange={(e) => setShippingAddress({...shippingAddress, country: e.target.value})} required /></div>
      </div>
    </div>
    <div className="bg-white p-6 rounded-lg shadow"><h3 className="text-xl font-semibold mb-4">Payment</h3><PaymentElement /></div>
    <button type="submit" disabled={!stripe || isProcessing} className="w-full btn-primary py-3">{isProcessing ? 'Processing...' : `Pay $${(getTotalPrice() + 10).toFixed(2)}`}</button>
  </form>);
};

const Checkout = () => { const stripePromise = getStripe(); return (<div className="container mx-auto px-4 py-8 max-w-4xl"><h1 className="text-3xl font-bold mb-8">Checkout</h1><Elements stripe={stripePromise}><CheckoutForm /></Elements></div>); };
export default Checkout;