import React from 'react';
import { useNavigate } from 'react-router-dom';
import CheckoutForm from '../../components/checkout/CheckoutForm';
import useCart from '../../hooks/useCart';
import useAuth from '../../hooks/useAuth';

const CheckoutPage = () => {
  const { items } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <CheckoutForm />
    </div>
  );
};

export default CheckoutPage;