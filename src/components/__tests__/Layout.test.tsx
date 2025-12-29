import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Layout from '../Layout';
import { AuthProvider } from '../../context/authContext';
import { NavigationProvider } from '../../context/NavigationContext';
import type { UserInfo } from '../../types';

// Mock the auth hook
const mockAuthState = {
  isAuthenticated: true,
  user: {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    isVerified: true,
    balances: {
      whatsapp: 1000,
      deposit: 500,
      cashback: 250,
      account: 750,
      netEarnings: 2500
    }
  } as UserInfo,
  token: 'mock-token',
  loading: false
};

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    state: mockAuthState
  })
}));

// Mock the navigation hook
const mockNavigationState = {
  isCollapsed: false,
  toggleNavigation: vi.fn(),
  setCollapsed: vi.fn(),
  isMobile: false
};

vi.mock('../../context/NavigationContext', () => ({
  NavigationProvider: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  useNavigation: () => mockNavigationState
}));

// Mock the sidebar component
vi.mock('../sidebar', () => ({
  default: () => <div data-testid="sidebar">Sidebar</div>
}));

const renderLayout = () => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        <NavigationProvider>
          <Layout />
        </NavigationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Layout Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render layout with header, sidebar, and footer when authenticated', () => {
    renderLayout();

    // Check for header elements
    expect(screen.getByText('Tesla Motors')).toBeInTheDocument();
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();

    // Check for sidebar
    expect(screen.getByTestId('sidebar')).toBeInTheDocument();

    // Check for footer
    expect(screen.getByText('© 2024 Tesla Motors. All rights reserved.')).toBeInTheDocument();
    expect(screen.getByText('Dashboard v1.0 - Powered by Tesla Technology')).toBeInTheDocument();
  });

  it('should display verified badge when user is verified', () => {
    renderLayout();

    expect(screen.getByText('✓ Verified')).toBeInTheDocument();
  });

  it('should call toggleNavigation when hamburger button is clicked', () => {
    renderLayout();

    const hamburgerButtons = screen.getAllByRole('button', { name: /navigation menu/i });
    fireEvent.click(hamburgerButtons[0]);

    expect(mockNavigationState.toggleNavigation).toHaveBeenCalledTimes(1);
  });

  it('should adapt layout based on navigation state', () => {
    // Test with collapsed navigation
    const mockCollapsedState = {
      ...mockNavigationState,
      isCollapsed: true
    };

    vi.mocked(mockNavigationState).isCollapsed = true;

    renderLayout();

    // The main content area should have different margin when collapsed
    const mainContent = screen.getByRole('main').parentElement;
    expect(mainContent).toHaveClass('ml-0', 'md:ml-16');
  });

  it('should show mobile user avatar on small screens', () => {
    renderLayout();

    // Check for mobile avatar (should be present but hidden on desktop)
    const mobileAvatars = screen.getAllByText('J'); // First letter of John
    expect(mobileAvatars.length).toBeGreaterThan(0);
  });

  it('should render Tesla logo with proper styling', () => {
    renderLayout();

    const teslaLogos = screen.getAllByText('T');
    expect(teslaLogos.length).toBeGreaterThan(0);
    
    // Check that at least one logo has the proper gradient background
    const logoElement = teslaLogos[0].parentElement;
    expect(logoElement).toHaveClass('bg-gradient-to-r', 'from-red-600', 'to-red-700');
  });
});