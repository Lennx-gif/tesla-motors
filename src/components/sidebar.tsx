
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useNavigation } from '../context/NavigationContext';
import { useAuth } from '../hooks/useAuth';
import { NAVIGATION_ITEMS, NAVIGATION_GROUPS } from '../constants/navigation';
import NavigationGroup from './NavigationGroup';
import type { NavigationItem } from '../types';
import { TeslaTLogo } from './TeslaLogo';

/**
 * Main sidebar navigation component with enhanced responsive behavior
 * Implements collapsible navigation with grouped items and mobile-first design
 * Requirements: 1.2, 1.3, 2.1, 2.2, 4.1, 4.2, 4.5
 */
const Sidebar: React.FC = () => {
  const { isCollapsed, isMobile, isTablet, setCollapsed } = useNavigation();
  const { state, logout } = useAuth();
  const { user } = state;
  const location = useLocation();
  const navigate = useNavigate();

  // Group navigation items by their group property
  const groupedItems = React.useMemo(() => {
    const groups: Record<string, NavigationItem[]> = {};
    
    NAVIGATION_ITEMS.forEach(item => {
      const groupKey = item.group || 'OTHER';
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
    });
    
    return groups;
  }, []);

  // Handle navigation item click with mobile auto-close
  const handleItemClick = (item: NavigationItem) => {
    if (item.id === 'logout') {
      logout();
      return;
    }
    
    navigate(item.path);
    
    // Auto-close sidebar on mobile after navigation (Requirement 4.1)
    if (isMobile) {
      setCollapsed(true);
    }
  };

  // Handle overlay click to close sidebar on mobile
  const handleOverlayClick = () => {
    if (isMobile) {
      setCollapsed(true);
    }
  };

  // Don't render if user is not authenticated
  if (!user) {
    return null;
  }

  return (
    <>
      {/* Mobile overlay with improved touch handling */}
      {isMobile && !isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={handleOverlayClick}
          onTouchStart={handleOverlayClick}
        />
      )}
      
      {/* Sidebar with enhanced responsive behavior */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full
          bg-tesla-dark
          border-r border-tesla-gray-700
          transition-all duration-300 ease-in-out
          ${isCollapsed 
            ? 'w-16' 
            : isMobile 
              ? 'w-64' 
              : isTablet 
                ? 'w-64' 
                : 'w-72'
          }
          ${isMobile && isCollapsed 
            ? '-translate-x-full' 
            : 'translate-x-0'
          }
          ${isMobile ? 'shadow-tesla-xl' : 'shadow-tesla-lg'}
        `}
      >
        {/* Sidebar Header with responsive sizing */}
        <div className="flex items-center justify-center h-12 border-b border-tesla-gray-700">
          {!isCollapsed ? (
            <div className="flex items-center space-x-2 px-4">
              <div className="w-8 h-8 text-tesla-red-600 flex items-center justify-center">
                <TeslaTLogo className="w-full h-full" />
              </div>
              <span className="text-white font-semibold text-base truncate font-tesla">
                Tesla Dashboard
              </span>
            </div>
          ) : (
            <div className="w-8 h-8 text-tesla-red-600 flex items-center justify-center">
              <TeslaTLogo className="w-full h-full" />
            </div>
          )}
        </div>

        {/* Navigation Content with improved scrolling */}
        <div className="flex-1 overflow-y-auto py-2 tesla-scrollbar">
          {/* User Info Section - responsive design */}
          {!isCollapsed && user && (
            <div className="px-3 mb-3">
              <div className="tesla-card p-2">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-tesla-secondary rounded-full flex items-center justify-center flex-shrink-0 shadow-tesla">
                    <span className="text-white font-semibold text-xs">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium text-sm truncate font-tesla">
                      {user.name}
                    </p>
                    <p className="text-tesla-gray-400 text-[10px] truncate">
                      {user.email}
                    </p>
                    {user.isVerified && (
                      <span className="tesla-badge tesla-badge-success mt-0.5 text-[10px] px-1.5 py-0.5">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Groups with enhanced touch targets */}
          <nav className="px-2 sm:px-3">
            {Object.entries(NAVIGATION_GROUPS).map(([groupKey, groupTitle]) => {
              const items = groupedItems[groupKey] || [];
              return (
                <NavigationGroup
                  key={groupKey}
                  title={groupTitle}
                  items={items}
                  isCollapsed={isCollapsed}
                  currentPath={location.pathname}
                  onItemClick={handleItemClick}
                />
              );
            })}
          </nav>
        </div>

        {/* Footer - responsive visibility */}
        {!isCollapsed && (
          <div className="border-t border-tesla-gray-700 p-3 sm:p-4">
            <div className="text-center">
              <p className="text-tesla-gray-400 text-xs font-tesla">
                © 2024 Tesla Motors
              </p>
              <p className="text-tesla-gray-500 text-xs mt-1 hidden sm:block">
                Dashboard v1.0
              </p>
            </div>
          </div>
        )}
      </aside>
    </>
  );
};

export default Sidebar;