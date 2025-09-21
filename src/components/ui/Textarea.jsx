import React from 'react';

const Textarea = ({ 
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-vertical';
  
  return (
    <textarea 
      className={`${baseClasses} ${className}`}
      {...props}
    />
  );
};

export default Textarea;