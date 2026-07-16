import React, { useState } from 'react';
import { FiLock, FiEye, FiEyeOff, FiSave, FiX } from 'react-icons/fi';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';

const ChangePassword = ({ onCancel }) => {
  const { changePassword } = useAuth();
  const [form, setForm] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const { showSuccess, showError } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!form.oldPassword) newErrors.oldPassword = 'Current password is required';
    if (!form.newPassword) newErrors.newPassword = 'New password is required';
    if (form.newPassword.length < 6) {
      newErrors.newPassword = 'Password must be at least 6 characters';
    }
    if (form.newPassword !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setLoading(true);
    const result = await changePassword({
      oldPassword: form.oldPassword,
      newPassword: form.newPassword,
    });
    setLoading(false);
    
    if (result.success) {
      showSuccess('Password changed successfully');
      setForm({ oldPassword: '', newPassword: '', confirmPassword: '' });
      onCancel();
    } else {
      showError(result.error || 'Failed to change password');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-lg font-semibold">Change Password</h4>
        <button onClick={onCancel} className="text-gray-500 hover:text-gray-700">
          <FiX className="w-5 h-5" />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Current Password *
          </label>
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="oldPassword"
              value={form.oldPassword}
              onChange={handleChange}
              className={`input-field pl-10 ${errors.oldPassword ? 'border-red-500' : ''}`}
              required
            />
          </div>
          {errors.oldPassword && <p className="text-sm text-red-500 mt-1">{errors.oldPassword}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            New Password *
          </label>
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="newPassword"
              value={form.newPassword}
              onChange={handleChange}
              className={`input-field pl-10 ${errors.newPassword ? 'border-red-500' : ''}`}
              required
            />
          </div>
          {errors.newPassword && <p className="text-sm text-red-500 mt-1">{errors.newPassword}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Confirm New Password *
          </label>
          <div className="relative">
            <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              className={`input-field pl-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
              required
            />
          </div>
          {errors.confirmPassword && <p className="text-sm text-red-500 mt-1">{errors.confirmPassword}</p>}
        </div>
        
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={() => setShowPassword(!showPassword)}
            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-gray-600">Show passwords</span>
        </div>
        
        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
            <FiSave /> {loading ? 'Changing...' : 'Change Password'}
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;