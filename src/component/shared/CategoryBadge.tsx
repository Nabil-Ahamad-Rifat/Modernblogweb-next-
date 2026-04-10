import React from 'react';

interface CategoryBadgeProps {
  name: string;
  color?: string;
  className?: string;
}

const CategoryBadge: React.FC<CategoryBadgeProps> = ({ name, color, className }) => {
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${
        color || 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
      } ${className}`}
    >
      {name}
    </span>
  );
};

export default CategoryBadge;
