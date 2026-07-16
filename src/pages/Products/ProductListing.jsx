import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductFilterSidebar from './ProductFilterSidebar';
import ProductResults from './ProductResults';
import ProductSearch from '../../components/product/ProductSearch';
import ProductSort from '../../components/product/ProductSort';
import useProducts from '../../hooks/useProducts';

const ProductListing = () => {
  const [searchParams] = useSearchParams();
  const { filters, setFilters, fetchProducts, loading, products, total, totalPages } = useProducts();

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    if (category) {
      setFilters({ category, page: 1 });
    } else if (search) {
      setFilters({ search, page: 1 });
    } else {
      fetchProducts();
    }
  }, [searchParams]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="text-gray-500">Discover our amazing collection</p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Sidebar */}
        <div className="md:w-64 flex-shrink-0">
          <ProductFilterSidebar />
        </div>
        
        {/* Main Content */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <ProductSearch />
            <div className="flex items-center gap-4">
              <ProductSort />
              <span className="text-sm text-gray-500">{total} products</span>
            </div>
          </div>
          
          <ProductResults
            products={products}
            loading={loading}
            total={total}
            totalPages={totalPages}
            currentPage={filters.page || 1}
            onPageChange={(page) => setFilters({ page })}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductListing;