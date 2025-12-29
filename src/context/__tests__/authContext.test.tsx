import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import { AuthProvider, AuthContext } from '../authContext';
import { AuthService } from '../../services/authService';
import { useContext } from 'react';
import type { LoginCredentials, UserInfo } from '../../types';

// Mock AuthService
vi.mock('../../services/authService');

const mockAuthService = vi.mocked(AuthService);

// Test component to access context
const TestComponent = () => {
  const context = useContext(AuthContext);
  if (!context) return <div>No context</div>;
  
  const { state, login, logout, updateUser } = context;
  
  return (
    <div>
      <div data-testid="loading">{state.loading.toString()}</div>
      <div data-testid="authenticated">{state.isAuthenticated.toString()}</div>
      <div data-testid="user-name">{state.user?.name || 'No user'}</div>
      <div data-testid="token">{state.token || 'No token'}</div>
      <button onClick={() => login({ email: 'test@tesla.com', password: 'password' })}>
        Login
      </button>
      <button onClick={logout}>Logout</button>
      <button onClick={() => updateUser({ 
        id: '1', 
        name: 'Updated User', 
        email: 'updated@tesla.com', 
        isVerified: true,
        balances: { whatsapp: 0, deposit: 0, cashback: 0, account: 0, netEarnings: 0 }
      })}>
        Update User
      </button>
    </div>
  );
};

describe('AuthContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset localStorage mocks
    mockAuthService.getToken.mockReturnValue(null);
    mockAuthService.getUserInfo.mockReturnValue(null);
  });

  it('should provide initial state with loading true', async () => {
    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Initially loading should be true
    expect(screen.getByTestId('loading')).toHaveTextContent('true');
    expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
    expect(screen.getByTestId('user-name')).toHaveTextContent('No user');
    expect(screen.getByTestId('token')).toHaveTextContent('No token');

    // Wait for loading to complete
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });
  });

  it('should restore session from localStorage on mount', async () => {
    const mockUser: UserInfo = {
      id: '1',
      name: 'Tesla User',
      email: 'test@tesla.com',
      isVerified: true,
      balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
    };
    const mockToken = 'mock-token';

    mockAuthService.getToken.mockReturnValue(mockToken);
    mockAuthService.getUserInfo.mockReturnValue(mockUser);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
    expect(screen.getByTestId('user-name')).toHaveTextContent('Tesla User');
    expect(screen.getByTestId('token')).toHaveTextContent('mock-token');
  });

  it('should handle successful login', async () => {
    const mockUser: UserInfo = {
      id: '1',
      name: 'Tesla User',
      email: 'test@tesla.com',
      isVerified: true,
      balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
    };
    const mockToken = 'mock-token';

    mockAuthService.login.mockResolvedValue({
      token: mockToken,
      user: mockUser,
      expiresAt: new Date().toISOString()
    });

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Wait for initial loading to complete
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    // Trigger login
    await act(async () => {
      screen.getByText('Login').click();
    });

    await waitFor(() => {
      expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
    });

    expect(screen.getByTestId('user-name')).toHaveTextContent('Tesla User');
    expect(screen.getByTestId('token')).toHaveTextContent('mock-token');
    expect(mockAuthService.setToken).toHaveBeenCalledWith(mockToken);
    expect(mockAuthService.setUserInfo).toHaveBeenCalledWith(mockUser);
  });

  it('should handle login failure', async () => {
    const loginError = new Error('Invalid credentials');
    mockAuthService.login.mockRejectedValue(loginError);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Wait for initial loading to complete
    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    // Trigger login and expect it to throw
    let thrownError: Error | null = null;
    try {
      await act(async () => {
        screen.getByText('Login').click();
      });
    } catch (error) {
      thrownError = error as Error;
    }

    expect(thrownError).toBe(loginError);

    await waitFor(() => {
      expect(screen.getByTestId('loading')).toHaveTextContent('false');
    });

    expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
    expect(screen.getByTestId('user-name')).toHaveTextContent('No user');
    expect(screen.getByTestId('token')).toHaveTextContent('No token');
  });

  it('should handle logout', async () => {
    const mockUser: UserInfo = {
      id: '1',
      name: 'Tesla User',
      email: 'test@tesla.com',
      isVerified: true,
      balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
    };

    // Start with authenticated state
    mockAuthService.getToken.mockReturnValue('mock-token');
    mockAuthService.getUserInfo.mockReturnValue(mockUser);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Wait for session restoration
    await waitFor(() => {
      expect(screen.getByTestId('authenticated')).toHaveTextContent('true');
    });

    // Trigger logout
    act(() => {
      screen.getByText('Logout').click();
    });

    expect(screen.getByTestId('authenticated')).toHaveTextContent('false');
    expect(screen.getByTestId('user-name')).toHaveTextContent('No user');
    expect(screen.getByTestId('token')).toHaveTextContent('No token');
    expect(mockAuthService.logout).toHaveBeenCalled();
  });

  it('should handle user update', async () => {
    const initialUser: UserInfo = {
      id: '1',
      name: 'Tesla User',
      email: 'test@tesla.com',
      isVerified: true,
      balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
    };

    // Start with authenticated state
    mockAuthService.getToken.mockReturnValue('mock-token');
    mockAuthService.getUserInfo.mockReturnValue(initialUser);

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    // Wait for session restoration
    await waitFor(() => {
      expect(screen.getByTestId('user-name')).toHaveTextContent('Tesla User');
    });

    // Trigger user update
    act(() => {
      screen.getByText('Update User').click();
    });

    expect(screen.getByTestId('user-name')).toHaveTextContent('Updated User');
    expect(mockAuthService.setUserInfo).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Updated User',
        email: 'updated@tesla.com'
      })
    );
  });

  it('should throw error when used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    
    expect(() => {
      render(<TestComponent />);
    }).toThrow('useAuth must be used within an AuthProvider');
    
    consoleSpy.mockRestore();
  });
});