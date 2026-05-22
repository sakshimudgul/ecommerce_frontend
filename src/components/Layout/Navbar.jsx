import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX } from 'react-icons/fi';
import useAuthStore from '../../store/authStore';
import useCartStore from '../../store/cartStore';
import useAuth from '../../hooks/useAuth';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isAuthenticated, user, logout } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white/90 backdrop-blur-md'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600">ShopHub</Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/products" className="text-gray-700 hover:text-blue-600">Products</Link>
            {isAuthenticated && <Link to="/orders" className="text-gray-700 hover:text-blue-600">My Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin" className="text-gray-700 hover:text-blue-600">Admin</Link>}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/cart" className="relative">
              <FiShoppingCart className="text-2xl" />
              {getTotalItems() > 0 && <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{getTotalItems()}</span>}
            </Link>
            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-gray-100">
                  <FiUser /> <span>{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible">
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-red-600">Logout</button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-primary">Login</Link>
            )}
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
            {isMenuOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <Link to="/products" className="block py-2" onClick={() => setIsMenuOpen(false)}>Products</Link>
            {isAuthenticated && <Link to="/orders" className="block py-2" onClick={() => setIsMenuOpen(false)}>My Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin" className="block py-2" onClick={() => setIsMenuOpen(false)}>Admin</Link>}
            <Link to="/cart" className="block py-2">Cart ({getTotalItems()})</Link>
            {isAuthenticated ? <button onClick={handleLogout} className="block w-full text-left py-2 text-red-600">Logout</button> : <Link to="/login" className="block py-2 text-blue-600">Login</Link>}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;