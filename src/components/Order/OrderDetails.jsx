import React from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { FiPackage, FiTruck, FiCheckCircle, FiClock } from 'react-icons/fi';
import OrderStatus from './OrderStatus';
import OrderTracking from './OrderTracking';
import OrderSummary from './OrderSummary';

const OrderDetails = ({ order, loading, onCancel }) => {
  if (loading) {
    return <div className="text-center py-8">Loading order details...</div>;
  }

  if (!order) {
    return <div className="text-center py-8">Order not found</div>;
  }

  return (
    <div className="space-y-6">
      {/* Order Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <h2 className="text-2xl font-bold">Order #{order.orderNumber}</h2>
            <p className="text-gray-500">
              Placed on {format(new Date(order.createdAt), 'PPP')}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="text-2xl font-bold text-primary-600">${order.totalAmount}</p>
          </div>
        </div>
      </div>

      {/* Order Status */}
      <div className="bg-white rounded-lg shadow p-6">
        <OrderStatus status={order.status} />
      </div>

      {/* Order Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <FiTruck /> Shipping Address
          </h4>
          <p className="text-gray-600 whitespace-pre-line">
            {order.shippingAddress}
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <FiClock /> Order Timeline
          </h4>
          <div className="space-y-2 text-sm">
            <p className="text-gray-600">Ordered: {format(new Date(order.createdAt), 'PPP')}</p>
            {order.deliveredAt && (
              <p className="text-gray-600">Delivered: {format(new Date(order.deliveredAt), 'PPP')}</p>
            )}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="font-semibold mb-3 flex items-center gap-2">
            <FiCheckCircle /> Payment
          </h4>
          <p className="text-gray-600 capitalize">Status: {order.paymentStatus}</p>
          <p className="text-gray-600">Method: {order.paymentMethod}</p>
        </div>
      </div>

      {/* Tracking */}
      {order.trackingNumber && (
        <div className="bg-white rounded-lg shadow p-6">
          <OrderTracking trackingNumber={order.trackingNumber} status={order.status} />
        </div>
      )}

      {/* Order Items */}
      <div className="bg-white rounded-lg shadow p-6">
        <h4 className="font-semibold mb-4">Order Items</h4>
        <div className="space-y-4">
          {order.items?.map((item) => (
            <div key={item.id} className="flex gap-4 p-3 bg-gray-50 rounded-lg">
              <img
                src={item.productImage || 'https://via.placeholder.com/80'}
                alt={item.productName}
                className="w-20 h-20 object-cover rounded"
              />
              <div className="flex-1">
                <Link to={`/products/${item.productId}`} className="font-medium hover:text-primary-600">
                  {item.productName}
                </Link>
                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                <p className="text-sm text-gray-500">Price: ${item.price} each</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary-600">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <OrderSummary order={order} />

      {/* Cancel Button */}
      {['pending', 'processing'].includes(order.status) && (
        <div className="flex justify-end">
          <button onClick={onCancel} className="btn-danger">
            Cancel Order
          </button>
        </div>
      )}
    </div>
  );
};

export default OrderDetails;