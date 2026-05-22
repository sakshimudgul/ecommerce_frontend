import React, { useState, useEffect } from 'react';
import productService from '../../services/productService';
import useProductStore from '../../store/productStore';

const ProductFilters = () => {
  const [categories, setCategories] = useState([]);
  const { filters, setFilters } = useProductStore();

  useEffect(() => {
    productService.getCategories().then(res => setCategories(res.categories));
  }, []);

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <select value={filters.category} onChange={(e) => setFilters({ category: e.target.value, page: 1 })} className="input-field w-auto">
        <option value="all">All Categories</option>
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>
      
      <select value={filters.sort} onChange={(e) => setFilters({ sort: e.target.value, page: 1 })} className="input-field w-auto">
        <option value="createdAt">Latest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
};

export default ProductFilters;