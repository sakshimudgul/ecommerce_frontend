import React, { useState } from 'react';
import Layout from '../../components/layout';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import useToast from '../../hooks/useToast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      showSuccess('Message sent successfully!');
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      showError('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <FiMail className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h3 className="font-semibold">Email</h3>
            <p className="text-gray-500">support@shophub.com</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <FiPhone className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h3 className="font-semibold">Phone</h3>
            <p className="text-gray-500">+1 (555) 123-4567</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <FiMapPin className="w-8 h-8 text-primary-600 mx-auto mb-2" />
            <h3 className="font-semibold">Address</h3>
            <p className="text-gray-500">123 Commerce St, NY 10001</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-2xl font-bold mb-4">Send us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className="input-field"
                rows="5"
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;