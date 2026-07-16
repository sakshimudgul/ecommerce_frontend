import React from 'react';

const OrderSummary = ({ order }) => {
  if (!order) return null;

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="font-semibold mb-4">Order Summary</h4>
      
      <div className="space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Subtotal</span>
          <span>${order.subtotal}</span>
        </div>
        
        {order.discount > 0 && (
          <div className="flex justify-between text-sm text-green-600">
            <span>Discount</span>
            <span>-${order.discount}</span>
          </div>
        )}
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Shipping</span>
          <span>${order.shippingCost}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Tax</span>
          <span>${order.tax}</span>
        </div>
        
        <div className="border-t pt-3 mt-3">
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary-600">${order.totalAmount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;