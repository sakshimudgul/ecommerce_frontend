import React from 'react';
import { format } from 'date-fns';
import { FiMail, FiCalendar, FiUser, FiShoppingBag, FiX } from 'react-icons/fi';

const UserDetails = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold">User Details</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <FiX className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-3xl font-bold text-primary-600">
              {user.name?.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <h4 className="text-xl font-semibold">{user.name}</h4>
            <p className="text-gray-500">{user.role === 'admin' ? 'Administrator' : 'Customer'}</p>
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}>
              {user.isActive ? 'Active' : 'Blocked'}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-gray-600">
            <FiMail className="w-5 h-5" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <FiCalendar className="w-5 h-5" />
            <span>Joined: {format(new Date(user.createdAt), 'PPP')}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <FiShoppingBag className="w-5 h-5" />
            <span>Orders: {user.orderCount || 0}</span>
          </div>
        </div>

        {user.lastLogin && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">
              Last login: {format(new Date(user.lastLogin), 'PPP p')}
            </p>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;