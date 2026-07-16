import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const BannerSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative overflow-hidden rounded-lg bg-gradient-to-r from-pink-500 to-red-500 text-white p-8 md:p-12 min-h-[200px] flex items-center"
          >
            <div>
              <h3 className="text-2xl font-bold">Summer Sale</h3>
              <p className="text-pink-100 mt-2">Up to 50% off on select items</p>
              <Link
                to="/products"
                className="inline-block mt-4 bg-white text-pink-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Shop Now
              </Link>
            </div>
            <div className="absolute right-4 bottom-4 text-6xl opacity-20">☀️</div>
          </motion.div>
          
          {/* Banner 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative overflow-hidden rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 md:p-12 min-h-[200px] flex items-center"
          >
            <div>
              <h3 className="text-2xl font-bold">New Arrivals</h3>
              <p className="text-blue-100 mt-2">Discover the latest trends</p>
              <Link
                to="/products?sort=createdAt"
                className="inline-block mt-4 bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Explore
              </Link>
            </div>
            <div className="absolute right-4 bottom-4 text-6xl opacity-20">✨</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;
