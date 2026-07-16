export const PAYMENT_METHODS = [
  { id: 'stripe', name: 'Credit Card (Stripe)', icon: 'credit-card' },
  { id: 'razorpay', name: 'Razorpay', icon: 'bank' },
  { id: 'cod', name: 'Cash on Delivery', icon: 'cash' },
];

export const PAYMENT_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  FAILED: 'failed',
  REFUNDED: 'refunded',
};