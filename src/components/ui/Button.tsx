import React, { ButtonHTMLAttributes } from 'react';
import './ui.css';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  isLoading, 
  disabled, 
  className = '',
  ...props 
}) => {
  return (
    <button 
      className={`btn ${isLoading ? 'btn-loading' : ''} ${className}`} 
      disabled={isLoading || disabled}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && <span className="spinner" aria-hidden="true"></span>}
      {children}
    </button>
  );
};
