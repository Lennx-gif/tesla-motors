import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface QuickActionButtonProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'success' | 'warning';
  disabled?: boolean;
  className?: string;
}

/**
 * Quick action button component for common dashboard actions
 * Provides consistent styling and interaction patterns
 * Requirements: 5.5
 */
const QuickActionButton: React.FC<QuickActionButtonProps> = ({
  title,
  description,
  icon: Icon,
  onClick,
  variant = 'primary',
  disabled = false,
  className = ''
}) => {
  // Get color scheme based on variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          bg: 'bg-tesla-primary hover:bg-tesla-red-hover',
          text: 'text-white',
          border: 'border-tesla-red-primary',
          shadow: 'shadow-tesla'
        };
      case 'secondary':
        return {
          bg: 'bg-tesla-secondary hover:bg-tesla-blue-hover',
          text: 'text-white',
          border: 'border-tesla-blue-primary',
          shadow: 'shadow-tesla'
        };
      case 'success':
        return {
          bg: 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800',
          text: 'text-white',
          border: 'border-green-600',
          shadow: 'shadow-tesla'
        };
      case 'warning':
        return {
          bg: 'bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700',
          text: 'text-white',
          border: 'border-yellow-500',
          shadow: 'shadow-tesla'
        };
      default:
        return {
          bg: 'bg-tesla-primary hover:bg-tesla-red-hover',
          text: 'text-white',
          border: 'border-tesla-red-primary',
          shadow: 'shadow-tesla'
        };
    }
  };

  const styles = getVariantStyles();

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${styles.bg} ${styles.text}
        rounded-lg p-3 shadow-md ${styles.shadow}
        border ${styles.border}
        transition-all duration-300 ease-in-out
        transform hover:-translate-y-1 hover:shadow-tesla-lg
        focus:outline-none focus:ring-2 focus:ring-tesla-red-primary focus:ring-opacity-50
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        w-full text-left font-tesla
        ${className}
      `}
    >
      <div className="flex items-center space-x-3">
        {/* Icon */}
        <div className="bg-white bg-opacity-20 rounded-md p-1.5 flex-shrink-0">
          <Icon className="w-4 h-4" />
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm mb-0.5 truncate">{title}</h3>
          <p className="text-xs opacity-80 leading-tight line-clamp-1">
            {description}
          </p>
        </div>
        
        {/* Arrow indicator */}
        <div className="flex-shrink-0 opacity-60">
          <svg 
            className="w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </div>
      </div>
    </button>
  );
};

export default QuickActionButton;