import React from 'react';
import useProducts from '../../hooks/useProducts';

const ProductSort = () => {
  const { filters, setFilters } = useProducts();

  const sortOptions = [
    { value: 'createdAt', label: 'Newest First' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' },
    { value: 'bestseller', label: 'Best Selling' },
  ];

  const handleSortChange = (e) => {
    setFilters({ sort: e.target.value, page: 1 });
  };

  return (
    <select
      value={filters.sort || 'createdAt'}
      onChange={handleSortChange}
      className="input-field w-auto"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default ProductSort;