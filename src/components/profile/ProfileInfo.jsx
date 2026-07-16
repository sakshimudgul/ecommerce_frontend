import React from 'react';
import { FiUser, FiMail, FiCalendar, FiShoppingBag } from 'react-icons/fi';
import { format } from 'date-fns';

const ProfileInfo = ({ user, orderCount }) => {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-primary-100 flex items-center justify-center">
          <span className="text-3xl font-bold text-primary-600">
            {user?.name?.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">{user?.name}</h3>
          <p className="text-gray-500">{user?.role === 'admin' ? 'Administrator' : 'Customer'}</p>
          <span className="inline-block px-2 py-0.5 bg-green-100 text-green-800 rounded-full text-xs font-medium mt-1">
            {user?.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 text-gray-600">
          <FiMail className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p>{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <FiCalendar className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">Member Since</p>
            <p>{user?.createdAt ? format(new Date(user.createdAt), 'MMMM d, yyyy') : 'N/A'}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <FiShoppingBag className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">Total Orders</p>
            <p>{orderCount || 0}</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-gray-600">
          <FiUser className="w-5 h-5 text-gray-400" />
          <div>
            <p className="text-sm text-gray-500">Account Type</p>
            <p className="capitalize">{user?.role || 'User'}</p>
          </div>
        </div>
      </div>

      {user?.lastLogin && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500">
            Last login: {format(new Date(user.lastLogin), 'PPP p')}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileInfo;