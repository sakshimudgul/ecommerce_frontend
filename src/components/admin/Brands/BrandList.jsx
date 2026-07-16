import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

const BrandList = ({ brands, loading, onDelete, onEdit }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-200 rounded-lg h-32"></div>
          </div>
        ))}
      </div>
    );
  }

  if (brands.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No brands found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {brands.map((brand) => (
        <div key={brand.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
          <div className="relative">
            {brand.logo && (
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-16 h-16 object-contain mx-auto mb-2"
              />
            )}
            <div className="absolute top-0 right-0 flex gap-1">
              <button
                onClick={() => onEdit(brand)}
                className="p-1 text-blue-500 hover:text-blue-700"
              >
                <FiEdit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(brand.id)}
                className="p-1 text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <h4 className="font-medium text-center">{brand.name}</h4>
          <p className="text-sm text-gray-500 text-center">{brand.productCount || 0} products</p>
        </div>
      ))}
    </div>
  );
};

export default BrandList;