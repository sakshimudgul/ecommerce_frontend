import React, { useState } from 'react';
import Layout from '../../components/layout';
import ProfileInfo from '../../components/profile/ProfileInfo';
import ProfileEdit from '../../components/profile/ProfileEdit';
import ChangePassword from '../../components/profile/ChangePassword';
import AddressBook from '../../components/profile/AddressBook';
import OrderHistory from '../../components/profile/OrderHistory';
import useAuth from '../../hooks/useAuth';
import Tabs from '../../components/common/Tabs';

const Profile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const tabs = [
    {
      label: 'Profile',
      content: (
        <div className="space-y-6">
          {isEditing ? (
            <ProfileEdit onCancel={() => setIsEditing(false)} />
          ) : isChangingPassword ? (
            <ChangePassword onCancel={() => setIsChangingPassword(false)} />
          ) : (
            <div className="space-y-4">
              <ProfileInfo user={user} />
              <div className="flex gap-3">
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-primary"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => setIsChangingPassword(true)}
                  className="btn-secondary"
                >
                  Change Password
                </button>
              </div>
            </div>
          )}
        </div>
      ),
    },
    {
      label: 'Addresses',
      content: <AddressBook />,
    },
    {
      label: 'Orders',
      content: <OrderHistory />,
    },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">My Profile</h1>
        <Tabs tabs={tabs} />
      </div>
    </Layout>
  );
};

export default Profile;