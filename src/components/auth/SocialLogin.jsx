import React from 'react';
import { motion } from 'framer-motion';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook, FaApple } from 'react-icons/fa';
import useAuth from '../../hooks/useAuth';
import useToast from '../../hooks/useToast';

const SocialLogin = () => {
  const { googleLogin } = useAuth();
  const { showSuccess, showError } = useToast();

  const handleGoogleLogin = async () => {
    try {
      // In a real app, this would open Google OAuth popup
      // For demo, we'll simulate
      const result = await googleLogin({
        googleId: 'demo123',
        email: 'demo@gmail.com',
        name: 'Demo User',
        avatar: 'https://via.placeholder.com/50',
      });
      if (result.success) {
        showSuccess('Google login successful!');
      } else {
        showError('Google login failed');
      }
    } catch (error) {
      showError('Google login failed');
    }
  };

  const handleFacebookLogin = () => {
    // Facebook login implementation
    showError('Facebook login coming soon');
  };

  const handleAppleLogin = () => {
    // Apple login implementation
    showError('Apple login coming soon');
  };

  return (
    <div className="mt-6">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">Or continue with</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <FcGoogle className="w-5 h-5" />
          <span className="text-sm font-medium text-gray-700 hidden sm:inline">Google</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleFacebookLogin}
          className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <FaFacebook className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-gray-700 hidden sm:inline">Facebook</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAppleLogin}
          className="flex items-center justify-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 transition-colors"
        >
          <FaApple className="w-5 h-5 text-gray-800" />
          <span className="text-sm font-medium text-gray-700 hidden sm:inline">Apple</span>
        </motion.button>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
};

export default SocialLogin;