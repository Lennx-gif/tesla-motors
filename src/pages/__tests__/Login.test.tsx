import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Login } from '../Login';
import { AuthContext } from '../../context/authContext';
import type { AuthState, UserInfo } from '../../types';

// Mock auth context
const mockLogin = vi.fn();
const mockLogout = vi.fn();
const mockUpdateUser = vi.fn();

const createMockAuthContext = (state: Partial<AuthState> = {}) => ({
  state: {
    isAuthenticated: false,
    user: null,
    token: null,
    loading: false,
    ...state,
  },
  login: mockLogin,
  logout: mockLogout,
  updateUser: mockUpdateUser,
});

const renderWithAuthContext = (authState: Partial<AuthState> = {}) => {
  const mockContext = createMockAuthContext(authState);
  
  return render(
    <AuthContext.Provider value={mockContext}>
      <Login />
    </AuthContext.Provider>
  );
};

describe('Login Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render login form with all required fields', () => {
    renderWithAuthContext();

    expect(screen.getByText('Tesla Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Sign in to your account')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  it('should show validation errors for empty fields', async () => {
    const user = userEvent.setup();
    renderWithAuthContext();

    const submitButton = screen.getByRole('button', { name: 'Sign In' });
    await user.click(submitButton);

    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('should show validation error for invalid email format', async () => {
    const user = userEvent.setup();
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    await user.type(emailInput, 'invalid-email');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
    });
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('should show validation error for short password', async () => {
    const user = userEvent.setup();
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    await user.type(emailInput, 'test@tesla.com');
    await user.type(passwordInput, '123');
    await user.click(submitButton);

    expect(screen.getByText('Password must be at least 6 characters')).toBeInTheDocument();
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('should clear field errors when user starts typing', async () => {
    const user = userEvent.setup();
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    // Trigger validation error
    await user.click(submitButton);
    expect(screen.getByText('Email is required')).toBeInTheDocument();

    // Start typing to clear error
    await user.type(emailInput, 'test');
    expect(screen.queryByText('Email is required')).not.toBeInTheDocument();
  });

  it('should toggle password visibility', async () => {
    const user = userEvent.setup();
    renderWithAuthContext();

    const passwordInput = screen.getByLabelText('Password');
    const toggleButton = screen.getByRole('button', { name: '' }); // Password toggle button

    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(toggleButton);
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('should call login with correct credentials on valid form submission', async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValue(undefined);
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    await user.type(emailInput, 'test@tesla.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    expect(mockLogin).toHaveBeenCalledWith({
      email: 'test@tesla.com',
      password: 'password123',
    });
  });

  it('should show loading state during login', async () => {
    const user = userEvent.setup();
    renderWithAuthContext({ loading: true });

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Signing In...' });

    expect(submitButton).toBeDisabled();
    expect(emailInput).toBeDisabled();
    expect(passwordInput).toBeDisabled();
    expect(screen.getByText('Signing In...')).toBeInTheDocument();
  });

  it('should show error message on login failure', async () => {
    const user = userEvent.setup();
    const errorMessage = 'Invalid credentials';
    mockLogin.mockRejectedValue(new Error(errorMessage));
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    await user.type(emailInput, 'test@tesla.com');
    await user.type(passwordInput, 'wrongpassword');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  it('should handle generic error message for non-Error objects', async () => {
    const user = userEvent.setup();
    mockLogin.mockRejectedValue('String error');
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');
    const submitButton = screen.getByRole('button', { name: 'Sign In' });

    await user.type(emailInput, 'test@tesla.com');
    await user.type(passwordInput, 'password123');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Login failed. Please try again.')).toBeInTheDocument();
    });
  });

  it('should prevent form submission when already loading', async () => {
    const user = userEvent.setup();
    renderWithAuthContext({ loading: true });

    const submitButton = screen.getByRole('button', { name: 'Signing In...' });
    
    await user.click(submitButton);
    
    expect(mockLogin).not.toHaveBeenCalled();
  });

  it('should have proper form accessibility', () => {
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');

    expect(emailInput).toHaveAttribute('type', 'email');
    expect(emailInput).toHaveAttribute('id', 'email');
    expect(passwordInput).toHaveAttribute('type', 'password');
    expect(passwordInput).toHaveAttribute('id', 'password');
  });

  it('should display Tesla branding elements', () => {
    renderWithAuthContext();

    expect(screen.getByText('T')).toBeInTheDocument(); // Tesla logo
    expect(screen.getByText('Tesla Dashboard')).toBeInTheDocument();
    expect(screen.getByText('© 2024 Tesla Motors. All rights reserved.')).toBeInTheDocument();
  });

  it('should handle form submission with Enter key', async () => {
    const user = userEvent.setup();
    mockLogin.mockResolvedValue(undefined);
    renderWithAuthContext();

    const emailInput = screen.getByLabelText('Email Address');
    const passwordInput = screen.getByLabelText('Password');

    await user.type(emailInput, 'test@tesla.com');
    await user.type(passwordInput, 'password123');
    await user.keyboard('{Enter}');

    expect(mockLogin).toHaveBeenCalledWith({
      email: 'test@tesla.com',
      password: 'password123',
    });
  });
});