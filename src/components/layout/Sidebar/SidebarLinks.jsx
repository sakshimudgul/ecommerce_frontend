import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiShoppingBag, FiPackage, FiHeart, FiSettings, FiLogOut } from 'react-icons/fi';
import useAuth from '../../../hooks/useAuth';

const SidebarLinks = ({ onClose }) => {
  const { isAuthenticated, user, logout } = useAuth();

  const links = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/products', label: 'Products', icon: FiShoppingBag },
    ...(isAuthenticated ? [
      { path: '/orders', label: 'My Orders', icon: FiPackage },
      { path: '/wishlist', label: 'Wishlist', icon: FiHeart },
      { path: '/profile', label: 'Profile', icon: FiSettings },
    ] : []),
    ...(user?.role === 'admin' ? [
      { path: '/admin', label: 'Admin Dashboard', icon: FiSettings },
    ] : []),
  ];

  return (
    <nav className="p-4 space-y-2">
      {links.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-600 transition-colors"
        >
          <link.icon className="w-5 h-5" />
          <span>{link.label}</span>
        </Link>
      ))}

      {isAuthenticated && (
        <button
          onClick={() => {
            logout();
            onClose();
          }}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
        >
          <FiLogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      )}

      {!isAuthenticated && (
        <Link
          to="/login"
          onClick={onClose}
          className="block px-4 py-3 mt-4 text-center bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Login / Register
        </Link>
      )}
    </nav>
  );
};

export default SidebarLinks;