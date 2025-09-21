import React from 'react';

const Input = ({ 
  icon: Icon,
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors';
  
  if (Icon) {
    return (
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="h-5 w-5 text-gray-400" />
        </div>
        <input 
          className={`${baseClasses} pl-10 ${className}`}
          {...props}
        />
      </div>
    );
  }
  
  return (
    <input 
      className={`${baseClasses} ${className}`}
      {...props}
    />
  );
};

export default Input;