import React from 'react';
import { format } from 'date-fns';
import { FiCheckCircle, FiClock, FiTruck, FiPackage } from 'react-icons/fi';

const OrderTimeline = ({ timeline }) => {
  const getIcon = (status) => {
    switch (status) {
      case 'Order Placed':
        return <FiPackage className="text-blue-500" />;
      case 'Confirmed':
        return <FiCheckCircle className="text-green-500" />;
      case 'Shipped':
        return <FiTruck className="text-purple-500" />;
      case 'Delivered':
        return <FiCheckCircle className="text-green-500" />;
      default:
        return <FiClock className="text-gray-500" />;
    }
  };

  if (!timeline || timeline.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      <h4 className="font-semibold">Order Timeline</h4>
      <div className="relative">
        {timeline.map((event, index) => (
          <div key={index} className="flex gap-4 mb-4 last:mb-0">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                {getIcon(event.status)}
              </div>
              {index < timeline.length - 1 && (
                <div className="w-0.5 h-8 bg-gray-200"></div>
              )}
            </div>
            <div className="flex-1 pt-1">
              <p className="font-medium">{event.status}</p>
              <p className="text-sm text-gray-500">
                {format(new Date(event.date), 'PPP p')}
              </p>
              {event.note && (
                <p className="text-sm text-gray-600 mt-1">{event.note}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderTimeline;