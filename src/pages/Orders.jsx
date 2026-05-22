import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useOrderStore from "../store/orderStore";
import useOrders from "../hooks/useOrders";

const Orders = () => {
  const { orders, fetchOrders } = useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  if (orders.length === 0)
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <p>No orders yet</p>
        <Link to="/products" className="btn-primary mt-4 inline-block">
          Start Shopping
        </Link>
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-gray-500">
                  Order #{order.orderNumber}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm ${order.status === "delivered" ? "bg-green-100 text-green-800" : order.status === "cancelled" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"}`}
              >
                {order.status}
              </span>
            </div>
            <div className="border-t pt-4">
              <p className="font-semibold">Total: ${order.totalAmount}</p>
              <Link
                to={`/orders/${order.id}`}
                className="text-blue-600 hover:underline mt-2 inline-block"
              >
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
