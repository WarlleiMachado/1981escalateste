import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', size = 'md', children, className, ...props }) => {
  const baseClasses = 'font-medium flex items-center justify-center space-x-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-dark-800 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeClasses = {
    sm: 'px-3 py-1.5 rounded-lg text-sm',
    md: 'px-4 py-2 rounded-xl',
  };

  const variantClasses = {
    primary: 'bg-accent hover:bg-accent-dark text-white focus:ring-accent border-2 border-accent hover:border-accent-dark',
    secondary: 'bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-300 hover:bg-sand-200 dark:hover:bg-dark-600 focus:ring-accent',
    ghost: 'bg-transparent text-accent hover:text-accent-dark dark:text-accent-dark dark:hover:text-accent focus:ring-accent',
  };

  return (
    <motion.button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      whileHover={props.disabled ? {} : { scale: 1.02 }}
      whileTap={props.disabled ? {} : { scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
