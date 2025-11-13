export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status: number;
  success?: boolean;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status: number;
  error?: string;
}
