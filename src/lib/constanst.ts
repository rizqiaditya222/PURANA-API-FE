export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

/**
 * STORAGE KEYS
 */
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'purana_access_token',
  REFRESH_TOKEN: 'purana_refresh_token',
  USER_DATA: 'purana_user_data',
} as const;

/**
 * ROUTES
 */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/home',
  PROFILE: '/profile',
  ACTIVITY: '/activity',
  PLAYGROUND: '/playground',
  BILLING: '/billing',
} as const;

/**
 * ERROR MESSAGES
 */
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.',
  UNAUTHORIZED: 'Sesi Anda telah berakhir. Silakan login kembali.',
  SERVER_ERROR: 'Terjadi kesalahan pada server. Silakan coba lagi nanti.',
  VALIDATION_ERROR: 'Periksa kembali input Anda.',
  LOGIN_FAILED: 'Email/username atau password salah.',
  REGISTER_FAILED: 'Registrasi gagal. Silakan coba lagi.',
} as const;

/**
 * SUCCESS MESSAGES
 */
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Login berhasil!',
  REGISTER_SUCCESS: 'Registrasi berhasil!',
  LOGOUT_SUCCESS: 'Logout berhasil.',
  PASSWORD_CHANGED: 'Password berhasil diubah.',
  PASSWORD_RESET_SENT: 'Kode reset password telah dikirim ke email Anda.',
  PASSWORD_RESET_SUCCESS: 'Password berhasil direset.',
} as const;
