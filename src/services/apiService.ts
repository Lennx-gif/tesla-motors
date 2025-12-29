import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig } from 'axios';
import { AuthService } from './authService';

/**
 * Base API service for handling HTTP requests with authentication
 */
export class ApiService {
  private static instance: AxiosInstance;

  /**
   * Get configured axios instance
   */
  static getInstance(): AxiosInstance {
    if (!this.instance) {
      this.instance = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Add request interceptor to include auth token
      this.instance.interceptors.request.use(
        (config) => {
          const token = AuthService.getToken();
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
          return config;
        },
        (error) => Promise.reject(error)
      );

      // Add response interceptor to handle auth errors
      this.instance.interceptors.response.use(
        (response) => response,
        (error) => {
          if (error.response?.status === 401) {
            AuthService.logout();
            window.location.href = '/login';
          }
          return Promise.reject(error);
        }
      );
    }

    return this.instance;
  }

  /**
   * Make GET request
   */
  static async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.getInstance().get<T>(url, config);
    return response.data;
  }

  /**
   * Make POST request
   */
  static async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.getInstance().post<T>(url, data, config);
    return response.data;
  }

  /**
   * Make PUT request
   */
  static async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.getInstance().put<T>(url, data, config);
    return response.data;
  }

  /**
   * Make DELETE request
   */
  static async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await this.getInstance().delete<T>(url, config);
    return response.data;
  }
}