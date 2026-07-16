import React from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import BrandManagement from '../../../components/admin/Brands/BrandManagement';

const AdminBrandsPage = () => {
  return (
    <AdminLayout>
      <BrandManagement />
    </AdminLayout>
  );
};

export default AdminBrandsPage;