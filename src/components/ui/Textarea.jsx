import React from 'react'

const Textarea = ({ 
  className = '', 
  placeholder,
  value,
  onChange,
  disabled = false,
  rows = 3,
  ...props 
}) => {
  const baseClasses = 'block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-text-secondary focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:bg-gray-50 disabled:cursor-not-allowed resize-vertical'
  
  return (
    <textarea
      className={`${baseClasses} ${className}`}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      rows={rows}
      {...props}
    />
  )
}

export default Textarea