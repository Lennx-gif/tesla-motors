import type { UserInfo, LoginCredentials, AuthResponse } from '../types';
import { ApiError, handleApiResponse } from '../utils/apiErrors';

/**
 * Authentication service for handling login, logout, and token management
 */
export class AuthService {
  private static readonly TOKEN_KEY = 'tesla_auth_token';
  private static readonly USER_KEY = 'tesla_user_info';
  private static readonly REFRESH_TOKEN_KEY = 'tesla_refresh_token';
  private static readonly API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

  /**
   * Register a new user
   */
  static async register(user: Partial<UserInfo> & { password: string }): Promise<AuthResponse> {
    try {
      // Check if user already exists
      const checkResponse = await fetch(`${this.API_BASE_URL}/users?email=${user.email}`);
      const existingUsers = await checkResponse.json();
      
      if (existingUsers.length > 0) {
        throw new Error('User already exists');
      }

      const newUser = {
        ...user,
        id: crypto.randomUUID(),
        isVerified: false, // Default to unverified
        balances: {
          whatsapp: 0,
          deposit: 0,
          cashback: 0,
          account: 0,
          netEarnings: 0
        }
      };

      const response = await fetch(`${this.API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newUser),
      });

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      const createdUser = await response.json();
      
      // Remove password from returned user object
      const { password, ...userWithoutPassword } = createdUser;

      return {
        token: this.generateMockJWT(createdUser.email),
        user: userWithoutPassword,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
      };
    } catch (error) {
      // Fallback to mock registration if API is unavailable
      if (error instanceof TypeError && error.message.includes('fetch')) {
        console.warn('JSON Server not available, using mock registration');
        return this.mockRegister(user);
      }

      throw new ApiError({
        message: error instanceof Error ? error.message : 'Registration failed',
        status: 400,
      });
    }
  }

  /**
   * Mock registration for development/demo purposes (Fallback)
   */
  private static async mockRegister(user: Partial<UserInfo> & { password: string }): Promise<AuthResponse> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: UserInfo = {
          id: 'mock-user-' + Date.now(),
          name: user.name || 'New User',
          email: user.email || 'newuser@example.com',
          isVerified: false,
          balances: {
            whatsapp: 0,
            deposit: 0,
            cashback: 0,
            account: 0,
            netEarnings: 0
          }
        };

        resolve({
          token: this.generateMockJWT(newUser.email),
          user: newUser,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        });
      }, 1000);
    });
  }

  /**
   * Authenticate user with email and password
   */
  static async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // First try to find user in our json-server db
      const response = await fetch(`${this.API_BASE_URL}/users?email=${credentials.email}&password=${credentials.password}`);
      const users = await response.json();

      if (users.length > 0) {
        const user = users[0];
        const { password, ...userWithoutPassword } = user;
        
        return {
          token: this.generateMockJWT(user.email),
          user: userWithoutPassword,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
        };
      }

      // If not found in json-server (or if fetch fails), check if it matches the hardcoded mock user for fallback
      // (This preserves the original hardcoded mock behavior if the json-server isn't running or doesn't have the user)
      if (credentials.email === 'test@example.com' && credentials.password === 'password123') {
         return this.mockLogin(credentials);
      }

      throw new Error('Invalid credentials');

    } catch (error) {
      // Fallback to purely mock data if json-server fetch fails completely (e.g. server not running)
      if (error instanceof TypeError && error.message.includes('fetch')) {
        console.warn('JSON Server not available, checking hardcoded mock');
        return this.mockLogin(credentials);
      }
      
      if (error instanceof ApiError) {
        throw error;
      }
      
      throw new ApiError({
        message: error instanceof Error ? error.message : 'Login failed',
        status: 401, // Unauthorized
      });
    }
  }

  /**
   * Mock login for development/demo purposes (Fallback)
   */
  private static async mockLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock successful login for demo purposes
        if (credentials.email && credentials.password) {
          const mockResponse: AuthResponse = {
            token: this.generateMockJWT(credentials.email),
            user: {
              id: '1',
              name: 'Tesla User',
              email: credentials.email,
              isVerified: true,
              balances: {
                whatsapp: 1250.50,
                deposit: 2500.00,
                cashback: 150.25,
                account: 5000.00,
                netEarnings: 8900.75
              }
            },
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
          };
          resolve(mockResponse);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000); // Simulate network delay
    });
  }

  /**
   * Generate a mock JWT token for development
   */
  private static generateMockJWT(email: string): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
      sub: '1',
      email: email,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24 hours
    }));
    const signature = btoa('mock-signature');
    return `${header}.${payload}.${signature}`;
  }

  /**
   * Logout user and clear stored data
   */
  static logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  /**
   * Get stored authentication token
   */
  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Store authentication token
   */
  static setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  /**
   * Get stored refresh token
   */
  static getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  /**
   * Store refresh token
   */
  static setRefreshToken(token: string): void {
    localStorage.setItem(this.REFRESH_TOKEN_KEY, token);
  }

  /**
   * Get stored user information
   */
  static getUserInfo(): UserInfo | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  /**
   * Store user information
   */
  static setUserInfo(user: UserInfo): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  /**
   * Check if user is currently authenticated
   */
  static isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;
    
    // Check if token is expired (basic check)
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      return payload.exp > currentTime;
    } catch {
      // If token parsing fails, consider it invalid
      return false;
    }
  }

  /**
   * Refresh authentication token
   */
  static async refreshToken(): Promise<string> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new ApiError({
        message: 'No refresh token available',
        status: 401,
      });
    }

    try {
      const response = await fetch(`${this.API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${refreshToken}`,
        },
      });

      const data = await handleApiResponse<{ token: string; refreshToken?: string }>(response);
      const newToken = data.token;
      
      this.setToken(newToken);
      
      // Update refresh token if provided
      if (data.refreshToken) {
        this.setRefreshToken(data.refreshToken);
      }

      return newToken;
    } catch (error) {
      // Fallback to mock refresh for development
      if (error instanceof TypeError && error.message.includes('fetch')) {
        console.warn('API not available, using mock token refresh');
        return this.mockRefreshToken();
      }
      
      throw error;
    }
  }

  /**
   * Mock token refresh for development
   */
  private static async mockRefreshToken(): Promise<string> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const currentToken = this.getToken();
          if (!currentToken) {
            reject(new Error('No token to refresh'));
            return;
          }

          // Extract email from current token for new token
          const payload = JSON.parse(atob(currentToken.split('.')[1]));
          const newToken = this.generateMockJWT(payload.email);
          this.setToken(newToken);
          resolve(newToken);
        } catch (error) {
          reject(new Error('Token refresh failed'));
        }
      }, 500);
    });
  }

  /**
   * Check if token needs refresh (expires within 5 minutes)
   */
  static shouldRefreshToken(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const currentTime = Date.now() / 1000;
      const fiveMinutes = 5 * 60;
      return payload.exp - currentTime < fiveMinutes;
    } catch {
      return false;
    }
  }

  /**
   * Get authorization header for API requests
   */
  static getAuthHeader(): Record<string, string> {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  /**
   * Make authenticated API request with automatic token refresh
   */
  static async authenticatedFetch(url: string, options: RequestInit = {}): Promise<Response> {
    // Check if token needs refresh before making request
    if (this.shouldRefreshToken()) {
      try {
        await this.refreshToken();
      } catch (error) {
        // If refresh fails, user needs to login again
        this.logout();
        throw new Error('Session expired. Please login again.');
      }
    }

    // Add authorization header
    const headers = {
      ...options.headers,
      ...this.getAuthHeader(),
    };

    const response = await fetch(url, {
      ...options,
      headers,
    });

    // If we get 401, try to refresh token once
    if (response.status === 401 && !(options.headers as Record<string, string | undefined>)['X-Retry']) {
      try {
        await this.refreshToken();
        return this.authenticatedFetch(url, {
          ...options,
          headers: {
            ...options.headers,
            'X-Retry': 'true', // Prevent infinite retry loop
          },
        });
      } catch (error) {
        this.logout();
        throw new Error('Session expired. Please login again.');
      }
    }

    return response;
  }

  /**
   * Logout from API and clear local storage
   */
  static async logoutFromAPI(): Promise<void> {
    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${this.API_BASE_URL}/auth/logout`, {
        method: 'POST',
        headers: {
          ...this.getAuthHeader(),
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      // Ignore logout API errors - still clear local storage
      console.warn('Logout API call failed:', error);
    } finally {
      this.logout();
    }
  }
}