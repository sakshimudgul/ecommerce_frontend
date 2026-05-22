import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => { loadUsers(); }, []);

  const loadUsers = async () => { const res = await api.get('/admin/users'); setUsers(res.data.users); };
  const updateRole = async (id, role) => { await api.put(`/admin/users/${id}/role`, { role }); toast.success('Role updated'); loadUsers(); };

  return (<div className="container mx-auto px-4 py-8"><h1 className="text-3xl font-bold mb-8">Manage Users</h1><div className="bg-white rounded-lg shadow overflow-hidden"><table className="w-full"><thead className="bg-gray-50"><tr><th className="px-6 py-3 text-left">Name</th><th className="px-6 py-3 text-left">Email</th><th className="px-6 py-3 text-left">Role</th><th className="px-6 py-3 text-left">Actions</th></tr></thead><tbody>{users.map(user => (<tr key={user.id} className="border-t"><td className="px-6 py-4">{user.name}</td><td className="px-6 py-4">{user.email}</td><td className="px-6 py-4">{user.role}</td><td className="px-6 py-4"><select onChange={(e) => updateRole(user.id, e.target.value)} value={user.role} className="input-field w-32"><option value="user">User</option><option value="admin">Admin</option></select></td></tr>))}</tbody></table></div></div>);
};

export default ManageUsers;