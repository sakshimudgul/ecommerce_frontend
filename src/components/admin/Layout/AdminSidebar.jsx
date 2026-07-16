import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FiLayout,
  FiShoppingBag,
  FiPackage,
  FiUsers,
  FiTag,
  FiAward,
  FiGift,
  FiMenu,
  FiX,
} from 'react-icons/fi';

const AdminSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: FiLayout },
    { path: '/admin/products', label: 'Products', icon: FiShoppingBag },
    { path: '/admin/orders', label: 'Orders', icon: FiPackage },
    { path: '/admin/users', label: 'Users', icon: FiUsers },
    { path: '/admin/categories', label: 'Categories', icon: FiTag },
    { path: '/admin/brands', label: 'Brands', icon: FiAward },
    { path: '/admin/coupons', label: 'Coupons', icon: FiGift },
  ];

  return (
    <aside className={`fixed left-0 top-16 h-full bg-white border-r transition-all duration-300 z-30 ${
      isCollapsed ? 'w-20' : 'w-64'
    }`}>
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-4 bg-white border rounded-full p-1 shadow-md"
      >
        {isCollapsed ? <FiMenu className="w-4 h-4" /> : <FiX className="w-4 h-4" />}
      </button>

      <nav className="p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-primary-50 text-primary-600'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isCollapsed ? 'mx-auto' : ''}`} />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default AdminSidebar;