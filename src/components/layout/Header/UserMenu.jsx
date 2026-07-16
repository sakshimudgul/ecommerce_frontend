import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiSettings, FiPackage, FiLogOut, FiChevronDown } from 'react-icons/fi';
import useAuth from '../../../hooks/useAuth';
import useClickOutside from '../../../hooks/useClickOutside';

const UserMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const menuRef = useClickOutside(() => setIsOpen(false));

  if (!isAuthenticated) {
    return (
      <Link to="/login" className="btn-primary text-sm">
        Login
      </Link>
    );
  }

  return (
    <div ref={menuRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-semibold">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <span className="hidden lg:inline text-sm font-medium">{user?.name?.split(' ')[0]}</span>
        <FiChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border py-1">
          <div className="px-4 py-3 border-b">
            <p className="font-semibold">{user?.name}</p>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
          
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
          >
            <FiUser className="w-4 h-4" />
            <span>Profile</span>
          </Link>
          
          <Link
            to="/orders"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
          >
            <FiPackage className="w-4 h-4" />
            <span>My Orders</span>
          </Link>
          
          <Link
            to="/settings"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 transition-colors"
          >
            <FiSettings className="w-4 h-4" />
            <span>Settings</span>
          </Link>
          
          <hr className="my-1" />
          
          <button
            onClick={() => {
              logout();
              setIsOpen(false);
            }}
            className="flex items-center gap-3 w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
          >
            <FiLogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;