import React, { useState } from 'react';

const CouponForm = ({ coupon, onSave, onCancel }) => {
  const [form, setForm] = useState({
    code: coupon?.code || '',
    type: coupon?.type || 'percentage',
    value: coupon?.value || '',
    minPurchase: coupon?.minPurchase || '',
    maxDiscount: coupon?.maxDiscount || '',
    usageLimit: coupon?.usageLimit || '',
    expiresAt: coupon?.expiresAt ? new Date(coupon.expiresAt).toISOString().split('T')[0] : '',
    isActive: coupon?.isActive !== undefined ? coupon.isActive : true,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.code) newErrors.code = 'Coupon code is required';
    if (!form.value) newErrors.value = 'Value is required';
    if (form.minPurchase && parseFloat(form.minPurchase) < 0) {
      newErrors.minPurchase = 'Minimum purchase cannot be negative';
    }
    if (form.maxDiscount && parseFloat(form.maxDiscount) < 0) {
      newErrors.maxDiscount = 'Maximum discount cannot be negative';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(form);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-lg font-semibold mb-4">
        {coupon ? 'Edit Coupon' : 'Add Coupon'}
      </h4>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Coupon Code *
            </label>
            <input
              type="text"
              name="code"
              value={form.code}
              onChange={handleChange}
              className={`input-field uppercase ${errors.code ? 'border-red-500' : ''}`}
              placeholder="SUMMER2024"
            />
            {errors.code && <p className="text-sm text-red-500 mt-1">{errors.code}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type
            </label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="input-field"
            >
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed Amount</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Value *
            </label>
            <input
              type="number"
              name="value"
              value={form.value}
              onChange={handleChange}
              className={`input-field ${errors.value ? 'border-red-500' : ''}`}
              placeholder={form.type === 'percentage' ? '10' : '10.00'}
              step="0.01"
            />
            {errors.value && <p className="text-sm text-red-500 mt-1">{errors.value}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum Purchase
            </label>
            <input
              type="number"
              name="minPurchase"
              value={form.minPurchase}
              onChange={handleChange}
              className={`input-field ${errors.minPurchase ? 'border-red-500' : ''}`}
              placeholder="0.00"
              step="0.01"
            />
            {errors.minPurchase && <p className="text-sm text-red-500 mt-1">{errors.minPurchase}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Maximum Discount
            </label>
            <input
              type="number"
              name="maxDiscount"
              value={form.maxDiscount}
              onChange={handleChange}
              className={`input-field ${errors.maxDiscount ? 'border-red-500' : ''}`}
              placeholder="0.00"
              step="0.01"
            />
            {errors.maxDiscount && <p className="text-sm text-red-500 mt-1">{errors.maxDiscount}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Usage Limit
            </label>
            <input
              type="number"
              name="usageLimit"
              value={form.usageLimit}
              onChange={handleChange}
              className="input-field"
              placeholder="Unlimited"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Expiry Date
          </label>
          <input
            type="date"
            name="expiresAt"
            value={form.expiresAt}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="isActive"
              checked={form.isActive}
              onChange={handleChange}
              className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            <span className="text-sm text-gray-700">Active</span>
          </label>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn-primary">
            {coupon ? 'Update' : 'Create'}
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CouponForm;