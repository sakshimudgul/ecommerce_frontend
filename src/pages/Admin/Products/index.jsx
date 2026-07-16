import React from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import ProductManagement from '../../../components/admin/Products/ProductManagement';

const AdminProductsPage = () => {
  return (
    <AdminLayout>
      <ProductManagement />
    </AdminLayout>
  );
};

export default AdminProductsPage;