import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { FiPackage, FiUsers, FiShoppingBag, FiDollarSign } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalProducts: 0, totalOrders: 0, revenue: 0 });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    api.get('/admin/stats').then(res => { setStats(res.data.stats); setRecentOrders(res.data.recentOrders); });
  }, []);

  return (<div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1><div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"><div className="bg-white p-6 rounded-lg shadow"><FiUsers className="text-3xl text-blue-600 mb-2" /><p className="text-gray-600">Total Users</p><p className="text-2xl font-bold">{stats.totalUsers}</p></div><div className="bg-white p-6 rounded-lg shadow"><FiShoppingBag className="text-3xl text-green-600 mb-2" /><p className="text-gray-600">Products</p><p className="text-2xl font-bold">{stats.totalProducts}</p></div><div className="bg-white p-6 rounded-lg shadow"><FiPackage className="text-3xl text-purple-600 mb-2" /><p className="text-gray-600">Orders</p><p className="text-2xl font-bold">{stats.totalOrders}</p></div><div className="bg-white p-6 rounded-lg shadow"><FiDollarSign className="text-3xl text-yellow-600 mb-2" /><p className="text-gray-600">Revenue</p><p className="text-2xl font-bold">${stats.revenue}</p></div></div><div className="bg-white rounded-lg shadow p-6"><h2 className="text-xl font-semibold mb-4">Recent Orders</h2><div className="space-y-3">{recentOrders.map(order => (<div key={order.id} className="flex justify-between items-center border-b pb-3"><div><p className="font-semibold">Order #{order.orderNumber}</p><p className="text-sm text-gray-500">{order.User?.name}</p></div><div><span className={`px-2 py-1 rounded-full text-xs ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{order.status}</span><p className="text-sm mt-1">${order.totalAmount}</p></div></div>))}</div><Link to="/admin/orders" className="text-blue-600 hover:underline mt-4 inline-block">View All Orders →</Link></div></div>);
};

export default AdminDashboard;