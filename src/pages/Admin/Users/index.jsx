import React from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import UserManagement from '../../../components/admin/Users/UserManagement';

const AdminUsersPage = () => {
  return (
    <AdminLayout>
      <UserManagement />
    </AdminLayout>
  );
};

export default AdminUsersPage;