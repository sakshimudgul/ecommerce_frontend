import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ForgotPasswordForm from '../../components/auth/ForgotPassword';
import AuthGuard from '../../components/auth/AuthGuard';

const ForgotPassword = () => {
  return (
    <AuthGuard requireGuest>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white rounded-lg shadow-lg p-8"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Forgot Password</h2>
            <p className="text-gray-600 mt-2">Reset your password</p>
          </div>
          
          <ForgotPasswordForm />
          
          <p className="text-center mt-6 text-gray-600">
            Remember your password?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">
              Back to Login
            </Link>
          </p>
        </motion.div>
      </div>
    </AuthGuard>
  );
};

export default ForgotPassword;