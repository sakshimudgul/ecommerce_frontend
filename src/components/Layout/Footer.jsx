import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div><h3 className="text-xl font-bold mb-4">ShopHub</h3><p className="text-gray-400">Premium e-commerce platform</p></div>
          <div><h4 className="font-semibold mb-4">Quick Links</h4><ul className="space-y-2 text-gray-400"><li>About Us</li><li>Contact</li><li>FAQ</li></ul></div>
          <div><h4 className="font-semibold mb-4">Policies</h4><ul className="space-y-2 text-gray-400"><li>Privacy Policy</li><li>Terms of Service</li><li>Shipping Info</li></ul></div>
          <div><h4 className="font-semibold mb-4">Contact</h4><p className="text-gray-400">Email: support@shophub.com</p></div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">© 2024 ShopHub. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;