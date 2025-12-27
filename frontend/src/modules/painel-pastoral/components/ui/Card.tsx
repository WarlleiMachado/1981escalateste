import React from 'react';
import { motion, Variants } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  whileHover?: object;
}

const Card: React.FC<CardProps> = ({ children, className, variants, whileHover }) => {
  const hoverEffect = whileHover ?? { y: -5, transition: { duration: 0.2 } };

  return (
    <motion.div
      className={`bg-white dark:bg-dark-800 rounded-2xl p-4 md:p-6 border border-sand-200 dark:border-dark-700 shadow-soft dark:shadow-dark-soft transition-shadow duration-300 hover:shadow-hover dark:hover:shadow-dark-hover ${className}`}
      variants={variants}
      whileHover={hoverEffect}
    >
      {children}
    </motion.div>
  );
};

export default Card;
