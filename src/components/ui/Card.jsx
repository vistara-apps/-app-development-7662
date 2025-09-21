import React from 'react';

const Card = ({ 
  children, 
  className = '',
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200 shadow-card';
  
  return (
    <div className={`${baseClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Card;