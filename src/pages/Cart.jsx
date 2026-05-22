import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';
import useCart from '../hooks/useCart';

const Cart = () => {
  const { items, fetchCart, updateQuantity, removeFromCart, getTotalPrice } = useCartStore();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => { if (isAuthenticated) fetchCart(); }, [isAuthenticated]);

  if (!isAuthenticated) return <div className="container mx-auto px-4 py-8 text-center"><p>Please login to view cart</p><Link to="/login" className="btn-primary mt-4 inline-block">Login</Link></div>;
  if (items.length === 0) return <div className="container mx-auto px-4 py-8 text-center"><p>Your cart is empty</p><Link to="/products" className="btn-primary mt-4 inline-block">Continue Shopping</Link></div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map(item => (
            <div key={item.productId} className="flex gap-4 p-4 bg-white rounded-lg shadow">
              <img src={item.Product.imageUrl || 'https://via.placeholder.com/100'} alt={item.Product.name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1"><h3 className="font-semibold">{item.Product.name}</h3><p className="text-blue-600">${item.Product.price}</p></div>
              <div className="flex items-center gap-2"><button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="p-1"><FiMinus /></button><span className="w-12 text-center">{item.quantity}</span><button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="p-1"><FiPlus /></button></div>
              <button onClick={() => removeFromCart(item.productId)} className="text-red-500"><FiTrash2 /></button>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-lg shadow h-fit"><h3 className="text-xl font-semibold mb-4">Order Summary</h3>
          <div className="flex justify-between mb-2"><span>Subtotal:</span><span>${getTotalPrice().toFixed(2)}</span></div>
          <div className="flex justify-between mb-2"><span>Shipping:</span><span>$10.00</span></div>
          <div className="flex justify-between font-bold text-lg pt-4 border-t"><span>Total:</span><span>${(getTotalPrice() + 10).toFixed(2)}</span></div>
          <Link to="/checkout" className="btn-primary w-full text-center mt-6 block">Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;