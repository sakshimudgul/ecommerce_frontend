import React, { useState } from 'react';
import useCoupon from '../../hooks/useCoupon';
import useCart from '../../hooks/useCart';
import toast from 'react-hot-toast';

const CouponInput = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const { validateCoupon, removeCoupon, appliedCoupon, discount } = useCoupon();
  const { subtotal } = useCart();

  const handleApply = async () => {
    if (!code.trim()) {
      toast.error('Please enter a coupon code');
      return;
    }
    setLoading(true);
    const result = await validateCoupon(code, subtotal);
    setLoading(false);
    if (result.success) {
      setCode('');
    }
  };

  if (appliedCoupon) {
    return (
      <div className="flex items-center justify-between p-2 bg-green-50 border border-green-200 rounded-lg mt-4">
        <div>
          <span className="text-sm font-medium text-green-800">
            Coupon applied: {appliedCoupon.code}
          </span>
          <span className="text-xs text-green-600 ml-2">
            -${discount.toFixed(2)}
          </span>
        </div>
        <button
          onClick={removeCoupon}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Remove
        </button>
      </div>
    );
  }

  return (
    <div className="flex gap-2 mt-4">
      <input
        type="text"
        placeholder="Coupon code"
        value={code}
        onChange={(e) => setCode(e.target.value.toUpperCase())}
        className="input-field flex-1"
      />
      <button
        onClick={handleApply}
        disabled={loading || !code.trim()}
        className="btn-secondary whitespace-nowrap"
      >
        {loading ? 'Applying...' : 'Apply'}
      </button>
    </div>
  );
};

export default CouponInput;