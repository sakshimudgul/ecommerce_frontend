import React from 'react';
import { motion } from 'framer-motion';
import useCart from '../../hooks/useCart';

const CheckoutSummary = () => {
  const { items, subtotal } = useCart();
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.10;
  const total = subtotal + shipping + tax;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="sticky top-24"
    >
      <div className="bg-white rounded-lg shadow p-6">
        <h4 className="font-semibold text-lg mb-4">Order Summary</h4>
        
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="border-t pt-3">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary-600">${total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-500">
            {shipping === 0 ? '✓ Free Shipping' : `Shipping: $${shipping.toFixed(2)}`}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            ✓ 30-day money-back guarantee
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default CheckoutSummary;