# 📚 AUTH MODULE DOCUMENTATION

Dokumentasi lengkap untuk modul authentication Purana API

---

## 📖 Daftar Isi

1. [Overview](#overview)
2. [Struktur Folder](#struktur-folder)
3. [API Endpoints](#api-endpoints)
4. [Penjelasan File](#penjelasan-file)
5. [Flow Authentication](#flow-authentication)
6. [Cara Penggunaan](#cara-penggunaan)
7. [Testing](#testing)

---

## 🎯 Overview

Modul authentication ini menyediakan sistem login, register, dan manajemen user yang lengkap dengan fitur:

- ✅ Register user baru
- ✅ Login dengan email atau username
- ✅ Logout
- ✅ Auto refresh token ketika expired
- ✅ Protected routes dengan middleware
- ✅ Client-side validation
- ✅ Error handling yang comprehensive
- ✅ TypeScript untuk type safety

**Base URL:** `https://purana-api.elginbrian.com/api/v1`

---

## 📁 Struktur Folder

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx          # Halaman login
│   │   └── register/
│   │       └── page.tsx          # Halaman register
│   └── (dashboard)/
│       ├── home/
│       │   └── page.tsx          # Dashboard (protected)
│       ├── profile/
│       ├── activity/
│       ├── playground/
│       └── billing/
│
├── components/
│   └── ui/
│       ├── Button.tsx            # Reusable button component
│       └── Input.tsx             # Reusable input component
│
├── hooks/
│   └── useAuth.ts                # Custom hook untuk auth state
│
├── lib/
│   ├── api/
│   │   ├── client.ts             # Axios instance dengan interceptors
│   │   └── endpoints.ts          # API endpoint definitions
│   ├── utils/
│   │   └── validation.ts         # Form validation utilities
│   └── constanst.ts              # Constants (URLs, keys, messages)
│
├── services/
│   └── auth.service.ts           # Auth business logic & API calls
│
├── types/
│   ├── api.ts                    # API response types
│   ├── auth.ts                   # Auth request/response types
│   └── user.ts                   # User entity types
│
└── middleware.ts                 # Route protection middleware
```

---

## 🌐 API Endpoints

### Base URL
```
https://purana-api.elginbrian.com/api/v1
```

### 1. **POST /auth/register**
Registrasi user baru

**Request Body:**
```json
{
  "email": "user@example.com",
  "full_name": "John Doe",
  "organization": "University of Indonesia",
  "password": "SecurePass123",
  "username": "johndoe"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGc...",
  "refresh_token": "eyJhbGc...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "username": "johndoe",
    "full_name": "John Doe",
    "organization": "University of Indonesia",
    "user_type": "individual",
    "is_active": true,
    "is_verified": false,
    "created_at": "2025-11-13T10:00:00Z",
    "updated_at": "2025-11-13T10:00:00Z",
    "last_login": null
  }
}
```

---

### 2. **POST /auth/login**
Login dengan email atau username

**Request Body:**
```json
{
  "email_or_username": "user@example.com",
  "password": "SecurePass123"
}
```

**Response:** Same as register

---

### 3. **POST /auth/logout**
Logout user dan invalidate token

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response:**
```json
{
  "message": "Logged out successfully"
}
```

---

### 4. **POST /auth/refresh**
Refresh access token yang expired

**Request Body:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "access_token": "new_access_token",
  "refresh_token": "new_refresh_token",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

---

### 5. **GET /auth/me**
Get current user data

**Headers:**
```
Authorization: Bearer {access_token}
```

**Response:**
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "username": "johndoe",
  "full_name": "John Doe",
  "organization": "University of Indonesia",
  "user_type": "individual",
  "is_active": true,
  "is_verified": true,
  "created_at": "2025-11-01T10:00:00Z",
  "updated_at": "2025-11-06T10:00:00Z",
  "last_login": "2025-11-06T10:00:00Z"
}
```

---

### 6. **POST /auth/forgot-password**
Request password reset code

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "message": "Password reset code sent to your email"
}
```

---

### 7. **POST /auth/reset-password**
Reset password dengan verification code

**Request Body:**
```json
{
  "code": "123456",
  "email": "user@example.com",
  "new_password": "NewSecurePass123"
}
```

**Response:**
```json
{
  "message": "Password reset successfully"
}
```

---

### 8. **POST /auth/change-password**
Change password (user sudah login)

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{
  "old_password": "OldPassword123",
  "new_password": "NewPassword123"
}
```

**Response:**
```json
{
  "message": "Password changed successfully"
}
```

---

## 📝 Penjelasan File

### 1. **`.env.local`**
File environment variables untuk konfigurasi

```bash
NEXT_PUBLIC_API_BASE_URL=https://purana-api.elginbrian.com/api/v1
```

**Penjelasan:**
- `NEXT_PUBLIC_`: Prefix untuk variable yang bisa diakses dari client-side
- Digunakan oleh axios client untuk base URL

---

### 2. **`src/lib/constanst.ts`**
Constants yang digunakan di seluruh aplikasi

```typescript
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || '...';
export const STORAGE_KEYS = { ... };
export const ROUTES = { ... };
export const ERROR_MESSAGES = { ... };
export const SUCCESS_MESSAGES = { ... };
```

**Penjelasan:**
- **API_BASE_URL**: Base URL untuk API calls
- **STORAGE_KEYS**: Keys untuk localStorage (tokens, user data)
- **ROUTES**: Path routes untuk navigasi
- **ERROR_MESSAGES**: Pesan error standar
- **SUCCESS_MESSAGES**: Pesan sukses standar

**Kegunaan:**
- Centralized configuration
- Mudah di-maintain
- Avoid hardcoded values

---

### 3. **`src/lib/api/endpoints.ts`**
Definisi semua API endpoints

```typescript
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    // ... dst
  },
};
```

**Penjelasan:**
- Semua endpoint di-define di satu tempat
- Menggunakan `as const` untuk TypeScript immutability

**Kegunaan:**
- Menghindari typo pada endpoint
- Mudah di-maintain jika endpoint berubah
- Auto-complete di IDE

---

### 4. **`src/lib/api/client.ts`**
Axios instance dengan interceptors

```typescript
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});
```

**Penjelasan:**

#### **Request Interceptor:**
```typescript
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```
- Otomatis inject Bearer token ke setiap request
- Hanya di client-side (check `typeof window !== 'undefined'`)

#### **Response Interceptor:**
```typescript
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle 401: Auto refresh token
    // Handle 422: Validation errors
    // Handle 500: Server errors
    // Handle network errors
  }
);
```
- **401 Unauthorized**: Coba refresh token otomatis
- **422 Validation**: Return field-specific errors
- **500 Server Error**: Return generic error message
- **Network Error**: Handle offline scenario

**Kegunaan:**
- DRY (Don't Repeat Yourself) - tidak perlu manual inject token
- Auto refresh token tanpa user interaction
- Global error handling

---

### 5. **`src/types/`**
TypeScript interfaces untuk type safety

#### **`user.ts`:**
```typescript
export interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  organization: string;
  user_type: UserType;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
  last_login: string | null;
}
```

#### **`auth.ts`:**
```typescript
export interface RegisterRequest { ... }
export interface LoginRequest { ... }
export interface AuthResponse { ... }
// ... dst
```

#### **`api.ts`:**
```typescript
export interface ApiResponse<T> { ... }
export interface ApiError { ... }
```

**Kegunaan:**
- Type safety - prevent bugs
- Auto-complete di IDE
- Self-documenting code
- Easier refactoring

---

### 6. **`src/services/auth.service.ts`**
Service layer untuk business logic dan API calls

```typescript
class AuthService {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data);
    this.saveAuthData(response.data);
    return response.data;
  }

  async login(data: LoginRequest): Promise<AuthResponse> { ... }
  async logout(): Promise<void> { ... }
  async getCurrentUser(): Promise<User> { ... }
  async refreshToken(token: string): Promise<RefreshTokenResponse> { ... }
  async forgotPassword(data: ForgotPasswordRequest): Promise<MessageResponse> { ... }
  async resetPassword(data: ResetPasswordRequest): Promise<MessageResponse> { ... }
  async changePassword(data: ChangePasswordRequest): Promise<MessageResponse> { ... }

  // Helper methods
  private saveAuthData(data: AuthResponse): void { ... }
  private clearAuthData(): void { ... }
  getStoredUser(): User | null { ... }
  isAuthenticated(): boolean { ... }
  getAccessToken(): string | null { ... }
}

export const authService = new AuthService();
```

**Penjelasan:**
- **Main methods**: API calls (register, login, logout, etc.)
- **Helper methods**: Save/clear localStorage, check auth status
- **Singleton pattern**: Export instance `authService`

**Kegunaan:**
- Separation of concerns
- Reusable across components
- Easy to test
- Single source of truth untuk auth operations

---

### 7. **`src/hooks/useAuth.ts`**
Custom React hook untuk auth state management

```typescript
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check auth on mount
  }, []);

  const login = useCallback(async (credentials) => { ... });
  const register = useCallback(async (data) => { ... });
  const logout = useCallback(async () => { ... });
  const refreshUser = useCallback(async () => { ... });

  return {
    user,
    isLoading,
    isAuthenticated,
    login,
    register,
    logout,
    refreshUser,
  };
}
```

**Penjelasan:**
- **States**: `user`, `isLoading`, `isAuthenticated`
- **Effects**: Auto-check auth saat component mount
- **Callbacks**: Wrapped dengan `useCallback` untuk performance
- **Integration**: Menggunakan `authService` di dalamnya

**Kegunaan:**
- React state management untuk auth
- Reusable di semua components
- Auto sync dengan localStorage
- Loading states untuk UI feedback

**Cara Pakai:**
```typescript
const { user, isLoading, login, logout } = useAuth();

// Login
await login({ email_or_username: 'user@example.com', password: 'pass' });

// Check user
if (user) {
  console.log(user.full_name);
}

// Logout
await logout();
```

---

### 8. **`src/lib/utils/validation.ts`**
Utility functions untuk validasi form

```typescript
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidUsername(username: string): boolean {
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

export function isStrongPassword(password: string): boolean {
  return password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /[0-9]/.test(password);
}

export function validateLoginForm(...) { ... }
export function validateRegisterForm(...) { ... }
```

**Penjelasan:**
- **Validators**: Pure functions untuk cek format
- **Form validators**: Return object berisi field errors

**Validasi Password:**
- Minimal 8 karakter
- Harus ada huruf besar
- Harus ada huruf kecil
- Harus ada angka

**Validasi Username:**
- 3-20 karakter
- Hanya huruf, angka, underscore

**Kegunaan:**
- Client-side validation sebelum hit API
- Better UX - instant feedback
- Reduce unnecessary API calls

---

### 9. **`src/components/ui/Input.tsx`**
Reusable input component

```typescript
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export default function Input({ label, error, ...props }: InputProps) {
  return (
    <div>
      {label && <label>{label}</label>}
      <input className={error ? 'border-red-500' : 'border-gray-300'} {...props} />
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}
```

**Features:**
- Optional label
- Error message display
- Error styling (red border)
- Extends native input props
- Tailwind CSS styling

**Cara Pakai:**
```typescript
<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
  placeholder="user@example.com"
/>
```

---

### 10. **`src/components/ui/Button.tsx`**
Reusable button component

```typescript
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  fullWidth?: boolean;
}

export default function Button({ children, variant = 'primary', fullWidth, ...props }) {
  // Styling based on variant
}
```

**Variants:**
- **primary**: Blue/primary color
- **secondary**: Gray
- **danger**: Red

**Features:**
- Multiple variants
- Full width option
- Disabled state
- Loading state support

**Cara Pakai:**
```typescript
<Button type="submit" variant="primary" fullWidth disabled={isLoading}>
  {isLoading ? 'Loading...' : 'Login'}
</Button>
```

---

### 11. **`src/app/(auth)/login/page.tsx`**
Login page component

**Flow:**
1. User input email/username dan password
2. Client-side validation dengan `validateLoginForm`
3. Jika valid, call `login()` dari `useAuth`
4. Show loading state
5. Jika berhasil, redirect ke dashboard
6. Jika gagal, show error message

**Features:**
- Form dengan validation
- Error handling (API + client-side)
- Loading state
- Remember me checkbox
- Link ke register page
- Link ke forgot password

**Cara Kerja:**
```typescript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  // 1. Validate
  const errors = validateLoginForm(email, password);
  if (errors) { setErrors(errors); return; }
  
  // 2. Call API
  setIsLoading(true);
  try {
    await login({ email_or_username, password });
    router.push('/home'); // Redirect
  } catch (error) {
    setApiError(error.message); // Show error
  } finally {
    setIsLoading(false);
  }
};
```

---

### 12. **`src/app/(auth)/register/page.tsx`**
Register page component

**Flow:**
1. User input semua field (email, username, full_name, organization, password)
2. Client-side validation dengan `validateRegisterForm`
3. Jika valid, call `register()` dari `useAuth`
4. Show loading state
5. Jika berhasil, auto login dan redirect ke dashboard
6. Jika gagal, show error message

**Features:**
- Form dengan 5 fields
- Comprehensive validation
- Password requirements info
- Error handling
- Loading state
- Link ke login page

---

### 13. **`src/middleware.ts`**
Next.js middleware untuk route protection

```typescript
export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get('purana_access_token')?.value;

  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

  // Redirect to login if accessing protected route without token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Redirect to dashboard if accessing auth routes with token
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  return NextResponse.next();
}
```

**Protected Routes:**
- `/home`
- `/profile`
- `/activity`
- `/playground`
- `/billing`

**Auth Routes:**
- `/login`
- `/register`

**Cara Kerja:**
1. Check apakah route butuh authentication
2. Check apakah user punya token (dari cookies)
3. Jika protected route tapi no token → redirect ke login
4. Jika auth route tapi sudah ada token → redirect ke dashboard
5. Otherwise, allow access

**Note:** Middleware check token di **cookies**, bukan localStorage

---

## 🔄 Flow Authentication

### 1. **Register Flow**

```
User Input Form
    ↓
Client-side Validation (validateRegisterForm)
    ↓
[Valid] → Call authService.register()
    ↓
POST /auth/register
    ↓
[Success] → Save tokens & user to localStorage
    ↓
Update useAuth state (user, isAuthenticated)
    ↓
Redirect to /home
```

---

### 2. **Login Flow**

```
User Input Email/Username & Password
    ↓
Client-side Validation (validateLoginForm)
    ↓
[Valid] → Call authService.login()
    ↓
POST /auth/login
    ↓
[Success] → Save tokens & user to localStorage
    ↓
Update useAuth state
    ↓
Redirect to /home
```

---

### 3. **Logout Flow**

```
User Click Logout
    ↓
Call authService.logout()
    ↓
POST /auth/logout (invalidate server session)
    ↓
Clear localStorage (tokens & user)
    ↓
Update useAuth state (user = null)
    ↓
Redirect to /login
```

---

### 4. **Auto Refresh Token Flow**

```
User Make API Request
    ↓
[Token Expired] → 401 Response
    ↓
Axios Interceptor Catch Error
    ↓
Check if have refresh_token
    ↓
[Yes] → POST /auth/refresh
    ↓
[Success] → Save new access_token
    ↓
Retry Original Request
    ↓
[Refresh Failed] → Clear data & redirect to login
```

---

### 5. **Protected Route Access Flow**

```
User Navigate to /home
    ↓
Middleware Check token in cookies
    ↓
[No Token] → Redirect to /login
    ↓
[Has Token] → Allow access
    ↓
Page Component Check Auth (useAuth)
    ↓
[isLoading] → Show loading
    ↓
[isAuthenticated] → Show content
    ↓
[Not Authenticated] → Redirect to login
```

---

## 💻 Cara Penggunaan

### 1. **Setup Environment**

Buat file `.env.local`:
```bash
NEXT_PUBLIC_API_BASE_URL=https://purana-api.elginbrian.com/api/v1
```

---

### 2. **Install Dependencies**

```bash
npm install axios
```

---

### 3. **Menggunakan di Component**

#### **Login:**
```typescript
import { useAuth } from '@/hooks/useAuth';

export default function MyComponent() {
  const { login, isLoading, user } = useAuth();

  const handleLogin = async () => {
    try {
      await login({
        email_or_username: 'user@example.com',
        password: 'SecurePass123',
      });
      // Success - akan auto redirect
    } catch (error) {
      console.error('Login failed:', error.message);
    }
  };

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {user && <p>Welcome, {user.full_name}!</p>}
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
```

---

#### **Register:**
```typescript
const { register } = useAuth();

await register({
  email: 'user@example.com',
  username: 'johndoe',
  full_name: 'John Doe',
  organization: 'University of Indonesia',
  password: 'SecurePass123',
});
```

---

#### **Logout:**
```typescript
const { logout } = useAuth();

await logout(); // Will auto redirect to login
```

---

#### **Check Auth Status:**
```typescript
const { isAuthenticated, user } = useAuth();

if (isAuthenticated) {
  console.log('User logged in:', user?.full_name);
} else {
  console.log('User not logged in');
}
```

---

#### **Protected Component:**
```typescript
'use client';

import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedPage() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isLoading, isAuthenticated, router]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div>
      <h1>Welcome, {user?.full_name}!</h1>
    </div>
  );
}
```

---

### 4. **Direct Service Call (tanpa useAuth hook)**

```typescript
import { authService } from '@/services/auth.service';

// Login
const response = await authService.login({
  email_or_username: 'user@example.com',
  password: 'pass',
});
console.log(response.user);

// Get current user
const user = await authService.getCurrentUser();

// Check if authenticated
if (authService.isAuthenticated()) {
  console.log('User is logged in');
}

// Get stored user
const storedUser = authService.getStoredUser();

// Logout
await authService.logout();
```

---

## 🧪 Testing

### 1. **Test Register**

1. Buka browser: `http://localhost:3000/register`
2. Isi form dengan data valid:
   - Email: `test@example.com`
   - Username: `testuser`
   - Nama Lengkap: `Test User`
   - Organisasi: `Test Org`
   - Password: `TestPass123` (min 8 char, ada huruf besar, kecil, angka)
3. Click "Daftar"
4. Check Network tab di browser DevTools:
   - Request ke `POST /auth/register`
   - Response berisi tokens dan user data
5. Check localStorage:
   - `purana_access_token`
   - `purana_refresh_token`
   - `purana_user_data`
6. Seharusnya auto redirect ke `/home`

---

### 2. **Test Login**

1. Buka: `http://localhost:3000/login`
2. Isi form:
   - Email/Username: `test@example.com` atau `testuser`
   - Password: `TestPass123`
3. Click "Masuk"
4. Check Network tab:
   - Request ke `POST /auth/login`
   - Response berisi tokens
5. Check localStorage (sama seperti register)
6. Auto redirect ke `/home`

---

### 3. **Test Protected Route**

1. Clear localStorage (logout)
2. Coba akses: `http://localhost:3000/home`
3. Seharusnya auto redirect ke `/login`
4. Login terlebih dahulu
5. Coba akses `/home` lagi
6. Seharusnya bisa akses

---

### 4. **Test Auto Refresh Token**

1. Login
2. Tunggu access token expired (atau manipulate localStorage)
3. Make API call (e.g., fetch user data)
4. Check Network tab:
   - Request pertama → 401
   - Request ke `/auth/refresh`
   - Retry original request dengan token baru
5. Should work seamlessly

---

### 5. **Test Validation**

**Login Form:**
- Kosongkan email → should show error
- Input email invalid → should show error
- Kosongkan password → should show error

**Register Form:**
- Email tidak valid → error
- Username < 3 karakter → error
- Username dengan spasi → error
- Password < 8 karakter → error
- Password tanpa huruf besar → error
- Password tanpa angka → error

---

### 6. **Test Error Handling**

1. **Network Error:**
   - Turn off internet
   - Try login
   - Should show: "Tidak dapat terhubung ke server"

2. **Wrong Credentials:**
   - Input wrong password
   - Should show API error message

3. **Validation Error (422):**
   - Input email yang sudah terdaftar
   - Should show field-specific error

---

## 🐛 Debugging

### Check Auth State
```typescript
// Di component
const { user, isAuthenticated, isLoading } = useAuth();
console.log({ user, isAuthenticated, isLoading });
```

### Check localStorage
```javascript
// Di browser console
console.log(localStorage.getItem('purana_access_token'));
console.log(localStorage.getItem('purana_user_data'));
```

### Check API Calls
- Buka DevTools → Network tab
- Filter by "Fetch/XHR"
- Check request/response

### Clear Auth Data
```javascript
// Di browser console
localStorage.removeItem('purana_access_token');
localStorage.removeItem('purana_refresh_token');
localStorage.removeItem('purana_user_data');
```

---

## 📌 Best Practices

1. **Selalu gunakan `useAuth` hook di components** - jangan langsung call `authService`
2. **Check `isLoading` sebelum render** - untuk avoid flash of wrong content
3. **Handle errors dengan try-catch** - untuk better UX
4. **Validate di client-side** - sebelum hit API
5. **Use TypeScript** - untuk type safety
6. **Don't store sensitive data** - di localStorage selain tokens

---

## 🔐 Security Notes

1. **Access Token:** Disimpan di localStorage, expired dalam 1 jam (3600s)
2. **Refresh Token:** Untuk generate new access token
3. **Auto Refresh:** Axios interceptor handle auto refresh
4. **HTTPS:** Always use HTTPS di production
5. **Middleware:** Protect routes dari unauthorized access

---

## 📞 Troubleshooting

### "Network Error"
- Check internet connection
- Check API base URL di `.env.local`
- Check CORS settings di backend

### "401 Unauthorized"
- Token expired → should auto refresh
- Jika masih error, logout dan login lagi
- Check token di localStorage

### "422 Validation Error"
- Check input validation
- Read error message dari API
- Fix input dan try again

### Auto redirect tidak jalan
- Check middleware.ts
- Check useAuth hook di protected pages
- Clear browser cache

---

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React Hooks](https://react.dev/reference/react)

---

**Dokumentasi ini dibuat pada:** 13 November 2025  
**Versi:** 1.0.0  
**Author:** Purana API Team
