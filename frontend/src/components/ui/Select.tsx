import React from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: { value: string; label: string }[];
  variant?: 'primary' | 'secondary' | 'background';
  error?: boolean;
  className?: string;
}

const Select: React.FC<SelectProps> = ({ 
  options, 
  variant = 'primary',
  error = false,
  className = '',
  ...props 
}) => {
  const baseStyles = 'w-full px-3 py-2 border rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantStyles = {
    primary: 'border-gray-300 focus:border-primary focus:ring-primary',
    secondary: 'border-secondary/30 focus:border-secondary focus:ring-secondary',
    background: 'border-background/30 focus:border-background focus:ring-background'
  };

  const errorStyles = error
    ? 'border-red-300 focus:border-red-500 focus:ring-red-500'
    : variantStyles[variant];

  const textColor = variant === 'background' ? 'text-secondary' : 'text-gray-700';
  const bgColor = variant === 'background' ? 'bg-background' : 'bg-white';

  return (
    <select
      className={`${baseStyles} ${errorStyles} ${textColor} ${bgColor} ${className}`}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Select;