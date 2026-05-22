import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import useProductStore from '../../store/productStore';

const ProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { setFilters } = useProductStore();

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters({ search: searchTerm, page: 1 });
  };

  return (
    <form onSubmit={handleSearch} className="flex gap-2">
      <input type="text" placeholder="Search products..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="input-field" />
      <button type="submit" className="btn-primary"><FiSearch /></button>
    </form>
  );
};

export default ProductSearch;