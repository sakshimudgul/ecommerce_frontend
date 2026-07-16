import React from 'react';
import Layout from '../../components/layout';
import CheckoutPage from './CheckoutPage';
import { Elements } from '@stripe/react-stripe-js';
import { stripePromise } from '../../config/stripe';

const Checkout = () => {
  return (
    <Layout>
      <Elements stripe={stripePromise}>
        <CheckoutPage />
      </Elements>
    </Layout>
  );
};

export default Checkout;