import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiSend } from 'react-icons/fi';
import useToast from '../../hooks/useToast';

const NewsletterSection = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      showError('Please enter your email');
      return;
    }

    setLoading(true);
    try {
      // API call to subscribe
      await new Promise(resolve => setTimeout(resolve, 1000));
      showSuccess('Subscribed successfully!');
      setEmail('');
    } catch (error) {
      showError('Failed to subscribe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-primary-600">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto text-center text-white"
        >
          <h2 className="text-3xl font-bold">Subscribe to Our Newsletter</h2>
          <p className="text-primary-100 mt-2">
            Get the latest updates on new products and exclusive offers
          </p>
          
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3 pl-12 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <FiSend /> {loading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
          
          <p className="text-primary-200 text-sm mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default NewsletterSection;