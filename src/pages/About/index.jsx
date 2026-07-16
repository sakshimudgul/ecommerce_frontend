import React from 'react';
import Layout from '../../components/layout';

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6">About ShopHub</h1>
        <div className="prose prose-lg">
          <p>
            ShopHub is a premier e-commerce platform dedicated to providing customers with
            the best shopping experience. We offer a wide range of products across multiple
            categories including electronics, fashion, accessories, and home goods.
          </p>
          <h2>Our Mission</h2>
          <p>
            Our mission is to make online shopping simple, secure, and enjoyable for everyone.
            We strive to offer high-quality products at competitive prices with exceptional
            customer service.
          </p>
          <h2>Why Choose Us</h2>
          <ul>
            <li>Wide selection of quality products</li>
            <li>Secure payment processing</li>
            <li>Fast and reliable shipping</li>
            <li>24/7 customer support</li>
            <li>Easy returns and exchanges</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default About;