import React from 'react';
import type { NavigationItem } from '../types';
import NavigationItemComponent from './NavigationItem';

interface NavigationGroupProps {
  title: string;
  items: NavigationItem[];
  isCollapsed: boolean;
  currentPath: string;
  onItemClick: (item: NavigationItem) => void;
}

/**
 * Navigation group component that renders a group of navigation items
 * with appropriate visual separation and grouping
 */
const NavigationGroup: React.FC<NavigationGroupProps> = ({
  title,
  items,
  isCollapsed,
  currentPath,
  onItemClick,
}) => {
  if (items.length === 0) return null;

  return (
    <div className="mb-2">
      {/* Group title - only show when expanded */}
      {!isCollapsed && (
        <div className="px-4 mb-1">
          <h3 className="text-[10px] font-semibold text-tesla-gray-400 uppercase tracking-wider font-tesla">
            {title}
          </h3>
        </div>
      )}
      
      {/* Group items */}
      <div className="space-y-0.5">
        {items.map((item) => (
          <NavigationItemComponent
            key={item.id}
            item={item}
            isActive={currentPath === item.path}
            isCollapsed={isCollapsed}
            onClick={() => onItemClick(item)}
          />
        ))}
      </div>
      
      {/* Visual separator between groups - only show when expanded */}
      {!isCollapsed && (
        <div className="mt-2 mx-4 border-t border-tesla-gray-700" />
      )}
    </div>
  );
};

export default NavigationGroup;