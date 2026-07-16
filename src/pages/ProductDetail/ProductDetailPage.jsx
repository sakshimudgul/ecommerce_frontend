import React from 'react';
import Breadcrumb from '../../components/common/Breadcrumb';
import ProductDetails from '../../components/product/ProductDetails';

const ProductDetailPage = ({ product }) => {
  const breadcrumbItems = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/products' },
    { label: product.name, path: `/products/${product.id}` },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb items={breadcrumbItems} className="mb-6" />
      <ProductDetails product={product} />
    </div>
  );
};

export default ProductDetailPage;