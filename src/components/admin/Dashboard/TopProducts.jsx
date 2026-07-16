import React from 'react';
import { Link } from 'react-router-dom';

const TopProducts = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h4 className="font-semibold mb-4">Top Selling Products</h4>
        <p className="text-gray-500 text-center py-8">No products data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="px-6 py-4 border-b">
        <h4 className="font-semibold">Top Selling Products</h4>
      </div>
      <div className="divide-y">
        {products.map((product, index) => (
          <div key={product.id} className="px-6 py-4 flex items-center gap-4 hover:bg-gray-50 transition-colors">
            <span className="text-sm font-bold text-gray-400 w-6">#{index + 1}</span>
            <img
              src={product.image || 'https://via.placeholder.com/40'}
              alt={product.name}
              className="w-10 h-10 object-cover rounded"
            />
            <div className="flex-1">
              <Link to={`/products/${product.id}`} className="font-medium hover:text-primary-600">
                {product.name}
              </Link>
              <p className="text-sm text-gray-500">{product.category}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-primary-600">${product.revenue?.toFixed(2) || '0.00'}</p>
              <p className="text-sm text-gray-500">{product.sold || 0} sold</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;