import React from 'react';
import { motion } from 'framer-motion';
import { FiCreditCard, FiBank, FiDollarSign } from 'react-icons/fi';

const PaymentMethod = ({ value, onChange, onBack, onNext }) => {
  const methods = [
    { id: 'stripe', label: 'Credit Card', icon: FiCreditCard, description: 'Pay with credit/debit card' },
    { id: 'razorpay', label: 'Razorpay', icon: FiBank, description: 'Pay with UPI, Netbanking, etc.' },
    { id: 'cod', label: 'Cash on Delivery', icon: FiDollarSign, description: 'Pay when you receive the order' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value) {
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-white rounded-lg shadow p-6"
    >
      <h3 className="text-xl font-semibold mb-4">Payment Method</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-3">
          {methods.map((method) => (
            <label
              key={method.id}
              className={`flex items-center gap-4 p-4 border rounded-lg cursor-pointer transition-all ${
                value === method.id
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-primary-300'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={value === method.id}
                onChange={(e) => onChange(e.target.value)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <method.icon className="w-6 h-6 text-gray-600" />
              <div className="flex-1">
                <p className="font-medium">{method.label}</p>
                <p className="text-sm text-gray-500">{method.description}</p>
              </div>
            </label>
          ))}
        </div>
        
        <div className="flex justify-between pt-4">
          <button type="button" onClick={onBack} className="btn-secondary">
            Back
          </button>
          <button type="submit" className="btn-primary">
            Continue to Review
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default PaymentMethod;