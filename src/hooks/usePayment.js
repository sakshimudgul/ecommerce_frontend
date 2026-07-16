import { useState } from 'react';
import paymentApi from '../services/api/paymentApi';
import useToast from './useToast';

const usePayment = () => {
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const createStripePayment = async (orderId, amount) => {
    setLoading(true);
    try {
      const response = await paymentApi.createIntent({ orderId, amount });
      setLoading(false);
      return { 
        success: true, 
        clientSecret: response.data.clientSecret,
        paymentIntentId: response.data.paymentIntentId,
      };
    } catch (error) {
      setLoading(false);
      showError('Failed to initialize payment');
      return { success: false, error: error.message };
    }
  };

  const confirmStripePayment = async (paymentIntentId) => {
    setLoading(true);
    try {
      const response = await paymentApi.confirmPayment({ paymentIntentId });
      setLoading(false);
      showSuccess('Payment confirmed!');
      return { success: true, status: response.data.status };
    } catch (error) {
      setLoading(false);
      showError('Payment confirmation failed');
      return { success: false, error: error.message };
    }
  };

  const createRazorpayOrder = async (amount) => {
    setLoading(true);
    try {
      const response = await paymentApi.createRazorpayOrder({ amount });
      setLoading(false);
      return { success: true, order: response.data };
    } catch (error) {
      setLoading(false);
      showError('Failed to initialize payment');
      return { success: false, error: error.message };
    }
  };

  const verifyRazorpayPayment = async (data) => {
    try {
      const response = await paymentApi.verifyRazorpay(data);
      showSuccess('Payment verified successfully');
      return { success: true, data: response.data };
    } catch (error) {
      showError('Payment verification failed');
      return { success: false, error: error.message };
    }
  };

  const getPaymentStatus = async (paymentId) => {
    try {
      const response = await paymentApi.getStatus(paymentId);
      return { success: true, status: response.data.status };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  return {
    loading,
    createStripePayment,
    confirmStripePayment,
    createRazorpayOrder,
    verifyRazorpayPayment,
    getPaymentStatus,
  };
};

export default usePayment;