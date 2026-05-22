import React from 'react';
import { motion } from 'framer-motion';
import { FiPackage, FiCheckCircle, FiTruck, FiHome, FiXCircle } from 'react-icons/fi';
import useOrders from '../hooks/useOrders';


const OrderStatus = ({ status }) => {
  const steps = [
    { key: 'pending', label: 'Order Placed', icon: FiPackage },
    { key: 'confirmed', label: 'Confirmed', icon: FiCheckCircle },
    { key: 'shipped', label: 'Shipped', icon: FiTruck },
    { key: 'delivered', label: 'Delivered', icon: FiHome },
  ];

  const currentStepIndex = steps.findIndex(step => step.key === status);
  const isCancelled = status === 'cancelled';

  if (isCancelled) {
    return (
      <div className="flex items-center justify-center p-6 bg-red-50 rounded-lg">
        <FiXCircle className="text-red-500 text-4xl mr-3" />
        <div>
          <p className="font-semibold text-red-800">Order Cancelled</p>
          <p className="text-red-600 text-sm">This order has been cancelled</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex justify-between relative">
        {steps.map((step, index) => {
          const isCompleted = index <= currentStepIndex;
          const Icon = step.icon;
          
          return (
            <div key={step.key} className="flex-1 text-center relative">
              {/* Connecting Line */}
              {index < steps.length - 1 && (
                <div className={`absolute top-5 left-1/2 w-full h-0.5 -translate-y-1/2 ${
                  index < currentStepIndex ? 'bg-primary-500' : 'bg-gray-300'
                }`} />
              )}
              
              {/* Step Circle */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full ${
                  isCompleted ? 'bg-primary-500 text-white' : 'bg-gray-300 text-gray-500'
                }`}
              >
                <Icon />
              </motion.div>
              
              {/* Step Label */}
              <div className="mt-2">
                <p className={`text-sm font-medium ${isCompleted ? 'text-primary-600' : 'text-gray-400'}`}>
                  {step.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatus;