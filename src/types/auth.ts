import { User } from './user';

// ========== REQUEST TYPES ==========

export interface RegisterRequest {
  email: string;
  full_name: string;
  organization: string;
  password: string;
  username: string;
}

export interface LoginRequest {
  email_or_username: string;
  password: string;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  code: string;
  email: string;
  new_password: string;
}

export interface ChangePasswordRequest {
  old_password: string;
  new_password: string;
}

// ========== RESPONSE TYPES ==========

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user?: User;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

export interface MessageResponse {
  message: string;
  status?: string;
}
