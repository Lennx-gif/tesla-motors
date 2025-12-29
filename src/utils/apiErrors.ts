/**
 * API Error handling utilities
 */

export interface ApiErrorResponse {
  message: string;
  code?: string;
  status: number;
  details?: any;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code?: string;
  public readonly details?: any;

  constructor(response: ApiErrorResponse) {
    super(response.message);
    this.name = 'ApiError';
    this.status = response.status;
    this.code = response.code;
    this.details = response.details;
  }

  static async fromResponse(response: Response): Promise<ApiError> {
    let errorData: any = {};
    
    try {
      errorData = await response.json();
    } catch {
      // If response body is not JSON, use status text
      errorData = { message: response.statusText };
    }

    return new ApiError({
      message: errorData.message || `HTTP ${response.status}: ${response.statusText}`,
      code: errorData.code,
      status: response.status,
      details: errorData.details,
    });
  }

  isAuthenticationError(): boolean {
    return this.status === 401;
  }

  isAuthorizationError(): boolean {
    return this.status === 403;
  }

  isValidationError(): boolean {
    return this.status === 400;
  }

  isServerError(): boolean {
    return this.status >= 500;
  }

  isNetworkError(): boolean {
    return this.status === 0 || this.message.includes('fetch');
  }
}

/**
 * Handle API response and throw appropriate errors
 */
export async function handleApiResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw await ApiError.fromResponse(response);
  }

  try {
    return await response.json();
  } catch (error) {
    throw new ApiError({
      message: 'Invalid response format',
      status: response.status,
    });
  }
}

/**
 * Get user-friendly error message for display
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    switch (error.status) {
      case 401:
        return 'Invalid email or password. Please try again.';
      case 403:
        return 'You do not have permission to access this resource.';
      case 404:
        return 'The requested resource was not found.';
      case 429:
        return 'Too many requests. Please wait a moment and try again.';
      case 500:
        return 'Server error. Please try again later.';
      case 503:
        return 'Service temporarily unavailable. Please try again later.';
      default:
        return error.message || 'An unexpected error occurred.';
    }
  }

  if (error instanceof Error) {
    if (error.message.includes('fetch') || error.message.includes('network')) {
      return 'Network error. Please check your connection and try again.';
    }
    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}