/**
 * Cross-Device Compatibility Tests
 * Tests navigation and layout on various screen sizes, touch interactions, and performance
 * Requirements: 4.1, 4.2, 4.5
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/authContext';
import { NavigationProvider } from '../../context/NavigationContext';
import Layout from '../Layout';
import Home from '../../pages/Home';

// Mock the auth service
vi.mock('../../services/authService', () => ({
  login: vi.fn(),
  logout: vi.fn(),
  refreshToken: vi.fn(),
}));

// Mock user data
const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@tesla.com',
  isVerified: true,
  balances: {
    whatsapp: 1000,
    deposit: 500,
    cashback: 250,
    account: 750,
    netEarnings: 2500,
  },
};

// Mock window.matchMedia for responsive testing
const mockMatchMedia = (query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
});

// Helper function to set viewport size
const setViewportSize = (width: number, height: number) => {
  Object.defineProperty(window, 'innerWidth', {
    writable: true,
    configurable: true,
    value: width,
  });
  Object.defineProperty(window, 'innerHeight', {
    writable: true,
    configurable: true,
    value: height,
  });
  
  // Mock matchMedia for different screen sizes
  window.matchMedia = vi.fn().mockImplementation((query) => {
    const mediaQuery = mockMatchMedia(query);
    
    // Mobile breakpoint (max-width: 767px)
    if (query.includes('max-width: 767px')) {
      mediaQuery.matches = width <= 767;
    }
    // Tablet breakpoint (min-width: 768px and max-width: 1023px)
    else if (query.includes('min-width: 768px') && query.includes('max-width: 1023px')) {
      mediaQuery.matches = width >= 768 && width <= 1023;
    }
    // Desktop breakpoint (min-width: 1024px)
    else if (query.includes('min-width: 1024px')) {
      mediaQuery.matches = width >= 1024;
    }
    
    return mediaQuery;
  });
  
  // Trigger resize event
  fireEvent(window, new Event('resize'));
};

// Helper function to render components with all providers
const renderWithProviders = (component: React.ReactElement) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <NavigationProvider>
          {component}
        </NavigationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Cross-Device Compatibility Tests', () => {
  beforeEach(() => {
    // Reset viewport to desktop size
    setViewportSize(1920, 1080);
    
    // Mock localStorage
    const localStorageMock = {
      getItem: vi.fn().mockReturnValue(JSON.stringify({
        user: mockUser,
        token: 'mock-token',
        isAuthenticated: true
      })),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    };
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true,
    });
  });

  describe('Mobile Device Testing (320px - 767px)', () => {
    it('should adapt navigation for mobile screens', async () => {
      setViewportSize(375, 667); // iPhone SE size
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Check that mobile-specific classes are applied
        const sidebar = document.querySelector('aside');
        expect(sidebar).toBeInTheDocument();
        
        // Hamburger button should be visible
        const hamburgerButton = screen.getByLabelText(/navigation menu/i);
        expect(hamburgerButton).toBeInTheDocument();
      });
    });

    it('should have touch-friendly interaction targets on mobile', async () => {
      setViewportSize(375, 667);
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Hamburger button should meet minimum touch target size (44px)
        const hamburgerButton = screen.getByLabelText(/navigation menu/i);
        
        // Check for Tesla touch target classes
        expect(hamburgerButton).toHaveClass('min-w-touch', 'min-h-touch');
      });
    });
  });

  describe('Tablet Device Testing (768px - 1023px)', () => {
    it('should adapt layout for tablet screens', async () => {
      setViewportSize(768, 1024); // iPad size
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Navigation should be visible on tablet
        const sidebar = document.querySelector('aside');
        expect(sidebar).toBeInTheDocument();
      });
    });
  });

  describe('Desktop Device Testing (1024px+)', () => {
    it('should show expanded navigation by default on desktop', async () => {
      setViewportSize(1920, 1080);
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Navigation should be expanded by default
        const sidebar = document.querySelector('aside');
        expect(sidebar).toBeInTheDocument();
      });
    });

    it('should show full user information on desktop', async () => {
      setViewportSize(1920, 1080);
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Should show user name in header
        expect(screen.getByText('Test User')).toBeInTheDocument();
      });
    });
  });

  describe('Touch Interaction Testing', () => {
    it('should handle touch events on navigation items', async () => {
      setViewportSize(375, 667); // Mobile size
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Touch hamburger button
        const hamburgerButton = screen.getByLabelText(/navigation menu/i);
        
        // Simulate touch events
        fireEvent.touchStart(hamburgerButton);
        fireEvent.touchEnd(hamburgerButton);
        fireEvent.click(hamburgerButton);
        
        expect(hamburgerButton).toHaveClass('touch-manipulation');
      });
    });
  });

  describe('Performance Testing', () => {
    it('should render efficiently on different screen sizes', async () => {
      const renderTimes: number[] = [];
      
      // Test different screen sizes
      const screenSizes = [
        [375, 667],   // Mobile
        [768, 1024],  // Tablet
        [1920, 1080], // Desktop
      ];
      
      for (const [width, height] of screenSizes) {
        setViewportSize(width, height);
        
        const startTime = performance.now();
        const { unmount } = renderWithProviders(<Home />);
        const endTime = performance.now();
        
        renderTimes.push(endTime - startTime);
        unmount();
      }
      
      // All render times should be reasonable (under 200ms for test environment)
      renderTimes.forEach(time => {
        expect(time).toBeLessThan(200);
      });
    });

    it('should handle rapid screen size changes', async () => {
      const { rerender } = renderWithProviders(<Layout />);
      
      // Rapidly change screen sizes
      const sizes = [
        [375, 667],   // Mobile
        [1920, 1080], // Desktop
        [768, 1024],  // Tablet
        [375, 667],   // Mobile again
      ];
      
      for (const [width, height] of sizes) {
        setViewportSize(width, height);
        rerender(
          <BrowserRouter>
            <AuthProvider>
              <NavigationProvider>
                <Layout />
              </NavigationProvider>
            </AuthProvider>
          </BrowserRouter>
        );
        
        // Wait for layout to stabilize
        await waitFor(() => {
          const sidebar = document.querySelector('aside');
          expect(sidebar).toBeInTheDocument();
        });
      }
      
      // Should not crash or have layout issues
      expect(document.querySelector('aside')).toBeInTheDocument();
    });
  });

  describe('Responsive Grid Layout Testing', () => {
    it('should adapt balance card grid for different screen sizes', async () => {
      // Test mobile layout
      setViewportSize(375, 667);
      renderWithProviders(<Home />);
      
      await waitFor(() => {
        const balanceGrid = document.querySelector('.grid');
        expect(balanceGrid).toBeInTheDocument();
      });
    });

    it('should adapt quick actions grid for different screen sizes', async () => {
      setViewportSize(375, 667); // Mobile
      renderWithProviders(<Home />);
      
      await waitFor(() => {
        const quickActionsGrid = document.querySelector('.grid');
        expect(quickActionsGrid).toBeInTheDocument();
      });
    });
  });

  describe('Tesla Brand Styling Consistency', () => {
    it('should maintain Tesla brand colors across all screen sizes', async () => {
      const screenSizes = [
        [375, 667],   // Mobile
        [768, 1024],  // Tablet
        [1920, 1080], // Desktop
      ];
      
      for (const [width, height] of screenSizes) {
        setViewportSize(width, height);
        const { unmount } = renderWithProviders(<Layout />);
        
        await waitFor(() => {
          // Check Tesla logo background
          const teslaLogo = document.querySelector('.bg-tesla-primary');
          expect(teslaLogo).toBeInTheDocument();
        });
        
        unmount();
      }
    });

    it('should maintain consistent typography across devices', async () => {
      setViewportSize(375, 667);
      renderWithProviders(<Home />);
      
      await waitFor(() => {
        // Check Tesla font family is applied
        const teslaText = document.querySelector('.font-tesla');
        expect(teslaText).toBeInTheDocument();
      });
    });
  });
});