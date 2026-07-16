import React from 'react';
import { Link } from 'react-router-dom';

const FooterLinks = () => {
  const links = [
    {
      title: 'Quick Links',
      items: [
        { name: 'Shop Now', path: '/products' },
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
        { name: 'FAQ', path: '/faq' },
      ],
    },
    {
      title: 'Policies',
      items: [
        { name: 'Privacy Policy', path: '/privacy' },
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Shipping Info', path: '/shipping' },
        { name: 'Returns Policy', path: '/returns' },
      ],
    },
    {
      title: 'Categories',
      items: [
        { name: 'Electronics', path: '/products?category=electronics' },
        { name: 'Clothing', path: '/products?category=clothing' },
        { name: 'Accessories', path: '/products?category=accessories' },
        { name: 'Home & Kitchen', path: '/products?category=home-kitchen' },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {links.map((section) => (
        <div key={section.title}>
          <h4 className="font-semibold text-lg mb-4">{section.title}</h4>
          <ul className="space-y-2">
            {section.items.map((item) => (
              <li key={item.name}>
                <Link to={item.path} className="text-gray-400 hover:text-primary-400 transition-colors">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FooterLinks;