import React from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import CategoryManagement from '../../../components/admin/Categories/CategoryManagement';

const AdminCategoriesPage = () => {
  return (
    <AdminLayout>
      <CategoryManagement />
    </AdminLayout>
  );
};

export default AdminCategoriesPage;