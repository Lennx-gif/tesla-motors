import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Home from '../Home';
import type { UserInfo } from '../../types';

// Mock the auth hook
const mockUser: UserInfo = {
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
};

const mockUpdateUser = vi.fn();

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    state: {
      isAuthenticated: true,
      user: mockUser,
      token: 'mock-token',
      loading: false
    },
    updateUser: mockUpdateUser
  })
}));

// Mock react-router-dom navigate
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate
  };
});

const renderHome = () => {
  return render(
    <BrowserRouter>
      <Home />
    </BrowserRouter>
  );
};

describe('Home Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render welcome message with user name', () => {
    renderHome();

    expect(screen.getByText('Welcome back, John Doe!')).toBeInTheDocument();
    expect(screen.getByText("Here's your Tesla Dashboard overview")).toBeInTheDocument();
  });

  it('should display verified account badge when user is verified', () => {
    renderHome();

    expect(screen.getByText('✓ Verified Account')).toBeInTheDocument();
  });

  it('should render all balance cards with correct amounts', () => {
    renderHome();

    expect(screen.getByText('WhatsApp Balance')).toBeInTheDocument();
    expect(screen.getByText('$1,000.00')).toBeInTheDocument();
    
    expect(screen.getByText('Deposit Balance')).toBeInTheDocument();
    expect(screen.getByText('$500.00')).toBeInTheDocument();
    
    expect(screen.getByText('Cashback Balance')).toBeInTheDocument();
    expect(screen.getByText('$250.00')).toBeInTheDocument();
    
    expect(screen.getByText('Account Balance')).toBeInTheDocument();
    expect(screen.getByText('$750.00')).toBeInTheDocument();
    
    expect(screen.getByText('Net Earnings')).toBeInTheDocument();
    expect(screen.getByText('$2,500.00')).toBeInTheDocument();
  });

  it('should render quick action buttons', () => {
    renderHome();

    expect(screen.getByText('Cashout')).toBeInTheDocument();
    expect(screen.getByText('View Details')).toBeInTheDocument();
    expect(screen.getByText('Make Deposit')).toBeInTheDocument();
    expect(screen.getByText('Manage Users')).toBeInTheDocument();
    expect(screen.getByText('Download App')).toBeInTheDocument();
    expect(screen.getByText('Account Settings')).toBeInTheDocument();
  });

  it('should navigate to correct pages when quick action buttons are clicked', () => {
    renderHome();

    // Test cashout navigation
    fireEvent.click(screen.getByText('Cashout'));
    expect(mockNavigate).toHaveBeenCalledWith('/cashout');

    // Test deposit navigation
    fireEvent.click(screen.getByText('Make Deposit'));
    expect(mockNavigate).toHaveBeenCalledWith('/deposit');

    // Test profile navigation
    fireEvent.click(screen.getByText('View Details'));
    expect(mockNavigate).toHaveBeenCalledWith('/profile');
  });

  it('should display account summary with calculated totals', () => {
    renderHome();

    // Total balance should be sum of all balances except net earnings
    const expectedTotal = 1000 + 500 + 250 + 750; // 2500
    expect(screen.getByText('$2,500.00')).toBeInTheDocument();
    
    // Net earnings should be displayed separately
    expect(screen.getByText('Net Earnings')).toBeInTheDocument();
    
    // Account status should show verified
    expect(screen.getByText('Verified')).toBeInTheDocument();
  });

  it('should handle refresh button click', async () => {
    renderHome();

    const refreshButton = screen.getByText('Refresh');
    fireEvent.click(refreshButton);

    // Button should be disabled during refresh
    expect(refreshButton.closest('button')).toBeDisabled();

    // Wait for refresh to complete
    await waitFor(() => {
      expect(refreshButton.closest('button')).not.toBeDisabled();
    }, { timeout: 2000 });
  });

  it('should show loading state when user is not available', () => {
    // Mock no user state
    vi.mocked(vi.importActual('../../hooks/useAuth')).useAuth = () => ({
      state: {
        isAuthenticated: true,
        user: null,
        token: 'mock-token',
        loading: false
      },
      updateUser: mockUpdateUser
    });

    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );

    expect(screen.getByText('Loading dashboard...')).toBeInTheDocument();
  });

  it('should have proper responsive grid layout', () => {
    renderHome();

    // Check for grid classes on balance cards container
    const balanceCardsContainer = screen.getByText('WhatsApp Balance').closest('.grid');
    expect(balanceCardsContainer).toHaveClass(
      'grid-cols-1',
      'md:grid-cols-2',
      'lg:grid-cols-3',
      'xl:grid-cols-5'
    );

    // Check for grid classes on quick actions container
    const quickActionsContainer = screen.getByText('Cashout').closest('.grid');
    expect(quickActionsContainer).toHaveClass(
      'grid-cols-1',
      'md:grid-cols-2',
      'lg:grid-cols-3'
    );
  });
});