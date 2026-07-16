import React from 'react';
import ProductGrid from '../../components/product/ProductGrid';
import ProductSkeleton from '../../components/product/ProductSkeleton';
import Pagination from '../../components/common/Pagination';
import EmptyState from '../../components/common/EmptyState';

const ProductResults = ({
  products,
  loading,
  total,
  totalPages,
  currentPage,
  onPageChange,
}) => {
  if (loading) {
    return <ProductSkeleton count={8} />;
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No products found"
        description="Try adjusting your filters or search terms"
        icon="🔍"
      />
    );
  }

  return (
    <div>
      <ProductGrid products={products} columns={3} />
      
      {totalPages > 1 && (
        <div className="mt-8">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </div>
  );
};

export default ProductResults;