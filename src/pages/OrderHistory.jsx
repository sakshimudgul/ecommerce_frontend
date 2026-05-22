import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiTruck, FiCalendar, FiMapPin, FiCreditCard } from 'react-icons/fi';
import OrderStatus from '../components/Order/OrderStatus';
import useOrderStore from '../store/orderStore';
import { format } from 'date-fns';
import useOrders from '../hooks/useOrders';


const OrderHistory = () => {
  const { id } = useParams();
  const { currentOrder, getOrderById, loading } = useOrderStore();

  useEffect(() => {
    if (id) {
      getOrderById(id);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-64 mb-8"></div>
          <div className="bg-gray-200 rounded-lg h-96"></div>
        </div>
      </div>
    );
  }

  if (!currentOrder) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-600">Order not found</p>
        <Link to="/orders" className="btn-primary inline-block mt-4">Back to Orders</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/orders" className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-6">
        <FiArrowLeft className="mr-2" /> Back to Orders
      </Link>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg overflow-hidden"
      >
        {/* Order Header */}
        <div className="bg-gray-50 p-6 border-b">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold">Order #{currentOrder.orderNumber}</h1>
              <p className="text-gray-600 mt-1">
                Placed on {format(new Date(currentOrder.createdAt), 'PPP')}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total Amount</p>
              <p className="text-2xl font-bold text-primary-600">${currentOrder.totalAmount}</p>
            </div>
          </div>
        </div>
        
        {/* Order Status */}
        <div className="p-6 border-b">
          <OrderStatus status={currentOrder.status} />
        </div>
        
        {/* Order Details */}
        <div className="p-6 grid md:grid-cols-3 gap-8 border-b">
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <FiTruck /> Shipping Address
            </h3>
            <p className="text-gray-600 whitespace-pre-line">{currentOrder.shippingAddress}</p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <FiCalendar /> Order Timeline
            </h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">Ordered: {format(new Date(currentOrder.createdAt), 'PPP')}</p>
              {currentOrder.deliveredAt && (
                <p className="text-gray-600">Delivered: {format(new Date(currentOrder.deliveredAt), 'PPP')}</p>
              )}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <FiCreditCard /> Payment
            </h3>
            <p className="text-gray-600 capitalize">Status: {currentOrder.paymentStatus}</p>
            <p className="text-gray-600">Method: Credit Card</p>
          </div>
        </div>
        
        {/* Order Items */}
        <div className="p-6">
          <h3 className="font-semibold mb-4">Order Items</h3>
          <div className="space-y-4">
            {currentOrder.items?.map((item) => (
              <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                <img
                  src={item.productImage || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100'}
                  alt={item.productName}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <Link to={`/products/${item.productId}`} className="font-semibold hover:text-primary-600">
                    {item.productName}
                  </Link>
                  <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
                  <p className="text-gray-600 text-sm">Price: ${item.price} each</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary-600">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderHistory;