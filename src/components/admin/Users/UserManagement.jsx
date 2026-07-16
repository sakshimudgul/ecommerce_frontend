import React, { useState, useEffect } from 'react';
import { FiSearch, FiPlus } from 'react-icons/fi';
import UserTable from './UserTable';
import UserFilters from './UserFilters';
import adminApi from '../../../services/api/adminApi';
import useToast from '../../../hooks/useToast';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const { showSuccess, showError } = useToast();

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await adminApi.getUsers();
      setUsers(response.data.users || []);
    } catch (error) {
      showError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (id, role) => {
    try {
      await adminApi.updateUserRole(id, role);
      showSuccess('User role updated');
      loadUsers();
    } catch (error) {
      showError('Failed to update role');
    }
  };

  const handleBlock = async (id) => {
    try {
      await adminApi.blockUser(id);
      showSuccess('User status updated');
      loadUsers();
    } catch (error) {
      showError('Failed to update user');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await adminApi.deleteUser(id);
      showSuccess('User deleted');
      loadUsers();
    } catch (error) {
      showError('Failed to delete user');
    }
  };

  const filteredUsers = users.filter((user) => {
    let match = true;
    if (filters.search) {
      match = match && (
        user.name?.toLowerCase().includes(filters.search.toLowerCase()) ||
        user.email?.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    if (filters.role) {
      match = match && user.role === filters.role;
    }
    if (filters.status) {
      match = match && (filters.status === 'active' ? user.isActive : !user.isActive);
    }
    return match;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Users</h2>
      </div>

      <UserFilters
        filters={filters}
        onFilterChange={(e) => setFilters({ ...filters, [e.target.name]: e.target.value })}
        onClear={() => setFilters({})}
      />

      <UserTable
        users={filteredUsers}
        onRoleChange={handleRoleChange}
        onBlock={handleBlock}
        onDelete={handleDelete}
        loading={loading}
      />
    </div>
  );
};

export default UserManagement;