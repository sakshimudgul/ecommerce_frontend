import React from 'react';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

const CategoryList = ({ categories, loading, onDelete, onEdit }) => {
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

  if (categories.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No categories found
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {categories.map((category) => (
        <div key={category.id} className="bg-white rounded-lg shadow p-4 hover:shadow-lg transition-shadow">
          <div className="relative">
            {category.image && (
              <img
                src={category.image}
                alt={category.name}
                className="w-16 h-16 object-cover mx-auto rounded-full mb-2"
              />
            )}
            <div className="absolute top-0 right-0 flex gap-1">
              <button
                onClick={() => onEdit(category)}
                className="p-1 text-blue-500 hover:text-blue-700"
              >
                <FiEdit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(category.id)}
                className="p-1 text-red-500 hover:text-red-700"
              >
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          <h4 className="font-medium text-center">{category.name}</h4>
          <p className="text-sm text-gray-500 text-center">{category.productCount || 0} products</p>
        </div>
      ))}
    </div>
  );
};

export default CategoryList;