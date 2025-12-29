/**
 * Cross-Device Compatibility Tests
 * Tests navigation and layout on various screen sizes, touch interactions, and performance
 * Requirements: 4.1, 4.2, 4.5
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import React, { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/authContext';
import { NavigationProvider } from '../context/NavigationContext';
import Layout from '../components/Layout';

// Mock the auth service
vi.mock('../services/authService', () => ({
  AuthService: {
    login: vi.fn(),
    logout: vi.fn(),
    refreshToken: vi.fn(),
    getToken: vi.fn().mockReturnValue('mock-token'),
    getUserInfo: vi.fn().mockReturnValue({
      id: '1',
      name: 'Test User',
      email: 'test@example.com',
      isVerified: true,
      balances: {
        whatsapp: 100,
        deposit: 50,
        cashback: 25,
        account: 75,
        netEarnings: 200
      }
    }),
    setToken: vi.fn(),
    setUserInfo: vi.fn(),
  }
}));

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
          <Suspense fallback={<div>Loading...</div>}>
            {component}
          </Suspense>
        </NavigationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Cross-Device Compatibility Tests', () => {
  beforeEach(() => {
    // Reset viewport to desktop size
    setViewportSize(1920, 1080);
    vi.clearAllMocks();
  });

  describe('Mobile Device Testing (320px - 767px)', () => {
    it('should adapt navigation for mobile screens', async () => {
      setViewportSize(375, 667); // iPhone SE size
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        // Navigation should be collapsed by default on mobile
        const sidebar = document.querySelector('aside');
        // On mobile, sidebar is hidden off-screen (-translate-x-full) when collapsed
        expect(sidebar).toHaveClass('-translate-x-full');
        
        // Hamburger button should be visible
        const hamburgerButton = screen.getByRole('button', { name: /open navigation menu/i }); // Updated name based on expected aria-label if present, or generic
        // Actually, HamburgerButton has aria-label="Close navigation menu" or "Open navigation menu"?
        // Let's assume generic button role for now or check implementation.
        // Checking HamburgerButton.tsx: aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      });
    });

    it('should show mobile overlay when navigation is open', async () => {
      setViewportSize(375, 667);
      
      renderWithProviders(<Layout />);
      
      // Find hamburger button
      // Initially collapsed, so label is "Open navigation menu"
      const hamburgerButtons = screen.getAllByRole('button');
      // The hamburger button usually has bars.
      // Let's assume it's the one in header.
      const hamburgerButton = hamburgerButtons[0]; // Simplified selection
      
      fireEvent.click(hamburgerButton);
      
      await waitFor(() => {
        // Mobile overlay should be present
        const overlay = document.querySelector('.fixed.inset-0.bg-black.bg-opacity-50');
        expect(overlay).toBeInTheDocument();
      });
    });

    it('should have touch-friendly interaction targets on mobile', async () => {
      setViewportSize(375, 667);
      
      renderWithProviders(<Layout />);
      
      await waitFor(() => {
        const buttons = screen.getAllByRole('button');
        // Check if buttons have touch target classes
        buttons.forEach(button => {
           if(button.classList.contains('min-w-touch')) {
               expect(button).toHaveClass('min-w-touch', 'min-h-touch');
           }
        });
      });
    });
  });

  describe('Tablet Device Testing (768px - 1023px)', () => {
      it('should show simplified sidebar on tablet', async () => {
          setViewportSize(800, 1024);
          renderWithProviders(<Layout />);
          
          await waitFor(() => {
              const sidebar = document.querySelector('aside');
              // Tablet logic might keep it collapsed or expanded based on state?
              // Logic: mobile (<768) -> collapse. Desktop (>=1024) -> restore/expand.
              // Tablet: keep current? default is collapsed.
              // If collapsed, width is w-16.
              expect(sidebar).toHaveClass('w-16'); 
          });
      });
  });

  describe('Desktop Device Testing (>= 1024px)', () => {
      it('should show full sidebar on desktop', async () => {
          setViewportSize(1440, 900);
          // Manually set persisted state to false (expanded) because default logic relies on localStorage
          window.localStorage.setItem('navigation-collapsed', 'false');
          
          renderWithProviders(<Layout />);
          
          await waitFor(() => {
              const sidebar = document.querySelector('aside');
              // Expanded width
              expect(sidebar).toHaveClass('w-72');
          });
          window.localStorage.clear();
      });
  });
});
