import React, { useEffect } from 'react';
import ProductCard from '../components/Product/ProductCard';
import ProductFilters from '../components/Product/ProductFilter';
import ProductSearch from '../components/Product/ProductSearch';
import useProductStore from '../store/productStore';
import useProducts from '../hooks/useProducts';
import useDebounce from '../hooks/useDebounce';

const Products = () => {
  const { products, loading, fetchProducts, totalPages, currentPage, setFilters } = useProductStore();

  useEffect(() => { fetchProducts(); }, []);

  if (loading) return <div className="container mx-auto px-4 py-8">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Products</h1>
      <div className="mb-8"><ProductSearch /></div>
      <div className="mb-8"><ProductFilters /></div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          <button disabled={currentPage === 1} onClick={() => setFilters({ page: currentPage - 1 })} className="px-4 py-2 border rounded">Previous</button>
          <span className="px-4 py-2">Page {currentPage} of {totalPages}</span>
          <button disabled={currentPage === totalPages} onClick={() => setFilters({ page: currentPage + 1 })} className="px-4 py-2 border rounded">Next</button>
        </div>
      )}
    </div>
  );
};

export default Products;