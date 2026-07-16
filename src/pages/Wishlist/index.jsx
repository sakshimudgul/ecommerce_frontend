import React, { useEffect } from 'react';
import Layout from '../../components/layout';
import WishlistList from '../../components/wishlist/WishlistList';
import useWishlist from '../../hooks/useWishlist';
import Loader from '../../components/common/Loader';

const Wishlist = () => {
  const { items, fetchWishlist, loading } = useWishlist();

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
        <WishlistList items={items} loading={loading} />
      </div>
    </Layout>
  );
};

export default Wishlist;