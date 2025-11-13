
import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { API_BASE_URL, STORAGE_KEYS, ERROR_MESSAGES } from '../constanst';
import { ApiError } from '@/types/api';

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, 
});

/**
 * REQUEST INTERCEPTOR
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
      
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * RESPONSE INTERCEPTOR
 */
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError<ApiError>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (!error.response) {
      return Promise.reject({
        message: ERROR_MESSAGES.NETWORK_ERROR,
        status: 0,
      } as ApiError);
    }

    const { status, data } = error.response;

    switch (status) {
      case 401: {
        // Unauthorized - Try refresh token
        if (!originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
            
            if (refreshToken) {
              // Call refresh endpoint
              const response = await axios.post(
                `${API_BASE_URL}/auth/refresh`,
                { refresh_token: refreshToken }
              );

              const { access_token, refresh_token: newRefreshToken } = response.data;

              // Save new tokens
              localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, access_token);
              if (newRefreshToken) {
                localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, newRefreshToken);
              }

              // Retry original request
              if (originalRequest.headers) {
                originalRequest.headers.Authorization = `Bearer ${access_token}`;
              }
              return apiClient(originalRequest);
            }
          } catch (refreshError) {
            // Refresh failed - clear data and redirect
            if (typeof window !== 'undefined') {
              localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
              localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
              localStorage.removeItem(STORAGE_KEYS.USER_DATA);
              
              if (!window.location.pathname.includes('/login') && 
                  !window.location.pathname.includes('/register')) {
                window.location.href = '/login';
              }
            }
          }
        }

        return Promise.reject({
          message: data?.message || ERROR_MESSAGES.UNAUTHORIZED,
          status,
        } as ApiError);
      }

      case 422: {
        // Validation error
        return Promise.reject({
          message: data?.message || ERROR_MESSAGES.VALIDATION_ERROR,
          errors: data?.errors,
          status,
        } as ApiError);
      }

      case 500:
      case 502:
      case 503: {
        // Server error
        return Promise.reject({
          message: data?.message || ERROR_MESSAGES.SERVER_ERROR,
          status,
        } as ApiError);
      }

      default: {
        return Promise.reject({
          message: data?.message || 'Terjadi kesalahan',
          status,
        } as ApiError);
      }
    }
  }
);

export default apiClient;
