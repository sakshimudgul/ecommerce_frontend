import { useEffect } from 'react';
import useOrderStore from '../store/slices/orderSlice';

const useOrders = () => {
  const {
    orders,
    currentOrder,
    loading,
    total,
    fetchOrders,
    getOrderById,
    createOrder,
    cancelOrder,
  } = useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  return {
    orders,
    currentOrder,
    loading,
    total,
    fetchOrders,
    getOrderById,
    createOrder,
    cancelOrder,
  };
};

export default useOrders;