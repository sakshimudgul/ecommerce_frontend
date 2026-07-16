import React, { useState, useEffect } from 'react';
import { FiFilter, FiX } from 'react-icons/fi';
import useProducts from '../../hooks/useProducts';
import productApi from '../../services/api/productApi';

const ProductFilters = () => {
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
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

  const handleFilterChange = (key, value) => {
    setFilters({ [key]: value, page: 1 });
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    setFilters({ [name]: value, page: 1 });
  };

  const handleClearAll = () => {
    clearFilters();
  };

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden btn-secondary flex items-center gap-2"
      >
        <FiFilter /> Filters
      </button>

      {/* Desktop Filters */}
      <div className="hidden md:flex flex-wrap items-center gap-4">
        <select
          value={filters.category || 'all'}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          className="input-field w-auto"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>

        <select
          value={filters.brand || 'all'}
          onChange={(e) => handleFilterChange('brand', e.target.value)}
          className="input-field w-auto"
        >
          <option value="all">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>{brand.name}</option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            name="minPrice"
            value={filters.minPrice || ''}
            onChange={handlePriceChange}
            className="input-field w-24"
          />
          <span className="text-gray-400">-</span>
          <input
            type="number"
            placeholder="Max"
            name="maxPrice"
            value={filters.maxPrice || ''}
            onChange={handlePriceChange}
            className="input-field w-24"
          />
        </div>

        {(filters.category !== 'all' || filters.brand !== 'all' || filters.minPrice || filters.maxPrice || filters.search) && (
          <button onClick={handleClearAll} className="text-red-600 hover:text-red-700 text-sm">
            Clear All
          </button>
        )}
      </div>

      {/* Mobile Filter Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-xl font-semibold">Filters</h3>
              <button onClick={() => setIsOpen(false)} className="p-2">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 space-y-4 overflow-y-auto max-h-full">
              <div>
                <label className="block mb-2 font-medium">Category</label>
                <select
                  value={filters.category || 'all'}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium">Brand</label>
                <select
                  value={filters.brand || 'all'}
                  onChange={(e) => handleFilterChange('brand', e.target.value)}
                  className="input-field"
                >
                  <option value="all">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-2 font-medium">Price Range</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    name="minPrice"
                    value={filters.minPrice || ''}
                    onChange={handlePriceChange}
                    className="input-field"
                  />
                  <input
                    type="number"
                    placeholder="Max"
                    name="maxPrice"
                    value={filters.maxPrice || ''}
                    onChange={handlePriceChange}
                    className="input-field"
                  />
                </div>
              </div>

              <button onClick={handleClearAll} className="btn-secondary w-full">
                Clear All Filters
              </button>
              <button onClick={() => setIsOpen(false)} className="btn-primary w-full">
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilters;