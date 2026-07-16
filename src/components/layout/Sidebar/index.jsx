import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import SidebarLinks from './SidebarLinks';
import useUIStore from '../../../store/slices/uiStore';

const Sidebar = () => {
  const { isSidebarOpen, closeSidebar } = useUIStore();

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={closeSidebar}
          />
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'tween' }}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-2xl z-50 overflow-y-auto"
          >
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-2xl font-bold text-primary-600">Menu</h2>
              <button
                onClick={closeSidebar}
                className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FiX className="text-2xl" />
              </button>
            </div>
            <SidebarLinks onClose={closeSidebar} />
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;