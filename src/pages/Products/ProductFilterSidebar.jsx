import React, { useState, useEffect } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import useProducts from '../../hooks/useProducts';
import productApi from '../../services/api/productApi';

const ProductFilterSidebar = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [expanded, setExpanded] = useState({
    categories: true,
    brands: true,
    price: true,
  });
  const { filters, setFilters, clearFilters } = useProducts();

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [catRes, brandRes] = await Promise.all([
          productApi.getCategories(),
          productApi.getBrands(),
        ]);
        setCategories(catRes.data.categories || []);
        setBrands(brandRes.data.brands || []);
      } catch (error) {
        console.error('Failed to load filters:', error);
      }
    };
    loadFilters();
  }, []);

  const toggleExpand = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCategoryChange = (categoryId) => {
    setFilters({ category: categoryId === 'all' ? 'all' : categoryId, page: 1 });
  };

  const handleBrandChange = (brandId) => {
    setFilters({ brand: brandId === 'all' ? 'all' : brandId, page: 1 });
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    setFilters({ [name]: value, page: 1 });
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-4 sticky top-24">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Clear All
        </button>
      </div>

      {/* Categories */}
      <div className="border-t pt-4">
        <button
          onClick={() => toggleExpand('categories')}
          className="flex items-center justify-between w-full text-left font-medium"
        >
          Categories
          {expanded.categories ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expanded.categories && (
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="category"
                checked={filters.category === 'all' || !filters.category}
                onChange={() => handleCategoryChange('all')}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm">All Categories</span>
            </label>
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category"
                  checked={filters.category === cat.id}
                  onChange={() => handleCategoryChange(cat.id)}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm">{cat.name}</span>
                <span className="text-xs text-gray-400">({cat.productCount || 0})</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brands */}
      <div className="border-t pt-4">
        <button
          onClick={() => toggleExpand('brands')}
          className="flex items-center justify-between w-full text-left font-medium"
        >
          Brands
          {expanded.brands ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expanded.brands && (
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="brand"
                checked={filters.brand === 'all' || !filters.brand}
                onChange={() => handleBrandChange('all')}
                className="text-primary-600 focus:ring-primary-500"
              />
              <span className="text-sm">All Brands</span>
            </label>
            {brands.map((brand) => (
              <label key={brand.id} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="brand"
                  checked={filters.brand === brand.id}
                  onChange={() => handleBrandChange(brand.id)}
                  className="text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm">{brand.name}</span>
                <span className="text-xs text-gray-400">({brand.productCount || 0})</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price Range */}
      <div className="border-t pt-4">
        <button
          onClick={() => toggleExpand('price')}
          className="flex items-center justify-between w-full text-left font-medium"
        >
          Price Range
          {expanded.price ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {expanded.price && (
          <div className="mt-2">
            <div className="flex gap-2">
              <input
                type="number"
                name="minPrice"
                placeholder="Min"
                value={filters.minPrice || ''}
                onChange={handlePriceChange}
                className="input-field w-1/2"
              />
              <input
                type="number"
                name="maxPrice"
                placeholder="Max"
                value={filters.maxPrice || ''}
                onChange={handlePriceChange}
                className="input-field w-1/2"
              />
            </div>
          </div>
        )}
      </div>

      {/* Active Filters */}
      {(filters.category !== 'all' || filters.brand !== 'all' || filters.minPrice || filters.maxPrice || filters.search) && (
        <div className="border-t pt-4">
          <p className="text-sm text-gray-500 mb-2">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {filters.category && filters.category !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs px-2 py-1 rounded">
                Category
                <button
                  onClick={() => setFilters({ category: 'all', page: 1 })}
                  className="hover:text-primary-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.brand && filters.brand !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs px-2 py-1 rounded">
                Brand
                <button
                  onClick={() => setFilters({ brand: 'all', page: 1 })}
                  className="hover:text-primary-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.minPrice && (
              <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs px-2 py-1 rounded">
                Min: ${filters.minPrice}
                <button
                  onClick={() => setFilters({ minPrice: '', page: 1 })}
                  className="hover:text-primary-800"
                >
                  ×
                </button>
              </span>
            )}
            {filters.maxPrice && (
              <span className="inline-flex items-center gap-1 bg-primary-50 text-primary-600 text-xs px-2 py-1 rounded">
                Max: ${filters.maxPrice}
                <button
                  onClick={() => setFilters({ maxPrice: '', page: 1 })}
                  className="hover:text-primary-800"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductFilterSidebar;