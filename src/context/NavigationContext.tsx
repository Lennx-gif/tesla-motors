import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface NavigationContextType {
  isCollapsed: boolean;
  toggleNavigation: () => void;
  setCollapsed: (collapsed: boolean) => void;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  screenSize: 'mobile' | 'tablet' | 'desktop';
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

interface NavigationProviderProps {
  children: ReactNode;
}

/**
 * Navigation context provider that manages sidebar state
 * Handles responsive behavior and state persistence with mobile-first approach
 * Requirements: 4.1, 4.2, 4.5
 */
export const NavigationProvider: React.FC<NavigationProviderProps> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(true); // Mobile-first: start collapsed
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [screenSize, setScreenSize] = useState<'mobile' | 'tablet' | 'desktop'>('mobile');

  // Enhanced responsive breakpoint detection
  useEffect(() => {
    const checkScreenSize = () => {
      const width = window.innerWidth;
      
      // Define breakpoints matching Tailwind config
      const mobile = width < 768;
      const tablet = width >= 768 && width < 1024;
      const desktop = width >= 1024;
      
      setIsMobile(mobile);
      setIsTablet(tablet);
      setIsDesktop(desktop);
      
      // Set screen size for easier conditional rendering
      if (mobile) {
        setScreenSize('mobile');
      } else if (tablet) {
        setScreenSize('tablet');
      } else {
        setScreenSize('desktop');
      }
      
      // Mobile-first navigation behavior (Requirement 4.1)
      if (mobile) {
        // Always collapse on mobile for better UX
        setIsCollapsed(true);
      } else if (desktop) {
        // Restore saved state on desktop, default to expanded
        const savedState = localStorage.getItem('navigation-collapsed');
        if (savedState !== null) {
          setIsCollapsed(JSON.parse(savedState));
        } else {
          setIsCollapsed(false); // Default to expanded on desktop
        }
      }
      // Tablet behavior: keep current state but don't auto-expand
    };

    // Check on mount
    checkScreenSize();

    // Listen for resize events with debouncing
    let timeoutId: NodeJS.Timeout;
    const debouncedCheck = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(checkScreenSize, 150);
    };

    window.addEventListener('resize', debouncedCheck);
    return () => {
      window.removeEventListener('resize', debouncedCheck);
      clearTimeout(timeoutId);
    };
  }, []);

  // Persist navigation state to localStorage (only for desktop)
  useEffect(() => {
    if (isDesktop) {
      localStorage.setItem('navigation-collapsed', JSON.stringify(isCollapsed));
    }
  }, [isCollapsed, isDesktop]);

  const toggleNavigation = () => {
    setIsCollapsed(prev => !prev);
  };

  const setCollapsed = (collapsed: boolean) => {
    setIsCollapsed(collapsed);
  };

  const value: NavigationContextType = {
    isCollapsed,
    toggleNavigation,
    setCollapsed,
    isMobile,
    isTablet,
    isDesktop,
    screenSize,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

/**
 * Hook to use navigation context
 */
export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};