import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import CouponForm from './CouponForm';
import CouponList from './CouponList';
import adminApi from '../../../services/api/adminApi';
import useToast from '../../../hooks/useToast';

const CouponManagement = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    try {
      const response = await adminApi.getCoupons();
      setCoupons(response.data.coupons || []);
    } catch (error) {
      showError('Failed to load coupons');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (data) => {
    try {
      if (editingCoupon) {
        await adminApi.updateCoupon(editingCoupon.id, data);
        showSuccess('Coupon updated');
      } else {
        await adminApi.createCoupon(data);
        showSuccess('Coupon created');
      }
      setShowForm(false);
      setEditingCoupon(null);
      loadCoupons();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save coupon');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this coupon?')) return;
    try {
      await adminApi.deleteCoupon(id);
      showSuccess('Coupon deleted');
      loadCoupons();
    } catch (error) {
      showError('Failed to delete coupon');
    }
  };

  const handleToggleStatus = async (id, isActive) => {
    try {
      await adminApi.updateCoupon(id, { isActive: !isActive });
      showSuccess('Coupon status updated');
      loadCoupons();
    } catch (error) {
      showError('Failed to update coupon status');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Coupons</h2>
        <button
          onClick={() => { setEditingCoupon(null); setShowForm(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus /> Add Coupon
        </button>
      </div>

      {showForm && (
        <CouponForm
          coupon={editingCoupon}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingCoupon(null); }}
        />
      )}

      <CouponList
        coupons={coupons}
        loading={loading}
        onDelete={handleDelete}
        onEdit={setEditingCoupon}
        onToggleStatus={handleToggleStatus}
      />
    </div>
  );
};

export default CouponManagement;