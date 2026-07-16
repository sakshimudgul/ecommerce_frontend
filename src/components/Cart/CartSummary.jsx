import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import useCart from '../../hooks/useCart';
import CouponInput from './CouponInput';

const CartSummary = () => {
  const { items, subtotal, totalItems } = useCart();

  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.10;
  const total = subtotal + shipping + tax;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-lg shadow-lg sticky top-24"
    >
      <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        
        <div className="flex justify-between">
          <span className="text-gray-600">Shipping</span>
          <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>
        
        {shipping > 0 && subtotal < 100 && (
          <p className="text-xs text-green-600">
            Add ${(100 - subtotal).toFixed(2)} more for free shipping!
          </p>
        )}
        
        <div className="flex justify-between">
          <span className="text-gray-600">Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        
        <div className="border-t pt-3 mt-3">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary-600">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <CouponInput />

      <Link
        to="/checkout"
        className="btn-primary w-full text-center mt-6 block"
      >
        Proceed to Checkout ({totalItems} items)
      </Link>
      
      <Link
        to="/products"
        className="block text-center text-primary-600 hover:underline mt-4 text-sm"
      >
        Continue Shopping
      </Link>
    </motion.div>
  );
};

export default CartSummary;