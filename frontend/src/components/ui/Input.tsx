import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'primary' | 'secondary' | 'background';
  error?: boolean;
  className?: string;
}

const Input: React.FC<InputProps> = ({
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
  const placeholderColor = variant === 'background' ? 'placeholder-secondary/70' : 'placeholder-gray-400';

  return (
    <div className="w-full">
      <div className="relative">
        <input
          className={`${baseStyles} ${errorStyles} ${textColor} ${placeholderColor} ${className}`}
          {...props}
        />
      </div>
    </div>
  );
};

export default Input;
