import React, { useEffect } from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import Dashboard from '../../../components/admin/Dashboard';
import useAdminStore from '../../../store/slices/adminSlice';

const AdminDashboardPage = () => {
  const { stats, analytics, getStats, getAnalytics, loading } = useAdminStore();

  useEffect(() => {
    getStats();
    getAnalytics();
  }, []);

  return (
    <AdminLayout>
      <Dashboard
        stats={stats}
        analytics={analytics}
        loading={loading}
        topProducts={analytics?.topProducts}
      />
    </AdminLayout>
  );
};

export default AdminDashboardPage;