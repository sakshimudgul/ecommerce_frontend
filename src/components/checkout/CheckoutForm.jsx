import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import ShippingAddress from './ShippingAddress';
import BillingAddress from './BillingAddress';
import PaymentMethod from './PaymentMethod';
import OrderReview from './OrderReview';
import CheckoutSummary from './CheckoutSummary';
import useCart from '../../hooks/useCart';
import useOrders from '../../hooks/useOrders';
import useToast from '../../hooks/useToast';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

const CheckoutFormContent = () => {
  const [step, setStep] = useState(1);
  const [shippingAddress, setShippingAddress] = useState({});
  const [billingAddress, setBillingAddress] = useState({});
  const [paymentMethod, setPaymentMethod] = useState('stripe');
  const [isProcessing, setIsProcessing] = useState(false);
  const { items, subtotal, clearCart } = useCart();
  const { createOrder } = useOrders();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();
  const stripe = useStripe();
  const elements = useElements();

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      const orderData = {
        shippingAddress,
        billingAddress: billingAddress || shippingAddress,
        paymentMethod,
      };
      
      const result = await createOrder(orderData);
      if (result.success) {
        showSuccess('Order placed successfully!');
        clearCart();
        navigate(`/orders/${result.order.id}`);
      } else {
        showError(result.error || 'Failed to place order');
      }
    } catch (error) {
      showError('Failed to place order');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        {step === 1 && (
          <ShippingAddress
            value={shippingAddress}
            onChange={setShippingAddress}
            onNext={handleNext}
          />
        )}
        
        {step === 2 && (
          <BillingAddress
            value={billingAddress}
            onChange={setBillingAddress}
            shippingAddress={shippingAddress}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}
        
        {step === 3 && (
          <PaymentMethod
            value={paymentMethod}
            onChange={setPaymentMethod}
            onBack={handleBack}
            onNext={handleNext}
          />
        )}
        
        {step === 4 && (
          <OrderReview
            shippingAddress={shippingAddress}
            billingAddress={billingAddress}
            paymentMethod={paymentMethod}
            items={items}
            subtotal={subtotal}
            onBack={handleBack}
            onPlaceOrder={handlePlaceOrder}
            isProcessing={isProcessing}
          />
        )}
      </div>
      
      <div className="lg:col-span-1">
        <CheckoutSummary />
      </div>
    </div>
  );
};

const CheckoutForm = () => {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutFormContent />
    </Elements>
  );
};

export default CheckoutForm;