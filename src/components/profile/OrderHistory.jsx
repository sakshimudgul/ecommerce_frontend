import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { FiPackage, FiChevronRight } from 'react-icons/fi';
import orderApi from '../../services/api/orderApi';
import useToast from '../../hooks/useToast';

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showError } = useToast();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await orderApi.getAll();
      setOrders(response.data.orders || []);
    } catch (error) {
      showError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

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

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg h-32"></div>
          </div>
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-8">
        <FiPackage className="text-4xl text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">No orders yet</p>
        <Link to="/products" className="btn-primary mt-4 inline-block">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Link
          key={order.id}
          to={`/orders/${order.id}`}
          className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-primary-600">#{order.orderNumber}</p>
              <p className="text-sm text-gray-500">
                {format(new Date(order.createdAt), 'PPP')}
              </p>
            </div>
            <div className="text-right">
              <p className="font-bold">${order.totalAmount}</p>
              <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{order.items?.length || 0} items</span>
              <FiChevronRight className="text-gray-400" />
            </div>
          </div>
          
          {order.items && order.items.length > 0 && (
            <div className="mt-3 pt-3 border-t flex gap-2">
              {order.items.slice(0, 3).map((item, i) => (
                <img
                  key={i}
                  src={item.productImage || 'https://via.placeholder.com/40'}
                  alt={item.productName}
                  className="w-10 h-10 object-cover rounded"
                />
              ))}
              {order.items.length > 3 && (
                <span className="text-xs text-gray-500 flex items-center">
                  +{order.items.length - 3} more
                </span>
              )}
            </div>
          )}
        </Link>
      ))}
    </div>
  );
};

export default OrderHistory;