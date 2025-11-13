import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { STORAGE_KEYS } from '@/lib/constanst';
import type {
  RegisterRequest,
  LoginRequest,
  RefreshTokenRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  AuthResponse,
  RefreshTokenResponse,
  MessageResponse,
} from '@/types/auth';
import type { User } from '@/types/user';

class AuthService {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    );

    this.saveAuthData(response.data);
    return response.data;
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      data
    );

    this.saveAuthData(response.data);
    return response.data;
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearAuthData();
    }
  }

  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    const response = await apiClient.post<RefreshTokenResponse>(
      API_ENDPOINTS.AUTH.REFRESH,
      { refresh_token: refreshToken } as RefreshTokenRequest
    );

    const tokenData = response.data;

    if (tokenData.access_token) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, tokenData.access_token);
      document.cookie = `purana_access_token=${tokenData.access_token}; path=/; max-age=${7 * 24 * 60 * 60}`;
    }
    if (tokenData.refresh_token) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, tokenData.refresh_token);
      document.cookie = `purana_refresh_token=${tokenData.refresh_token}; path=/; max-age=${30 * 24 * 60 * 60}`;
    }

    return tokenData;
  }

  async getCurrentUser(): Promise<User> {
    const response = await apiClient.get<User>(API_ENDPOINTS.AUTH.ME);
    const userData = response.data;

    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    return userData;
  }

  async forgotPassword(data: ForgotPasswordRequest): Promise<MessageResponse> {
    const response = await apiClient.post<MessageResponse>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      data
    );
    return response.data;
  }

  async resetPassword(data: ResetPasswordRequest): Promise<MessageResponse> {
    const response = await apiClient.post<MessageResponse>(
      API_ENDPOINTS.AUTH.RESET_PASSWORD,
      data
    );
    return response.data;
  }

  async changePassword(data: ChangePasswordRequest): Promise<MessageResponse> {
    const response = await apiClient.post<MessageResponse>(
      API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
      data
    );
    return response.data;
  }

  private saveAuthData(authData: AuthResponse): void {
    if (typeof window === 'undefined') return;

    if (authData.access_token) {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, authData.access_token);
      document.cookie = `purana_access_token=${authData.access_token}; path=/; max-age=${7 * 24 * 60 * 60}`; // 7 days
    }
    if (authData.refresh_token) {
      localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, authData.refresh_token);
      document.cookie = `purana_refresh_token=${authData.refresh_token}; path=/; max-age=${30 * 24 * 60 * 60}`; // 30 days
    }
    if (authData.user) {
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(authData.user));
    }
  }

  private clearAuthData(): void {
    if (typeof window === 'undefined') return;

    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    
    document.cookie = 'purana_access_token=; path=/; max-age=0';
    document.cookie = 'purana_refresh_token=; path=/; max-age=0';
  }

  getStoredUser(): User | null {
    if (typeof window === 'undefined') return null;

    const userStr = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (!userStr) return null;

    try {
      return JSON.parse(userStr) as User;
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }

  getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }
}

export const authService = new AuthService();
export default AuthService;
