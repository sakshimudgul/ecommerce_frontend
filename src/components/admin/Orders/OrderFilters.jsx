import React from 'react';
import { FiSearch } from 'react-icons/fi';

const OrderFilters = ({ filters, onFilterChange, onClear }) => {
  const statusOptions = [
    'pending',
    'processing',
    'confirmed',
    'shipped',
    'delivered',
    'cancelled',
  ];

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-50 rounded-lg">
      <div className="relative flex-1 min-w-[200px]">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          name="search"
          placeholder="Search orders..."
          value={filters.search || ''}
          onChange={onFilterChange}
          className="input-field pl-10"
        />
      </div>

      <select
        name="status"
        value={filters.status || ''}
        onChange={onFilterChange}
        className="input-field w-auto"
      >
        <option value="">All Status</option>
        {statusOptions.map((status) => (
          <option key={status} value={status}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </option>
        ))}
      </select>

      <input
        type="date"
        name="dateFrom"
        value={filters.dateFrom || ''}
        onChange={onFilterChange}
        className="input-field w-auto"
        placeholder="From"
      />

      <input
        type="date"
        name="dateTo"
        value={filters.dateTo || ''}
        onChange={onFilterChange}
        className="input-field w-auto"
        placeholder="To"
      />

      <button onClick={onClear} className="text-red-500 hover:text-red-700 text-sm">
        Clear All
      </button>
    </div>
  );
};

export default OrderFilters;