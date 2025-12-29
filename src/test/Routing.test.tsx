import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import React from 'react';
import App from '../App';

// ... imports ...

describe('Routing Integration', () => {
  // ... beforeEach ...

  it('restores navigation state from localStorage', async () => {
    // Set localStorage item directly
    localStorage.setItem('navigation-collapsed', 'true'); // 'true' means collapsed

    // Authenticated to see layout
    useAuthMock.mockImplementation(() => ({
      ...defaultAuthState,
      state: { 
        ...defaultAuthState.state, 
        isAuthenticated: true, 
        user: { id: '1', name: 'Test User', email: 'test@example.com', balances: {}, isVerified: true } 
      }
    }));

    // Mock window.innerWidth to be desktop size
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1200 });
    
    render(<App />);

    await waitFor(() => {
      // Sidebar should be collapsed (w-16)
      const sidebar = document.querySelector('aside');
      expect(sidebar).toBeInTheDocument();
      expect(sidebar).toHaveClass('w-16');
    });
    
    localStorage.clear();
  });
});

// Mock the Login page to simplify testing
vi.mock('../pages/Login', () => ({
  default: () => <div>Login Page</div>
}));

// Mock the Home page
vi.mock('../pages/Home', () => ({
  default: () => <div>Dashboard Home</div>
}));

// Mock the Profile page
vi.mock('../pages/Profile', () => ({
  default: () => <div>Profile Page</div>
}));

// Create a mock function for useAuth using vi.hoisted
const { useAuthMock } = vi.hoisted(() => {
  return { useAuthMock: vi.fn() };
});

vi.mock('../hooks/useAuth', () => ({
  useAuth: useAuthMock
}));

// Default auth state
const defaultAuthState = {
  state: {
    user: null,
    isAuthenticated: false,
    loading: false,
    token: null,
    error: null,
  },
  login: vi.fn(),
  logout: vi.fn(),
  register: vi.fn(),
  updateUser: vi.fn(),
  clearError: vi.fn(),
};

describe('Routing Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Default to unauthenticated
    useAuthMock.mockReturnValue(defaultAuthState);
    // Reset URL to root
    window.history.pushState({}, 'Home', '/');
  });

  it('redirects to login when accessing protected route unauthenticated', async () => {
    useAuthMock.mockReturnValue({
      ...defaultAuthState,
      state: { ...defaultAuthState.state, isAuthenticated: false, user: null }
    });

    render(<App />);

    // Should render Login page (because of redirect)
    await waitFor(() => {
        expect(screen.getByText('Login Page')).toBeInTheDocument();
    });
  });

  it('allows access to protected route when authenticated', async () => {
    useAuthMock.mockImplementation(() => ({
      ...defaultAuthState,
      state: { 
        ...defaultAuthState.state, 
        isAuthenticated: true, 
        user: { id: '1', name: 'Test User', email: 'test@example.com', balances: {}, isVerified: true } 
      }
    }));

    render(<App />);

    // Should render Dashboard Home
    await waitFor(() => {
      expect(screen.getByText('Dashboard Home')).toBeInTheDocument();
    });
  });

  it('redirects invalid routes to NotFound page', async () => {
    useAuthMock.mockReturnValue({
      ...defaultAuthState,
      state: { 
        ...defaultAuthState.state, 
        isAuthenticated: true, 
        user: { id: '1', name: 'Test User', email: 'test@example.com', balances: {}, isVerified: true } 
      }
    });

    // Since App uses BrowserRouter, we can't easily inject initial entry here without refactoring App to accept Router.
    // However, we can use window.history.pushState to simulate URL change before render
    window.history.pushState({}, 'Test Page', '/invalid-route-123');

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText(/Page Not Found/i)).toBeInTheDocument();
    });
  });
});
