import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await register(name, email, password);
    if (result.success) navigate('/');
  };

  return (<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4"><div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8"><h2 className="text-3xl font-bold text-center mb-8">Register</h2><form onSubmit={handleSubmit} className="space-y-6"><div><input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="input-field" required /></div><div><input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-field" required /></div><div><input type="password" placeholder="Password (min 6 characters)" value={password} onChange={(e) => setPassword(e.target.value)} className="input-field" required /></div><button type="submit" disabled={isLoading} className="w-full btn-primary py-3">{isLoading ? 'Loading...' : 'Register'}</button></form><p className="text-center mt-4 text-gray-600">Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link></p></div></div>);
};

export default Register;