export const RAZORPAY_CONFIG = {
  key: import.meta.env.VITE_RAZORPAY_KEY_ID,
  currency: 'INR',
  name: 'ShopHub',
  description: 'Complete your payment',
  image: '/logo.png',
  theme: {
    color: '#2563eb',
  },
  modal: {
    ondismiss: () => {
      console.log('Payment modal closed');
    },
  },
  options: {
    retry: {
      enabled: true,
      max_count: 3,
    },
    timeout: 300000, // 5 minutes
  },
};