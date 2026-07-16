import React from 'react';
import AdminLayout from '../../../components/admin/Layout/AdminLayout';
import CouponManagement from '../../../components/admin/Coupons/CouponManagement';

const AdminCouponsPage = () => {
  return (
    <AdminLayout>
      <CouponManagement />
    </AdminLayout>
  );
};

export default AdminCouponsPage;