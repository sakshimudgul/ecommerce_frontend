import React from 'react';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';

const Header = () => {
  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b shadow-sm">
      <Navbar />
      <MobileMenu />
    </header>
  );
};

export default Header;