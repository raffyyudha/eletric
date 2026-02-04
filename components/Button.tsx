import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  withArrow?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  withArrow = false,
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center font-display font-medium uppercase tracking-wide transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden border";
  
  const variants = {
    primary: "bg-ls-red text-white border-ls-red hover:bg-ls-darkRed hover:border-ls-darkRed shadow-lg shadow-red-500/20",
    secondary: "bg-ls-blue text-white border-ls-blue hover:bg-ls-darkBlue hover:border-ls-darkBlue shadow-lg shadow-blue-500/20",
    dark: "bg-ls-slate text-white border-ls-slate hover:bg-gray-900 hover:border-gray-900",
    outline: "bg-transparent text-ls-blue border-ls-blue hover:bg-ls-blue hover:text-white",
    white: "bg-white text-ls-slate border-white hover:bg-gray-100 hover:border-gray-100 shadow-md"
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base"
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthStyle} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center">
        {children}
        {withArrow && <ArrowRight size={16} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />}
      </span>
    </button>
  );
};

export default Button;