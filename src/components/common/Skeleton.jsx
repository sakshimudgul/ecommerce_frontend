import React from 'react';

const Skeleton = ({ className = '', count = 1, variant = 'rect' }) => {
  const variants = {
    rect: 'rounded-lg',
    circle: 'rounded-full',
    text: 'rounded',
  };

  const baseStyles = `bg-gray-200 animate-pulse ${variants[variant]}`;

  return (
    <>
      {[...Array(count)].map((_, i) => (
        <div key={i} className={`${baseStyles} ${className}`} />
      ))}
    </>
  );
};

export default Skeleton;