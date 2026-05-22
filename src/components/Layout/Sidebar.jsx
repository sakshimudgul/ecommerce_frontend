import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiShoppingBag, FiUsers, FiSettings } from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose}></div>}
      <div className={`fixed left-0 top-0 h-full w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6"><h2 className="text-2xl font-bold text-blue-600">Menu</h2></div>
        <nav className="mt-6">
          <Link to="/" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600"><FiHome className="mr-3" /> Home</Link>
          <Link to="/products" className="flex items-center px-6 py-3 text-gray-700 hover:bg-blue-50 hover:text-blue-600"><FiShoppingBag className="mr-3" /> Products</Link>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;