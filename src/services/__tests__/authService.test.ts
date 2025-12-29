import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AuthService } from '../authService';
import type { LoginCredentials } from '../../types';

// Mock fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('AuthService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  describe('Token Management', () => {
    it('should store and retrieve token', () => {
      const token = 'test-token';
      
      AuthService.setToken(token);
      expect(AuthService.getToken()).toBe(token);
    });

    it('should store and retrieve refresh token', () => {
      const refreshToken = 'test-refresh-token';
      
      AuthService.setRefreshToken(refreshToken);
      expect(AuthService.getRefreshToken()).toBe(refreshToken);
    });

    it('should return null for non-existent token', () => {
      expect(AuthService.getToken()).toBeNull();
      expect(AuthService.getRefreshToken()).toBeNull();
    });

    it('should clear all tokens on logout', () => {
      AuthService.setToken('test-token');
      AuthService.setRefreshToken('test-refresh-token');
      
      AuthService.logout();
      
      expect(AuthService.getToken()).toBeNull();
      expect(AuthService.getRefreshToken()).toBeNull();
    });
  });

  describe('User Info Management', () => {
    it('should store and retrieve user info', () => {
      const userInfo = {
        id: '1',
        name: 'Test User',
        email: 'test@tesla.com',
        isVerified: true,
        balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
      };
      
      AuthService.setUserInfo(userInfo);
      expect(AuthService.getUserInfo()).toEqual(userInfo);
    });

    it('should return null for non-existent user info', () => {
      expect(AuthService.getUserInfo()).toBeNull();
    });

    it('should clear user info on logout', () => {
      const userInfo = {
        id: '1',
        name: 'Test User',
        email: 'test@tesla.com',
        isVerified: true,
        balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
      };
      
      AuthService.setUserInfo(userInfo);
      AuthService.logout();
      
      expect(AuthService.getUserInfo()).toBeNull();
    });
  });

  describe('Authentication Status', () => {
    it('should return false when no token exists', () => {
      expect(AuthService.isAuthenticated()).toBe(false);
    });

    it('should return false for invalid token format', () => {
      AuthService.setToken('invalid-token');
      expect(AuthService.isAuthenticated()).toBe(false);
    });

    it('should return false for expired token', () => {
      // Create expired token (expired 1 hour ago)
      const expiredPayload = {
        sub: '1',
        email: 'test@tesla.com',
        exp: Math.floor(Date.now() / 1000) - 3600 // 1 hour ago
      };
      const expiredToken = `header.${btoa(JSON.stringify(expiredPayload))}.signature`;
      
      AuthService.setToken(expiredToken);
      expect(AuthService.isAuthenticated()).toBe(false);
    });

    it('should return true for valid token', () => {
      // Create valid token (expires in 1 hour)
      const validPayload = {
        sub: '1',
        email: 'test@tesla.com',
        exp: Math.floor(Date.now() / 1000) + 3600 // 1 hour from now
      };
      const validToken = `header.${btoa(JSON.stringify(validPayload))}.signature`;
      
      AuthService.setToken(validToken);
      expect(AuthService.isAuthenticated()).toBe(true);
    });
  });

  describe('Token Refresh Logic', () => {
    it('should return false for shouldRefreshToken when no token exists', () => {
      expect(AuthService.shouldRefreshToken()).toBe(false);
    });

    it('should return true when token expires within 5 minutes', () => {
      // Create token that expires in 2 minutes
      const soonToExpirePayload = {
        sub: '1',
        email: 'test@tesla.com',
        exp: Math.floor(Date.now() / 1000) + 120 // 2 minutes from now
      };
      const soonToExpireToken = `header.${btoa(JSON.stringify(soonToExpirePayload))}.signature`;
      
      AuthService.setToken(soonToExpireToken);
      expect(AuthService.shouldRefreshToken()).toBe(true);
    });

    it('should return false when token has plenty of time left', () => {
      // Create token that expires in 1 hour
      const validPayload = {
        sub: '1',
        email: 'test@tesla.com',
        exp: Math.floor(Date.now() / 1000) + 3600 // 1 hour from now
      };
      const validToken = `header.${btoa(JSON.stringify(validPayload))}.signature`;
      
      AuthService.setToken(validToken);
      expect(AuthService.shouldRefreshToken()).toBe(false);
    });
  });

  describe('Login', () => {
    it('should handle successful API login', async () => {
      const credentials: LoginCredentials = {
        email: 'test@tesla.com',
        password: 'password123'
      };

      const mockUser = {
        id: '1',
        name: 'API User',
        email: 'test@tesla.com',
        password: 'password123',
        isVerified: true,
        balances: { whatsapp: 100, deposit: 200, cashback: 50, account: 500, netEarnings: 850 }
      };

      // Mock fetch response for user lookup
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([mockUser])
      });

      const result = await AuthService.login(credentials);
      
      const { password, ...userWithoutPassword } = mockUser;
      
      expect(result.user).toEqual(userWithoutPassword);
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining(`/users?email=${credentials.email}&password=${credentials.password}`)
      );
    });

    it('should handle API login failure', async () => {
      const credentials: LoginCredentials = {
        email: 'test@tesla.com',
        password: 'wrongpassword'
      };

      // Return empty array for no user found
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([])
      });

      await expect(AuthService.login(credentials)).rejects.toThrow();
    });

    it('should fallback to mock login when API is unavailable', async () => {
      const credentials: LoginCredentials = {
        email: 'test@tesla.com',
        password: 'password123'
      };

      // Simulate network error
      mockFetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

      const result = await AuthService.login(credentials);
      
      expect(result.user.email).toBe(credentials.email);
      expect(result.token).toBeTruthy();
    });

    it('should reject mock login with invalid credentials', async () => {
      const credentials: LoginCredentials = {
        email: '',
        password: ''
      };

      // Simulate network error to trigger mock
      mockFetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

      await expect(AuthService.login(credentials)).rejects.toThrow('Invalid credentials');
    });
  });

  describe('Register', () => {
    it('should handle successful registration', async () => {
      const newUser = {
        name: 'New User',
        email: 'new@tesla.com',
        password: 'password123'
      };

      // Mock check for existing user (returns empty array)
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([])
      });

      // Mock creation response
      const createdUser = {
        ...newUser,
        id: 'new-id',
        isVerified: false,
        balances: { whatsapp: 0, deposit: 0, cashback: 0, account: 0, netEarnings: 0 }
      };

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(createdUser)
      });

      const result = await AuthService.register(newUser);

      const { password, ...userWithoutPassword } = createdUser;
      expect(result.user).toEqual(userWithoutPassword);
    });

    it('should fail if user already exists', async () => {
      const newUser = {
        name: 'Existing User',
        email: 'existing@tesla.com',
        password: 'password123'
      };

      // Mock check returns existing user
      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve([{ id: '1', ...newUser }])
      });

      await expect(AuthService.register(newUser)).rejects.toThrow('User already exists');
    });

    it('should fallback to mock registration when API is unavailable', async () => {
      const newUser = {
        name: 'Offline User',
        email: 'offline@tesla.com',
        password: 'password123'
      };

      // Simulate network error on check
      mockFetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

      const result = await AuthService.register(newUser);

      expect(result.user.email).toBe(newUser.email);
      expect(result.user.name).toBe(newUser.name);
      expect(result.token).toBeTruthy();
    });
  });

  describe('Token Refresh', () => {
    it('should handle successful API token refresh', async () => {
      const refreshToken = 'valid-refresh-token';
      const newToken = 'new-access-token';
      
      AuthService.setRefreshToken(refreshToken);

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ token: newToken })
      });

      const result = await AuthService.refreshToken();
      
      expect(result).toBe(newToken);
      expect(AuthService.getToken()).toBe(newToken);
    });

    it('should throw error when no refresh token exists', async () => {
      await expect(AuthService.refreshToken()).rejects.toThrow('No refresh token available');
    });

    it('should fallback to mock refresh when API is unavailable', async () => {
      const currentToken = `header.${btoa(JSON.stringify({ email: 'test@tesla.com' }))}.signature`;
      AuthService.setToken(currentToken);
      AuthService.setRefreshToken('refresh-token');

      // Simulate network error
      mockFetch.mockRejectedValueOnce(new TypeError('Failed to fetch'));

      const result = await AuthService.refreshToken();
      
      expect(result).toBeTruthy();
      expect(result).not.toBe(currentToken);
    });
  });

  describe('Authorization Header', () => {
    it('should return empty object when no token exists', () => {
      expect(AuthService.getAuthHeader()).toEqual({});
    });

    it('should return authorization header when token exists', () => {
      const token = 'test-token';
      AuthService.setToken(token);
      
      expect(AuthService.getAuthHeader()).toEqual({
        Authorization: `Bearer ${token}`
      });
    });
  });

  describe('Authenticated Fetch', () => {
    it('should add authorization header to requests', async () => {
      const token = `header.${btoa(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600 }))}.signature`;
      AuthService.setToken(token);

      mockFetch.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({})
      });

      await AuthService.authenticatedFetch('/test');

      expect(mockFetch).toHaveBeenCalledWith('/test', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
    });

    it('should refresh token if needed before request', async () => {
      // Token that expires in 2 minutes (should trigger refresh)
      const expiringSoonPayload = {
        email: 'test@tesla.com',
        exp: Math.floor(Date.now() / 1000) + 120
      };
      const expiringSoonToken = `header.${btoa(JSON.stringify(expiringSoonPayload))}.signature`;
      
      AuthService.setToken(expiringSoonToken);
      AuthService.setRefreshToken('refresh-token');

      // Mock refresh response
      mockFetch
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({ token: 'new-token' })
        })
        // Mock actual request
        .mockResolvedValueOnce({
          ok: true,
          json: () => Promise.resolve({})
        });

      await AuthService.authenticatedFetch('/test');

      expect(mockFetch).toHaveBeenCalledTimes(2);
      // First call should be token refresh
      expect(mockFetch).toHaveBeenNthCalledWith(1, expect.stringContaining('/auth/refresh'), expect.any(Object));
      // Second call should be the actual request with new token
      expect(mockFetch).toHaveBeenNthCalledWith(2, '/test', expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer new-token'
        })
      }));
    });
  });
});