import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiCreditCard, FiPackage } from 'react-icons/fi';

const OrderReview = ({
  shippingAddress,
  billingAddress,
  paymentMethod,
  items,
  subtotal,
  onBack,
  onPlaceOrder,
  isProcessing,
}) => {
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.10;
  const total = subtotal + shipping + tax;

  const paymentLabels = {
    stripe: 'Credit Card (Stripe)',
    razorpay: 'Razorpay',
    cod: 'Cash on Delivery',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-lg shadow p-6"
    >
      <h3 className="text-xl font-semibold mb-4">Review Order</h3>
      
      <div className="space-y-6">
        {/* Shipping Address */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FiMapPin className="text-gray-400" />
            <span className="font-medium">Shipping Address</span>
          </div>
          <p className="text-sm text-gray-600">
            {shippingAddress.name}<br />
            {shippingAddress.address}<br />
            {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
            {shippingAddress.country}
          </p>
        </div>
        
        {/* Billing Address */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FiMapPin className="text-gray-400" />
            <span className="font-medium">Billing Address</span>
          </div>
          <p className="text-sm text-gray-600">
            {billingAddress.name || shippingAddress.name}<br />
            {billingAddress.address || shippingAddress.address}<br />
            {billingAddress.city || shippingAddress.city}, {billingAddress.state || shippingAddress.state} {billingAddress.zipCode || shippingAddress.zipCode}<br />
            {billingAddress.country || shippingAddress.country}
          </p>
        </div>
        
        {/* Payment Method */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FiCreditCard className="text-gray-400" />
            <span className="font-medium">Payment Method</span>
          </div>
          <p className="text-sm text-gray-600">{paymentLabels[paymentMethod]}</p>
        </div>
        
        {/* Order Items */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <FiPackage className="text-gray-400" />
            <span className="font-medium">Order Items ({items.length})</span>
          </div>
          <div className="space-y-2">
            {items.map((item) => {
              const price = item.product?.discount > 0
                ? item.product.price * (1 - item.product.discount / 100)
                : item.product?.price || 0;
              return (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span>{item.product?.name} × {item.quantity}</span>
                  <span>${(price * item.quantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Order Summary */}
        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Shipping</span>
            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax (10%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-lg border-t pt-2">
            <span>Total</span>
            <span className="text-primary-600">${total.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="flex justify-between pt-4">
          <button type="button" onClick={onBack} className="btn-secondary">
            Back
          </button>
          <button
            onClick={onPlaceOrder}
            disabled={isProcessing}
            className="btn-primary py-3 px-8"
          >
            {isProcessing ? 'Placing Order...' : `Place Order • $${total.toFixed(2)}`}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderReview;