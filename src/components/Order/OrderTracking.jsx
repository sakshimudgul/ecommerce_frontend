import React, { useState } from 'react';
import { FiTruck, FiPackage, FiCheckCircle, FiClock } from 'react-icons/fi';

const OrderTracking = ({ trackingNumber, status }) => {
  const [isTracking, setIsTracking] = useState(false);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <FiCheckCircle className="text-green-500" />;
      case 'shipped':
        return <FiTruck className="text-blue-500" />;
      case 'pending':
        return <FiClock className="text-yellow-500" />;
      default:
        return <FiPackage className="text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-lg">
      <h4 className="font-semibold mb-4">Tracking Information</h4>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Tracking Number</span>
          <span className="font-medium">{trackingNumber || 'N/A'}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600">Status</span>
          <div className="flex items-center gap-2">
            {getStatusIcon(status)}
            <span className="font-medium capitalize">{status}</span>
          </div>
        </div>
        {trackingNumber && (
          <button
            onClick={() => setIsTracking(!isTracking)}
            className="btn-primary w-full mt-2"
          >
            {isTracking ? 'Hide Tracking' : 'Track Package'}
          </button>
        )}
        {isTracking && trackingNumber && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600">
              Tracking information for {trackingNumber}
            </p>
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <FiCheckCircle className="text-green-500" />
                <span>Order processed</span>
                <span className="text-gray-400 text-xs">2 days ago</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <FiTruck className="text-blue-500" />
                <span>In transit</span>
                <span className="text-gray-400 text-xs">1 day ago</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTracking;