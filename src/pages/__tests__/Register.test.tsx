import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Register } from '../Register';
import { BrowserRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach } from 'vitest';
import { useAuth } from '../../hooks/useAuth';

// Mock useAuth hook
vi.mock('../../hooks/useAuth', () => ({
  useAuth: vi.fn(),
}));

describe('Register Component', () => {
  const mockRegister = vi.fn();
  const mockState = {
    loading: false,
    error: null,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useAuth as any).mockReturnValue({
      register: mockRegister,
      state: mockState,
    });
  });

  const renderRegister = () => {
    return {
      user: userEvent.setup(),
      ...render(
        <BrowserRouter>
          <Register />
        </BrowserRouter>
      ),
    };
  };

  it('renders registration form correctly', () => {
    renderRegister();
    expect(screen.getByRole('heading', { name: 'Create Account' })).toBeInTheDocument();
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm Password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Create Account/i })).toBeInTheDocument();
  });

  it('shows validation errors for empty fields', async () => {
    const { user } = renderRegister();
    
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(await screen.findByText('Email is required')).toBeInTheDocument();
    expect(await screen.findByText('Password is required')).toBeInTheDocument();
  });

  it('shows validation error for invalid email', async () => {
    const { user } = renderRegister();
    
    await user.type(screen.getByLabelText(/Email Address/i), 'invalid-email');
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
  });

  it('shows validation error for short password', async () => {
    const { user } = renderRegister();
    
    await user.type(screen.getByLabelText(/^Password$/i), '123');
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(await screen.findByText('Password must be at least 6 characters')).toBeInTheDocument();
  });

  it('shows validation error for password mismatch', async () => {
    const { user } = renderRegister();
    
    await user.type(screen.getByLabelText(/^Password$/i), 'password123');
    await user.type(screen.getByLabelText(/Confirm Password/i), 'password456');
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument();
  });

  it('calls register function with correct data when form is valid', async () => {
    const { user } = renderRegister();
    
    await user.type(screen.getByLabelText(/Full Name/i), 'John Doe');
    await user.type(screen.getByLabelText(/Email Address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/^Password$/i), 'password123');
    await user.type(screen.getByLabelText(/Confirm Password/i), 'password123');
    
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      });
    });
  });

  it('displays error message when registration fails', async () => {
    mockRegister.mockRejectedValue(new Error('Registration failed'));
    const { user } = renderRegister();
    
    await user.type(screen.getByLabelText(/Full Name/i), 'John Doe');
    await user.type(screen.getByLabelText(/Email Address/i), 'john@example.com');
    await user.type(screen.getByLabelText(/^Password$/i), 'password123');
    await user.type(screen.getByLabelText(/Confirm Password/i), 'password123');
    
    await user.click(screen.getByRole('button', { name: /Create Account/i }));

    expect(await screen.findByText('Registration failed')).toBeInTheDocument();
  });

  it('disables submit button while loading', () => {
    (useAuth as any).mockReturnValue({
      register: mockRegister,
      state: { ...mockState, loading: true },
    });
    
    renderRegister();
    
    expect(screen.getByRole('button', { name: /Creating Account.../i })).toBeDisabled();
  });
});
