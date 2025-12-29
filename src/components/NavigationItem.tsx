import React from 'react';
import * as LucideIcons from 'lucide-react';
import type { NavigationItem } from '../types';

interface NavigationItemProps {
  item: NavigationItem;
  isActive: boolean;
  isCollapsed: boolean;
  onClick: () => void;
}

/**
 * Individual navigation item component with enhanced touch targets and mobile optimization
 * Supports both collapsed (icon-only) and expanded (icon + label) modes
 * Requirements: 2.1, 2.3, 2.4, 4.5
 */
const NavigationItemComponent: React.FC<NavigationItemProps> = ({
  item,
  isActive,
  isCollapsed,
  onClick,
}) => {
  // Dynamically get the icon component from Lucide React
  const IconComponent = (LucideIcons as any)[item.icon] || LucideIcons.Circle;

  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center rounded-lg
        transition-all duration-200 ease-in-out
        group relative
        ${isCollapsed 
          ? 'justify-center p-2 min-h-[40px] min-w-[40px]' 
          : 'justify-start space-x-3 px-3 py-1.5'
        }
        ${isActive
          ? 'bg-tesla-primary text-white shadow-tesla transform scale-105'
          : 'text-tesla-gray-300 hover:bg-tesla-gray-700 hover:text-white active:bg-tesla-gray-600'
        }
        focus:outline-none focus:ring-2 focus:ring-tesla-red-primary focus:ring-opacity-50
        touch-manipulation
      `}
      title={isCollapsed ? item.label : undefined}
      aria-label={item.label}
    >
      {/* Icon with responsive sizing */}
      <IconComponent 
        size={isCollapsed ? 18 : 16} 
        className={`
          flex-shrink-0
          ${isActive ? 'text-white' : 'text-tesla-gray-400 group-hover:text-white'}
          transition-colors duration-200
        `}
      />
      
      {/* Label - only show when not collapsed */}
      {!isCollapsed && (
        <span className="font-medium text-xs sm:text-sm truncate font-tesla">
          {item.label}
        </span>
      )}
      
      {/* Active indicator - enhanced for collapsed state */}
      {isCollapsed && isActive && (
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-white rounded-l-full" />
      )}
      
      {/* Tooltip for collapsed state - improved positioning */}
      {isCollapsed && (
        <div className="
          absolute left-full ml-3 px-3 py-2 bg-tesla-gray-900 text-white text-sm rounded-lg
          opacity-0 invisible group-hover:opacity-100 group-hover:visible
          transition-all duration-200 whitespace-nowrap z-50
          pointer-events-none shadow-tesla-lg border border-tesla-gray-700
          hidden md:block font-tesla
        ">
          {item.label}
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 
                         border-4 border-transparent border-r-tesla-gray-900" />
        </div>
      )}
    </button>
  );
};

export default NavigationItemComponent;