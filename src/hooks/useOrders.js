import { useEffect, useCallback } from 'react';
import useOrderStore from '../store/orderStore';
import orderService from '../services/orderService';
import toast from 'react-hot-toast';

const useOrders = () => {
  const { 
    orders, 
    currentOrder, 
    loading, 
    fetchOrders, 
    getOrderById 
  } = useOrderStore();

  // Auto fetch orders on mount
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Create new order
  const createOrder = useCallback(async (orderData) => {
    try {
      const response = await orderService.createOrder(orderData);
      toast.success('Order placed successfully!');
      await fetchOrders(); // Refresh orders list
      return response.order;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create order');
      throw error;
    }
  }, [fetchOrders]);

  // Cancel order
  const cancelOrder = useCallback(async (orderId) => {
    try {
      await orderService.cancelOrder(orderId);
      toast.success('Order cancelled');
      await fetchOrders();
      if (currentOrder?.id === orderId) {
        await getOrderById(orderId);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel order');
    }
  }, [fetchOrders, getOrderById, currentOrder]);

  // Track order
  const trackOrder = useCallback(async (trackingNumber) => {
    try {
      const response = await orderService.trackOrder(trackingNumber);
      return response.order;
    } catch (error) {
      toast.error('Order not found');
      return null;
    }
  }, []);

  // Get order statistics
  const getOrderStats = useCallback(() => {
    const totalOrders = orders.length;
    const deliveredOrders = orders.filter(o => o.status === 'delivered').length;
    const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'processing').length;
    const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;
    const totalSpent = orders.reduce((sum, o) => sum + parseFloat(o.totalAmount), 0);
    
    return {
      totalOrders,
      deliveredOrders,
      pendingOrders,
      cancelledOrders,
      totalSpent: totalSpent.toFixed(2),
    };
  }, [orders]);

  return {
    orders,
    currentOrder,
    loading,
    fetchOrders,
    getOrderById,
    createOrder,
    cancelOrder,
    trackOrder,
    orderStats: getOrderStats(),
  };
};

export default useOrders;