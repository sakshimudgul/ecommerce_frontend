import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useOrders from '../../hooks/useOrders';
import OrderList from '../../components/order/OrderList';
import Loader from '../../components/common/Loader';

const OrdersPage = () => {
  const { orders, fetchOrders, loading } = useOrders();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export default OrdersPage;