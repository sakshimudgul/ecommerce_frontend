import React from 'react';
import { FiStar } from 'react-icons/fi';

const Rating = ({ rating, count, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const fullStars = Math.floor(rating || 0);
  const hasHalfStar = (rating || 0) - fullStars >= 0.5;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return (
              <FiStar
                key={i}
                className={`${sizes[size]} text-yellow-400 fill-yellow-400`}
              />
            );
          }
          if (i === fullStars && hasHalfStar) {
            return (
              <div key={i} className="relative">
                <FiStar className={`${sizes[size]} text-gray-300`} />
                <FiStar
                  className={`${sizes[size]} text-yellow-400 fill-yellow-400 absolute top-0 left-0 overflow-hidden`}
                  style={{ clipPath: 'inset(0 50% 0 0)' }}
                />
              </div>
            );
          }
          return <FiStar key={i} className={`${sizes[size]} text-gray-300`} />;
        })}
      </div>
      {count !== undefined && (
        <span className="text-sm text-gray-500">({count})</span>
      )}
    </div>
  );
};

export default Rating;