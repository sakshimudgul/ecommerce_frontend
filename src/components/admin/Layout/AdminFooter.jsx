import React from 'react';

const AdminFooter = () => {
  return (
    <footer className="bg-white border-t py-4 px-6 ml-64">
      <div className="flex flex-wrap items-center justify-between text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} ShopHub. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary-600 transition-colors">Support</a>
        </div>
      </div>
    </footer>
  );
};

export default AdminFooter;