import React from 'react'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  disabled = false,
  onClick,
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed',
    secondary: 'bg-surface text-text-primary border border-gray-200 hover:bg-gray-50 focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed',
    outline: 'border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed',
    destructive: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600 disabled:opacity-50 disabled:cursor-not-allowed',
    ghost: 'text-text-primary hover:bg-gray-100 focus:ring-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  }
  
  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`
  
  return (
    <button 
      className={classes} 
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button