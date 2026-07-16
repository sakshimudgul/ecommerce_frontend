import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiMapPin, FiHome, FiBriefcase } from 'react-icons/fi';
import AddressForm from './AddressForm';
import api from '../../api/axios';
import useToast from '../../hooks/useToast';

const AddressBook = () => {
  const [addresses, setAddresses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      const response = await api.get('/addresses');
      setAddresses(response.data.addresses || []);
    } catch (error) {
      showError('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (addressData) => {
    try {
      if (editingAddress) {
        await api.put(`/addresses/${editingAddress.id}`, addressData);
        showSuccess('Address updated');
      } else {
        await api.post('/addresses', addressData);
        showSuccess('Address added');
      }
      setShowForm(false);
      setEditingAddress(null);
      loadAddresses();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to save address');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this address?')) return;
    try {
      await api.delete(`/addresses/${id}`);
      showSuccess('Address deleted');
      loadAddresses();
    } catch (error) {
      showError('Failed to delete address');
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await api.put(`/addresses/${id}/default`);
      showSuccess('Default address updated');
      loadAddresses();
    } catch (error) {
      showError('Failed to set default address');
    }
  };

  const getAddressIcon = (type) => {
    switch (type) {
      case 'home':
        return <FiHome className="w-5 h-5" />;
      case 'work':
        return <FiBriefcase className="w-5 h-5" />;
      default:
        return <FiMapPin className="w-5 h-5" />;
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading addresses...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h4 className="text-lg font-semibold">Saved Addresses</h4>
        <button
          onClick={() => { setEditingAddress(null); setShowForm(true); }}
          className="btn-primary text-sm flex items-center gap-2"
        >
          <FiPlus /> Add Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <FiMapPin className="text-4xl mx-auto mb-2 text-gray-300" />
          <p>No addresses saved</p>
          <p className="text-sm">Add your first address for faster checkout</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((address) => (
            <div key={address.id} className="bg-gray-50 rounded-lg p-4 relative border border-gray-200 hover:border-primary-300 transition-colors">
              {address.isDefault && (
                <span className="absolute top-2 right-2 text-xs bg-primary-100 text-primary-600 px-2 py-0.5 rounded">
                  Default
                </span>
              )}
              <div className="flex items-start gap-3">
                <div className="text-gray-400 mt-1">
                  {getAddressIcon(address.type)}
                </div>
                <div className="flex-1">
                  <p className="font-medium">{address.name}</p>
                  <p className="text-sm text-gray-600">{address.phone}</p>
                  <p className="text-sm text-gray-600 mt-1">{address.address}</p>
                  <p className="text-sm text-gray-600">{address.city}, {address.state} {address.zipCode}</p>
                  <p className="text-sm text-gray-600">{address.country}</p>
                  {address.type && (
                    <span className="inline-block text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded mt-1 capitalize">
                      {address.type}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-3 mt-3 pt-3 border-t">
                {!address.isDefault && (
                  <button
                    onClick={() => handleSetDefault(address.id)}
                    className="text-xs text-primary-600 hover:text-primary-700"
                  >
                    Set as Default
                  </button>
                )}
                <button
                  onClick={() => { setEditingAddress(address); setShowForm(true); }}
                  className="text-xs text-blue-600 hover:text-blue-700"
                >
                  <FiEdit2 className="inline mr-1" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(address.id)}
                  className="text-xs text-red-600 hover:text-red-700"
                >
                  <FiTrash2 className="inline mr-1" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <AddressForm
          address={editingAddress}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingAddress(null); }}
        />
      )}
    </div>
  );
};

export default AddressBook;