import React from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import OrderManagement from '../../../components/admin/Orders/OrderManagement';

const AdminOrdersPage = () => {
  return (
    <AdminLayout>
      <OrderManagement />
    </AdminLayout>
  );
};

export default AdminOrdersPage;