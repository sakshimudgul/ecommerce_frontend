import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ORDER_STATUS_COLORS, ORDER_STATUS_LABELS } from '../../constants/orderStatus';

const OrderCard = ({ order }) => {
  const statusColor = ORDER_STATUS_COLORS?.[order.status] || 'bg-gray-100 text-gray-800';
  const statusLabel = ORDER_STATUS_LABELS?.[order.status] || order.status;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
    >
      <div className="p-6">
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div>
            <Link to={`/orders/${order.id}`}>
              <h3 className="font-semibold text-lg hover:text-primary-600 transition-colors">
                Order #{order.orderNumber}
              </h3>
            </Link>
            <p className="text-sm text-gray-500">
              {format(new Date(order.createdAt), 'PPP')}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}>
            {statusLabel}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <p className="text-sm text-gray-500">Total Amount</p>
            <p className="font-bold text-primary-600">${order.totalAmount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Items</p>
            <p className="font-medium">{order.items?.length || 0} items</p>
          </div>
        </div>

        {order.items && order.items.length > 0 && (
          <div className="mt-4 pt-4 border-t flex items-center justify-between">
            <div className="flex items-center gap-3">
              {order.items.slice(0, 3).map((item, i) => (
                <img
                  key={i}
                  src={item.productImage || 'https://via.placeholder.com/40'}
                  alt={item.productName}
                  className="w-10 h-10 object-cover rounded"
                />
              ))}
              {order.items.length > 3 && (
                <span className="text-sm text-gray-500">
                  +{order.items.length - 3} more
                </span>
              )}
            </div>
            <Link
              to={`/orders/${order.id}`}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View Details →
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default OrderCard;