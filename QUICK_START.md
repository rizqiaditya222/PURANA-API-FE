# 🚀 AUTH MODULE - QUICK START GUIDE

## ✅ Implementasi Selesai!

Modul authentication sudah selesai dibuat dengan lengkap. Berikut summary singkat:

---

## 📦 File yang Dibuat/Diupdate

### 1. **Configuration**
- ✅ `.env.local` - Environment variables
- ✅ `src/lib/constanst.ts` - Constants (URLs, keys, messages)
- ✅ `src/lib/api/endpoints.ts` - API endpoint definitions

### 2. **TypeScript Types**
- ✅ `src/types/user.ts` - User interface
- ✅ `src/types/auth.ts` - Auth request/response interfaces
- ✅ `src/types/api.ts` - API response interfaces

### 3. **Core Services**
- ✅ `src/lib/api/client.ts` - Axios instance dengan interceptors
- ✅ `src/services/auth.service.ts` - Auth service (8 methods)
- ✅ `src/hooks/useAuth.ts` - Custom React hook

### 4. **UI Components**
- ✅ `src/components/ui/Input.tsx` - Reusable input
- ✅ `src/components/ui/Button.tsx` - Reusable button

### 5. **Pages**
- ✅ `src/app/(auth)/login/page.tsx` - Login page
- ✅ `src/app/(auth)/register/page.tsx` - Register page

### 6. **Utilities**
- ✅ `src/lib/utils/validation.ts` - Form validation
- ✅ `src/middleware.ts` - Route protection

### 7. **Documentation**
- ✅ `AUTH_MODULE.md` - Dokumentasi lengkap

---

## 🎯 Features

- ✅ Register user baru
- ✅ Login dengan email/username
- ✅ Logout
- ✅ Auto refresh token
- ✅ Get current user data
- ✅ Change password
- ✅ Forgot password
- ✅ Reset password
- ✅ Protected routes
- ✅ Client-side validation
- ✅ Error handling
- ✅ Loading states
- ✅ TypeScript support

---

## 🌐 API Endpoints

Base URL: `https://purana-api.elginbrian.com/api/v1`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/auth/register` | Registrasi user baru |
| POST | `/auth/login` | Login |
| POST | `/auth/logout` | Logout |
| POST | `/auth/refresh` | Refresh access token |
| GET | `/auth/me` | Get current user |
| POST | `/auth/forgot-password` | Request reset code |
| POST | `/auth/reset-password` | Reset password |
| POST | `/auth/change-password` | Change password |

---

## 💻 Quick Usage

### 1. Install Dependencies
```bash
npm install axios
```

### 2. Run Dev Server
```bash
npm run dev
```

### 3. Test Pages
- Login: http://localhost:3000/login
- Register: http://localhost:3000/register
- Dashboard: http://localhost:3000/home (protected)

---

## 📝 Code Examples

### Login
```typescript
import { useAuth } from '@/hooks/useAuth';

const { login, isLoading } = useAuth();

await login({
  email_or_username: 'user@example.com',
  password: 'SecurePass123',
});
```

### Register
```typescript
const { register } = useAuth();

await register({
  email: 'user@example.com',
  username: 'johndoe',
  full_name: 'John Doe',
  organization: 'University',
  password: 'SecurePass123',
});
```

### Check Auth
```typescript
const { isAuthenticated, user } = useAuth();

if (isAuthenticated) {
  console.log('Logged in as:', user?.full_name);
}
```

### Logout
```typescript
const { logout } = useAuth();

await logout();
```

---

## 🔐 How It Works

### 1. **Axios Client**
- Base URL: dari `.env.local`
- Auto inject Bearer token ke setiap request
- Auto refresh token jika 401
- Global error handling

### 2. **Auth Service**
- 8 methods untuk semua auth operations
- Save/clear tokens di localStorage
- Helper methods untuk check auth status

### 3. **useAuth Hook**
- React state management
- Auto-check auth on mount
- Provide: user, isLoading, isAuthenticated
- Actions: login, register, logout, refreshUser

### 4. **Middleware**
- Protect routes: `/home`, `/profile`, etc.
- Redirect to login jika no token
- Redirect to dashboard jika sudah login (di auth pages)

### 5. **Validation**
- Client-side validation sebelum hit API
- Email, username, password validation
- Show field-specific errors

---

## 📂 Struktur Project

```
src/
├── app/(auth)/
│   ├── login/page.tsx          # Login page
│   └── register/page.tsx       # Register page
├── components/ui/
│   ├── Button.tsx              # Reusable button
│   └── Input.tsx               # Reusable input
├── hooks/
│   └── useAuth.ts              # Auth hook
├── lib/
│   ├── api/
│   │   ├── client.ts           # Axios instance
│   │   └── endpoints.ts        # API endpoints
│   ├── utils/
│   │   └── validation.ts       # Validation utils
│   └── constanst.ts            # Constants
├── services/
│   └── auth.service.ts         # Auth service
├── types/
│   ├── api.ts                  # API types
│   ├── auth.ts                 # Auth types
│   └── user.ts                 # User types
└── middleware.ts               # Route protection
```

---

## 🧪 Testing

### Test Register
1. Buka: http://localhost:3000/register
2. Isi semua field dengan data valid
3. Password: min 8 char, ada huruf besar, kecil, angka
4. Submit → should redirect to `/home`

### Test Login
1. Buka: http://localhost:3000/login
2. Isi email/username dan password
3. Submit → should redirect to `/home`

### Test Protected Route
1. Logout dulu
2. Coba akses: http://localhost:3000/home
3. Should auto redirect to `/login`

### Test Validation
- Try submit empty form → should show errors
- Try invalid email → should show error
- Try weak password → should show error

---

## 🐛 Debugging

### Check Auth State
```typescript
const { user, isAuthenticated, isLoading } = useAuth();
console.log({ user, isAuthenticated, isLoading });
```

### Check localStorage
```javascript
console.log(localStorage.getItem('purana_access_token'));
console.log(localStorage.getItem('purana_user_data'));
```

### Clear Auth Data
```javascript
localStorage.clear();
```

---

## 📚 Dokumentasi Lengkap

Lihat **AUTH_MODULE.md** untuk:
- Penjelasan detail setiap file
- Flow diagram
- API documentation lengkap
- Advanced usage
- Troubleshooting
- Best practices

---

## ✨ Next Steps

1. **Customize UI** - Sesuaikan styling dengan design system Anda
2. **Add Features** - Implementasi forgot password page, change password page
3. **Error Handling** - Customize error messages
4. **Loading States** - Add skeleton loading atau spinner
5. **Toast Notifications** - Add success/error notifications
6. **Remember Me** - Implement remember me functionality
7. **Social Auth** - Add Google/Facebook login (jika API support)

---

## 🎉 Selesai!

Auth module sudah siap digunakan. Happy coding! 🚀

Jika ada pertanyaan atau issue, lihat dokumentasi lengkap di `AUTH_MODULE.md`
