import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiTruck, FiCheckCircle, FiClock } from 'react-icons/fi';
import { format } from 'date-fns';

const OrderCard = ({ order }) => {
  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered': return <FiCheckCircle className="text-green-500" />;
      case 'shipped': return <FiTruck className="text-blue-500" />;
      case 'pending': return <FiClock className="text-yellow-500" />;
      default: return <FiPackage className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'confirmed': return 'bg-purple-100 text-purple-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-yellow-100 text-yellow-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
    >
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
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
          <div className="flex items-center gap-2">
            {getStatusIcon(order.status)}
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </span>
          </div>
        </div>
        
        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">
                {order.items?.length} item{order.items?.length !== 1 ? 's' : ''}
              </p>
              <p className="font-bold text-primary-600">${order.totalAmount}</p>
            </div>
            <Link
              to={`/orders/${order.id}`}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View Details →
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderCard;