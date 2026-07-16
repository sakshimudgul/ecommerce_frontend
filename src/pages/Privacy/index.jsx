import React from 'react';
import Layout from '../../components/layout';

const Privacy = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
        <div className="prose prose-lg">
          <p>Last updated: {new Date().getFullYear()}</p>
          
          <h2>Information We Collect</h2>
          <p>
            We collect information you provide directly to us, such as your name, email address,
            phone number, shipping address, and payment information when you create an account,
            place an order, or contact us.
          </p>
          
          <h2>How We Use Your Information</h2>
          <ul>
            <li>Process and fulfill your orders</li>
            <li>Send you order confirmations and updates</li>
            <li>Improve our products and services</li>
            <li>Send you promotional emails (with your consent)</li>
            <li>Prevent fraud and enhance security</li>
          </ul>
          
          <h2>Information Sharing</h2>
          <p>
            We do not sell, trade, or rent your personal information to third parties.
            We may share your information with trusted service providers who assist us in
            operating our website, conducting business, or servicing you.
          </p>
          
          <h2>Data Security</h2>
          <p>
            We implement a variety of security measures to maintain the safety of your personal
            information. All sensitive information is transmitted via Secure Socket Layer (SSL)
            technology.
          </p>
          
          <h2>Your Rights</h2>
          <ul>
            <li>Access your personal information</li>
            <li>Correct inaccurate information</li>
            <li>Request deletion of your information</li>
            <li>Opt-out of marketing communications</li>
          </ul>
          
          <h2>Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at:
            privacy@shophub.com
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Privacy;