import React from 'react';
import { FiSearch } from 'react-icons/fi';

const ProductFilters = ({ filters, onFilterChange, onClear }) => {
  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg">
      <div className="relative flex-1 min-w-[200px]">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          name="search"
          placeholder="Search products..."
          value={filters.search || ''}
          onChange={onFilterChange}
          className="input-field pl-10"
        />
      </div>

      <select
        name="category"
        value={filters.category || ''}
        onChange={onFilterChange}
        className="input-field w-auto"
      >
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="accessories">Accessories</option>
        <option value="home-kitchen">Home & Kitchen</option>
      </select>

      <select
        name="status"
        value={filters.status || ''}
        onChange={onFilterChange}
        className="input-field w-auto"
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>

      <button onClick={onClear} className="text-red-500 hover:text-red-700 text-sm">
        Clear All
      </button>
    </div>
  );
};

export default ProductFilters;