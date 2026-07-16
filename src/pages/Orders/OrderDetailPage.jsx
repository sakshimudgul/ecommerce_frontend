import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../../components/layout';
import OrderDetails from '../../components/order/OrderDetails';
import OrderSummary from '../../components/order/OrderSummary';
import OrderTimeline from '../../components/order/OrderTimeline';
import useOrders from '../../hooks/useOrders';
import Loader from '../../components/common/Loader';

const OrderDetailPage = () => {
  const { id } = useParams();
  const { currentOrder, getOrderById, cancelOrder, loading } = useOrders();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getOrderById(id);
    }
  }, [id]);

  const handleCancel = async () => {
    if (confirm('Are you sure you want to cancel this order?')) {
      await cancelOrder(id);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <Loader />
        </div>
      </Layout>
    );
  }

  if (!currentOrder) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold text-red-600">Order Not Found</h2>
          <button
            onClick={() => navigate('/orders')}
            className="btn-primary mt-4"
          >
            Back to Orders
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <button
          onClick={() => navigate('/orders')}
          className="text-primary-600 hover:text-primary-700 mb-6 inline-block"
        >
          ← Back to Orders
        </button>
        
        <div className="space-y-6">
          <OrderDetails order={currentOrder} onCancel={handleCancel} />
          <OrderSummary order={currentOrder} />
          <OrderTimeline timeline={currentOrder.timeline} />
        </div>
      </div>
    </Layout>
  );
};

export default OrderDetailPage;