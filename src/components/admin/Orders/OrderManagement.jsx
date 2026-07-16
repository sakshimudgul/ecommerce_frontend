import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import OrderTable from './OrderTable';
import OrderFilters from './OrderFilters';
import adminApi from '../../../services/api/adminApi';
import useToast from '../../../hooks/useToast';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await adminApi.getOrders();
      setOrders(response.data.orders || []);
    } catch (error) {
      showError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await adminApi.updateOrderStatus(id, status);
      showSuccess('Order status updated');
      loadOrders();
    } catch (error) {
      showError('Failed to update status');
    }
  };

  const filteredOrders = orders.filter((order) => {
    let match = true;
    if (filters.search) {
      match = match && order.orderNumber?.toLowerCase().includes(filters.search.toLowerCase());
    }
    if (filters.status) {
      match = match && order.status === filters.status;
    }
    if (filters.dateFrom) {
      match = match && new Date(order.createdAt) >= new Date(filters.dateFrom);
    }
    if (filters.dateTo) {
      match = match && new Date(order.createdAt) <= new Date(filters.dateTo);
    }
    return match;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Orders</h2>
      </div>

      <OrderFilters
        filters={filters}
        onFilterChange={(e) => setFilters({ ...filters, [e.target.name]: e.target.value })}
        onClear={() => setFilters({})}
      />

      <OrderTable
        orders={filteredOrders}
        onStatusChange={handleStatusChange}
        loading={loading}
      />
    </div>
  );
};

export default OrderManagement;