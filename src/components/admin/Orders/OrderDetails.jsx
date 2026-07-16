import React from 'react';
import { format } from 'date-fns';
import { FiPackage, FiTruck, FiCheckCircle, FiClock, FiUser, FiMail } from 'react-icons/fi';

const OrderDetails = ({ order, onStatusChange }) => {
  if (!order) return null;

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      confirmed: 'bg-purple-100 text-purple-800',
      shipped: 'bg-indigo-100 text-indigo-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const statusOptions = ['pending', 'processing', 'confirmed', 'shipped', 'delivered', 'cancelled'];

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-gray-50 border-b">
        <div className="flex flex-wrap justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold">Order #{order.orderNumber}</h3>
            <p className="text-sm text-gray-500">
              Placed on {format(new Date(order.createdAt), 'PPP')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={order.status}
              onChange={(e) => onStatusChange(order.id, e.target.value)}
              className={`px-3 py-1 rounded-full text-sm font-medium border-0 ${getStatusColor(order.status)}`}
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
            <span className="text-lg font-bold text-primary-600">${order.totalAmount}</span>
          </div>
        </div>
      </div>

      {/* Customer Info */}
      <div className="px-6 py-4 border-b">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-500">Customer</p>
            <div className="flex items-center gap-2 mt-1">
              <FiUser className="text-gray-400" />
              <p className="font-medium">{order.user?.name}</p>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <FiMail className="text-gray-400" />
              <p className="text-sm text-gray-600">{order.user?.email}</p>
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-500">Payment</p>
            <p className="font-medium capitalize">{order.paymentMethod}</p>
            <p className={`text-sm ${
              order.paymentStatus === 'paid' ? 'text-green-600' :
              order.paymentStatus === 'failed' ? 'text-red-600' : 'text-yellow-600'
            }`}>
              Status: {order.paymentStatus}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Shipping</p>
            <p className="text-sm text-gray-600">{order.shippingMethod || 'Standard'}</p>
            {order.trackingNumber && (
              <p className="text-sm text-gray-600">Tracking: {order.trackingNumber}</p>
            )}
          </div>
        </div>
      </div>

      {/* Shipping Address */}
      <div className="px-6 py-4 border-b">
        <p className="text-sm text-gray-500">Shipping Address</p>
        <p className="text-sm text-gray-700 whitespace-pre-line mt-1">{order.shippingAddress}</p>
      </div>

      {/* Items */}
      <div className="px-6 py-4">
        <h4 className="font-semibold mb-3">Order Items</h4>
        <div className="space-y-3">
          {order.items?.map((item) => (
            <div key={item.id} className="flex items-center gap-4 py-2 border-b last:border-0">
              <img
                src={item.productImage || 'https://via.placeholder.com/50'}
                alt={item.productName}
                className="w-12 h-12 object-cover rounded"
              />
              <div className="flex-1">
                <p className="font-medium">{item.productName}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">${item.price}</p>
                <p className="text-sm text-gray-500">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="px-6 py-4 bg-gray-50 border-t">
        <div className="flex justify-end">
          <div className="w-64 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span>${order.subtotal}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>Discount</span>
                <span>-${order.discount}</span>
              </div>
            )}
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span>${order.shippingCost}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Tax</span>
              <span>${order.tax}</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2">
              <span>Total</span>
              <span className="text-primary-600">${order.totalAmount}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;