import React, { useState, useEffect } from 'react';
import orderService from '../../services/orderService';
import toast from 'react-hot-toast';

const ManageOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => { loadOrders(); }, []);

  const loadOrders = async () => { const res = await orderService.getAllOrders(); setOrders(res.orders); };
  const updateStatus = async (id, status) => { await orderService.updateOrderStatus(id, status); toast.success('Status updated'); loadOrders(); };

  return (<div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold mb-8">Manage Orders</h1><div className="bg-white rounded-lg shadow overflow-hidden"><table className="w-full"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left">Order #</th><th className="px-6 py-3 text-left">Customer</th><th className="px-6 py-3 text-left">Total</th><th className="px-6 py-3 text-left">Status</th><th className="px-6 py-3 text-left">Actions</th></tr></thead><tbody>{orders.map(order => (<tr key={order.id} className="border-t"><td className="px-6 py-4">{order.orderNumber}</td><td className="px-6 py-4">{order.User?.name}</td><td className="px-6 py-4">${order.totalAmount}</td><td className="px-6 py-4"><span className={`px-2 py-1 rounded-full text-xs ${order.status === 'delivered' ? 'bg-green-100 text-green-800' : order.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{order.status}</span></td><td className="px-6 py-4"><select onChange={(e) => updateStatus(order.id, e.target.value)} value={order.status} className="input-field w-32"><option value="pending">Pending</option><option value="processing">Processing</option><option value="confirmed">Confirmed</option><option value="shipped">Shipped</option><option value="delivered">Delivered</option><option value="cancelled">Cancelled</option></select></td></tr>))}</tbody></table></div></div>);
};

export default ManageOrders;