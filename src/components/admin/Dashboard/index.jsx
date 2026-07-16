import React from 'react';
import StatsCard from './StatsCard';
import RevenueChart from './RevenueChart';
import OrdersChart from './OrdersChart';
import TopProducts from './TopProducts';
import { FiUsers, FiShoppingBag, FiPackage, FiDollarSign } from 'react-icons/fi';

const Dashboard = ({ stats, analytics, topProducts, loading }) => {
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-200 rounded-lg h-32"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="animate-pulse bg-gray-200 rounded-lg h-80"></div>
          <div className="animate-pulse bg-gray-200 rounded-lg h-80"></div>
        </div>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Total Users', 
      value: stats?.totalUsers || 0, 
      icon: FiUsers, 
      color: 'blue',
      subtitle: `${stats?.newUsers || 0} new this month`
    },
    { 
      title: 'Total Products', 
      value: stats?.totalProducts || 0, 
      icon: FiShoppingBag, 
      color: 'green',
      subtitle: `${stats?.activeProducts || 0} active`
    },
    { 
      title: 'Total Orders', 
      value: stats?.totalOrders || 0, 
      icon: FiPackage, 
      color: 'purple',
      subtitle: `${stats?.pendingOrders || 0} pending`
    },
    { 
      title: 'Revenue', 
      value: `$${stats?.totalRevenue?.toFixed(2) || 0}`, 
      icon: FiDollarSign, 
      color: 'yellow',
      subtitle: `$${stats?.monthlyRevenue?.toFixed(2) || 0} this month`
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RevenueChart data={analytics?.revenue} title="Revenue Overview" />
        <OrdersChart data={analytics?.orders} title="Order Trends" />
      </div>

      {/* Top Products */}
      <TopProducts products={topProducts || []} />
    </div>
  );
};

export default Dashboard;