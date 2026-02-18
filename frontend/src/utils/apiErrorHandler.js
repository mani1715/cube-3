import axios from 'axios';
import { toast } from 'sonner';

/**
 * Format error message from API response
 * @param {Error} error - Axios error object
 * @returns {string} - Formatted error message
 */
export const getErrorMessage = (error) => {
  // Network error (no response from server)
  if (!error.response) {
    if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
      return 'Unable to connect to server. Please check your internet connection.';
    }
    if (error.code === 'ECONNABORTED') {
      return 'Request timeout. Please try again.';
    }
    return 'Network error. Please try again later.';
  }

  // HTTP error responses
  const status = error.response.status;
  const data = error.response.data;

  // Try to extract error message from response
  if (data?.message) {
    return data.message;
  }

  if (data?.error) {
    return typeof data.error === 'string' ? data.error : 'An error occurred';
  }

  if (data?.detail) {
    return typeof data.detail === 'string' ? data.detail : 'An error occurred';
  }

  // Default messages based on status code
  switch (status) {
    case 400:
      return 'Invalid request. Please check your input.';
    case 401:
      return 'Authentication required. Please log in.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'Resource not found.';
    case 408:
      return 'Request timeout. Please try again.';
    case 429:
      return 'Too many requests. Please try again later.';
    case 500:
      return 'Server error. Please try again later.';
    case 502:
      return 'Bad gateway. The server is temporarily unavailable.';
    case 503:
      return 'Service unavailable. Please try again later.';
    case 504:
      return 'Gateway timeout. Please try again.';
    default:
      return `An error occurred (${status}). Please try again.`;
  }
};

/**
 * Handle API errors globally
 * @param {Error} error - Axios error object
 * @param {Object} options - Configuration options
 * @param {boolean} options.showToast - Whether to show toast notification
 * @param {boolean} options.silent - If true, don't show any UI feedback
 * @returns {Promise} - Rejected promise with formatted error
 */
export const handleApiError = (error, options = {}) => {
  const { showToast = true, silent = false } = options;

  const errorMessage = getErrorMessage(error);

  // Log error for debugging
  console.error('API Error:', {
    message: errorMessage,
    status: error.response?.status,
    data: error.response?.data,
    error: error,
  });

  // Show toast notification
  if (showToast && !silent) {
    toast.error(errorMessage, {
      duration: 5000,
      position: 'top-center',
    });
  }

  return Promise.reject({
    message: errorMessage,
    status: error.response?.status,
    originalError: error,
  });
};

/**
 * Setup axios interceptors for global error handling
 * @param {Object} axiosInstance - Axios instance to configure
 */
export const setupAxiosInterceptors = (axiosInstance = axios) => {
  // Request interceptor
  axiosInstance.interceptors.request.use(
    (config) => {
      // You can add auth tokens or other headers here
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  // Response interceptor
  axiosInstance.interceptors.response.use(
    (response) => {
      // Successful response
      return response;
    },
    (error) => {
      // Check if user is offline
      if (!navigator.onLine) {
        toast.error('You are offline. Please check your internet connection.', {
          duration: 5000,
          position: 'top-center',
        });
        return Promise.reject({
          message: 'No internet connection',
          isOffline: true,
          originalError: error,
        });
      }

      // Handle error globally
      return handleApiError(error, { showToast: true });
    }
  );
};

/**
 * Wrapper for API calls with error handling
 * @param {Function} apiCall - The API call function
 * @param {Object} options - Configuration options
 * @returns {Promise} - Promise that resolves to API response or rejects with formatted error
 */
export const withErrorHandling = async (apiCall, options = {}) => {
  try {
    const response = await apiCall();
    return response;
  } catch (error) {
    return handleApiError(error, options);
  }
};

/**
 * Check if error is a specific type
 */
export const isNetworkError = (error) => {
  return error.isOffline || error.message?.includes('Network') || error.message?.includes('connect');
};

export const isServerError = (error) => {
  return error.status >= 500 && error.status < 600;
};

export const isClientError = (error) => {
  return error.status >= 400 && error.status < 500;
};

export const isAuthError = (error) => {
  return error.status === 401 || error.status === 403;
};
