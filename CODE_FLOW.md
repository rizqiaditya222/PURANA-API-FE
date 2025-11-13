# 📚 CODE FLOW DOCUMENTATION - PURANA API

> **Dokumentasi lengkap alur kode aplikasi Purana dengan authentication system**
> 
> Last Updated: November 13, 2025

---

## 📑 Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Folder Structure](#folder-structure)
3. [Authentication Flow](#authentication-flow)
4. [Registration Flow](#registration-flow)
5. [Login Flow](#login-flow)
6. [Protected Routes Flow](#protected-routes-flow)
7. [Token Refresh Flow](#token-refresh-flow)
8. [Logout Flow](#logout-flow)
9. [Data Flow Diagram](#data-flow-diagram)
10. [File Dependencies](#file-dependencies)
11. [API Integration](#api-integration)

---

## 🏗️ Architecture Overview

Aplikasi ini menggunakan **Next.js 16** dengan **App Router** dan mengikuti arsitektur **layered architecture**:

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                    │
│         (Pages, Components, UI Elements)                 │
└───────────────────┬─────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────┐
│                   BUSINESS LOGIC LAYER                   │
│           (Hooks, Context, Services)                     │
└───────────────────┬─────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────┐
│                   DATA ACCESS LAYER                      │
│         (API Client, Endpoints, Types)                   │
└───────────────────┬─────────────────────────────────────┘
                    │
┌───────────────────▼─────────────────────────────────────┐
│                    EXTERNAL API                          │
│        https://purana-api.elginbrian.com/api/v1         │
└─────────────────────────────────────────────────────────┘
```

### Layer Responsibilities:

| Layer | Folder | Responsibility |
|-------|--------|----------------|
| **Presentation** | `app/`, `components/` | Rendering UI, handling user input |
| **Business Logic** | `hooks/`, `services/`, `context/` | Authentication logic, state management |
| **Data Access** | `lib/api/`, `types/` | HTTP requests, type definitions |
| **Utilities** | `lib/utils/` | Validation, formatting, constants |
| **Middleware** | `proxy.ts` | Route protection, cookie checks |

---

## 📁 Folder Structure

```
src/
├── 🔐 proxy.ts                      # Route protection middleware
├── 📱 app/                           # Next.js App Router pages
│   ├── globals.css                  # Global styles
│   ├── layout.tsx                   # Root layout
│   ├── page.tsx                     # Landing page (/)
│   ├── (auth)/                      # Auth route group (no layout)
│   │   ├── login/page.tsx           # Login page
│   │   ├── register/page.tsx        # Register page
│   │   └── success/page.tsx         # Success page after login
│   └── (dashboard)/                 # Dashboard route group (with layout)
│       ├── layout.tsx               # Dashboard layout
│       ├── home/page.tsx            # Main dashboard
│       ├── profile/page.tsx         # User profile
│       ├── activity/page.tsx        # User activity
│       ├── playground/page.tsx      # Testing area
│       └── billing/page.tsx         # Billing info
├── 🧩 components/                    # Reusable components
│   ├── auth/form.tsx                # Auth forms
│   ├── layout/                      # Layout components
│   │   ├── Navbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   └── ui/                          # UI components
│       ├── Button.tsx               # Reusable button
│       └── Input.tsx                # Reusable input
├── 🎣 hooks/                         # Custom React hooks
│   ├── useAuth.ts                   # Authentication hook
│   ├── useUser.ts                   # User data hook
│   └── useAPI.ts                    # API request hook
├── 🔧 lib/                           # Library utilities
│   ├── constanst.ts                 # App constants
│   ├── api/                         # API configuration
│   │   ├── client.ts                # Axios instance
│   │   └── endpoints.ts             # API endpoints
│   └── utils/                       # Utility functions
│       ├── validation.ts            # Form validation
│       └── formatting.ts            # Data formatting
├── 🚀 services/                      # Business logic services
│   └── auth.service.ts              # Auth operations
├── 📝 types/                         # TypeScript types
│   ├── api.ts                       # API response types
│   ├── auth.ts                      # Auth types
│   └── user.ts                      # User types
└── 🌐 context/                       # React Context
    └── AuthContext.tsx              # Auth state context
```

---

## 🔐 Authentication Flow

### High-Level Overview

```
┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│  User    │─────▶│  Page    │─────▶│  Hook    │─────▶│ Service  │
│  Input   │      │Component │      │ useAuth  │      │authService│
└──────────┘      └──────────┘      └──────────┘      └──────────┘
                                                              │
                                                              ▼
┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
│ Redirect │◀─────│  Update  │◀─────│  Save    │◀─────│   API    │
│ Success  │      │  State   │      │  Token   │      │  Call    │
└──────────┘      └──────────┘      └──────────┘      └──────────┘
```

---

## 📝 Registration Flow

### Step-by-Step Process:

```
User Opens /register
        ↓
┌─────────────────────────────────────────────────┐
│ 1. RENDER FORM (register/page.tsx)              │
│    - Display 5 input fields:                    │
│      • Email                                    │
│      • Username                                 │
│      • Full Name                                │
│      • Organization                             │
│      • Password                                 │
│    - Initialize state with useState             │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 2. USER FILLS FORM                              │
│    - onChange events update formData state      │
│    - Real-time validation clears field errors   │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 3. USER CLICKS "REGISTER" BUTTON                │
│    - handleSubmit() triggered                   │
│    - e.preventDefault() blocks form submit      │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 4. CLIENT-SIDE VALIDATION                       │
│    File: lib/utils/validation.ts                │
│    Function: validateRegisterForm()             │
│                                                 │
│    Checks:                                      │
│    ✓ Email format (regex)                      │
│    ✓ Username (3-20 chars, alphanumeric)       │
│    ✓ Full name (not empty)                     │
│    ✓ Password strength (8+ chars, mixed case)  │
│                                                 │
│    if (errors) → Display errors & STOP          │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 5. CALL useAuth.register()                      │
│    File: hooks/useAuth.ts                       │
│    - Set isLoading = true                       │
│    - Call authService.register(formData)        │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 6. AUTH SERVICE PROCESSING                      │
│    File: services/auth.service.ts               │
│    Function: register()                         │
│                                                 │
│    Steps:                                       │
│    1. Make POST request via apiClient           │
│       URL: /auth/register                       │
│       Body: { email, username, full_name,       │
│              organization, password }           │
│                                                 │
│    2. API responds with:                        │
│       {                                         │
│         access_token: "jwt_token",              │
│         refresh_token: "refresh_token",         │
│         user: { ...user_data }                  │
│       }                                         │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 7. SAVE AUTH DATA                               │
│    Function: saveAuthData()                     │
│                                                 │
│    Storage Locations:                           │
│    ┌──────────────────────────────────────┐    │
│    │ localStorage:                        │    │
│    │  • purana_access_token              │    │
│    │  • purana_refresh_token             │    │
│    │  • purana_user_data (JSON)          │    │
│    └──────────────────────────────────────┘    │
│    ┌──────────────────────────────────────┐    │
│    │ Cookies:                             │    │
│    │  • purana_access_token (7 days)     │    │
│    │  • purana_refresh_token (30 days)   │    │
│    └──────────────────────────────────────┘    │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 8. UPDATE REACT STATE                           │
│    File: hooks/useAuth.ts                       │
│    - setUser(response.user)                     │
│    - setIsAuthenticated(true)                   │
│    - setIsLoading(false)                        │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 9. REDIRECT TO SUCCESS PAGE                     │
│    - router.push('/success')                    │
│    - Success page fetches fresh user data       │
│    - Display welcome message + user profile     │
└─────────────────────────────────────────────────┘
```

### Code Example:

```typescript
// 1. User fills form in register/page.tsx
const [formData, setFormData] = useState<RegisterRequest>({
  email: '',
  username: '',
  full_name: '',
  organization: '',
  password: '',
});

// 2. Form submission
const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  
  // 3. Validate
  const validationErrors = validateRegisterForm(formData);
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }
  
  // 4. Call useAuth hook
  try {
    await register(formData); // → Goes to useAuth.ts
    router.push('/success');
  } catch (error) {
    // Handle API errors
  }
};
```

```typescript
// hooks/useAuth.ts
const register = useCallback(async (data: RegisterRequest) => {
  setIsLoading(true);
  try {
    const response = await authService.register(data); // → Goes to service
    setUser(response.user);
    setIsAuthenticated(true);
    return response;
  } finally {
    setIsLoading(false);
  }
}, []);
```

```typescript
// services/auth.service.ts
async register(data: RegisterRequest): Promise<AuthResponse> {
  // Make API call
  const response = await apiClient.post<AuthResponse>(
    API_ENDPOINTS.AUTH.REGISTER,
    data
  );
  
  // Save to localStorage + cookies
  this.saveAuthData(response.data);
  
  return response.data;
}
```

---

## 🔑 Login Flow

### Step-by-Step Process:

```
User Opens /login
        ↓
┌─────────────────────────────────────────────────┐
│ 1. RENDER LOGIN FORM (login/page.tsx)           │
│    - Display 2 input fields:                    │
│      • Email or Username                        │
│      • Password                                 │
│    - Initialize state                           │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 2. USER ENTERS CREDENTIALS                      │
│    - onChange updates formData state            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 3. USER CLICKS "LOGIN" BUTTON                   │
│    - handleSubmit() triggered                   │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 4. CLIENT-SIDE VALIDATION                       │
│    File: lib/utils/validation.ts                │
│    Function: validateLoginForm()                │
│                                                 │
│    Checks:                                      │
│    ✓ Email/username not empty                  │
│    ✓ Password not empty                        │
│                                                 │
│    if (errors) → Display errors & STOP          │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 5. CALL useAuth.login()                         │
│    File: hooks/useAuth.ts                       │
│    - Set isLoading = true                       │
│    - Call authService.login(credentials)        │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 6. AUTH SERVICE PROCESSING                      │
│    File: services/auth.service.ts               │
│    Function: login()                            │
│                                                 │
│    Request:                                     │
│    POST /auth/login                             │
│    {                                            │
│      email_or_username: "user@example.com",    │
│      password: "password123"                   │
│    }                                            │
│                                                 │
│    Response:                                    │
│    {                                            │
│      access_token: "eyJhbGc...",               │
│      refresh_token: "eyJhbGc...",              │
│      user: {                                   │
│        id: 1,                                  │
│        email: "user@example.com",              │
│        username: "johndoe",                    │
│        full_name: "John Doe",                  │
│        organization: "Acme Inc",               │
│        user_type: "individual",                │
│        is_active: true,                        │
│        is_verified: true,                      │
│        created_at: "2025-01-01T00:00:00Z",     │
│        updated_at: "2025-01-01T00:00:00Z",     │
│        last_login: "2025-11-13T10:30:00Z"      │
│      }                                         │
│    }                                            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 7. SAVE TOKENS                                  │
│    Function: saveAuthData()                     │
│                                                 │
│    localStorage:                                │
│    • purana_access_token → "eyJhbGc..."       │
│    • purana_refresh_token → "eyJhbGc..."      │
│    • purana_user_data → JSON.stringify(user)   │
│                                                 │
│    document.cookie:                             │
│    • purana_access_token; max-age=604800       │
│    • purana_refresh_token; max-age=2592000     │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 8. UPDATE STATE & REDIRECT                      │
│    - setUser(response.user)                     │
│    - setIsAuthenticated(true)                   │
│    - router.push('/success')                    │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 9. SUCCESS PAGE LOADS                           │
│    File: success/page.tsx                       │
│                                                 │
│    useEffect(() => {                            │
│      fetchUserProfile(); // GET /auth/me        │
│    }, []);                                      │
│                                                 │
│    Displays:                                    │
│    ✓ Welcome message                           │
│    ✓ User avatar (initial)                     │
│    ✓ Full name, email, username                │
│    ✓ Organization                              │
│    ✓ User type badge                           │
│    ✓ Active/Verified status                    │
│    ✓ Timestamps (created, updated, last login) │
│    ✓ Action buttons (Dashboard, Logout)        │
└─────────────────────────────────────────────────┘
```

### Error Handling:

```typescript
// Possible errors during login:

// 1. Validation Errors (Client-side)
{
  email_or_username: "Email or username is required",
  password: "Password is required"
}

// 2. API Errors (Server-side)
{
  message: "Invalid credentials",
  errors: {
    email_or_username: ["User not found"],
    password: ["Incorrect password"]
  }
}

// 3. Network Errors
{
  message: "Network error. Please try again."
}
```

---

## 🛡️ Protected Routes Flow

### Route Protection with Proxy Middleware

```
User Navigates to /home
        ↓
┌─────────────────────────────────────────────────┐
│ 1. PROXY INTERCEPTS REQUEST                     │
│    File: src/proxy.ts                           │
│    Function: proxy(request)                     │
│                                                 │
│    Triggered BEFORE page renders                │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 2. CHECK ROUTE TYPE                             │
│                                                 │
│    Protected Routes:                            │
│    ['/home', '/profile', '/activity',           │
│     '/playground', '/billing', '/success']      │
│                                                 │
│    Auth Routes:                                 │
│    ['/login', '/register']                      │
│                                                 │
│    const isProtectedRoute =                     │
│      protectedRoutes.some(route =>              │
│        pathname.startsWith(route)               │
│      );                                         │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 3. CHECK AUTHENTICATION TOKEN                   │
│                                                 │
│    const token =                                │
│      request.cookies.get('purana_access_token') │
│        ?.value;                                 │
│                                                 │
│    Token exists? → User is authenticated        │
│    No token? → User is NOT authenticated        │
└─────────────────────┬───────────────────────────┘
                      ▼
        ┌─────────────┴─────────────┐
        ▼                           ▼
┌──────────────────┐      ┌──────────────────┐
│ SCENARIO A:      │      │ SCENARIO B:      │
│ Protected Route  │      │ Auth Route       │
│ WITHOUT Token    │      │ WITH Token       │
└────────┬─────────┘      └────────┬─────────┘
         ▼                         ▼
┌──────────────────┐      ┌──────────────────┐
│ REDIRECT TO:     │      │ REDIRECT TO:     │
│ /login?redirect= │      │ /home            │
│ {pathname}       │      │                  │
│                  │      │ (Sudah login,    │
│ (Belum login,    │      │  jangan ke       │
│  perlu login     │      │  login/register) │
│  dulu)           │      │                  │
└──────────────────┘      └──────────────────┘

        ┌─────────────┴─────────────┐
        ▼                           ▼
┌──────────────────┐      ┌──────────────────┐
│ SCENARIO C:      │      │ SCENARIO D:      │
│ Protected Route  │      │ Public Route     │
│ WITH Token       │      │                  │
└────────┬─────────┘      └────────┬─────────┘
         ▼                         ▼
┌──────────────────┐      ┌──────────────────┐
│ ALLOW ACCESS     │      │ ALLOW ACCESS     │
│ NextResponse.    │      │ NextResponse.    │
│ next()           │      │ next()           │
└──────────────────┘      └──────────────────┘
```

### Proxy Code Breakdown:

```typescript
// src/proxy.ts

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get('purana_access_token')?.value;

  // Check if current path is protected
  const isProtectedRoute = protectedRoutes.some(route => 
    pathname.startsWith(route)
  );
  
  // Check if current path is auth route
  const isAuthRoute = authRoutes.some(route => 
    pathname.startsWith(route)
  );

  // SCENARIO A: Accessing protected route without token
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname); // Save intended destination
    return NextResponse.redirect(loginUrl);
  }

  // SCENARIO B: Accessing auth route when already logged in
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

  // SCENARIO C & D: Allow access
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/home/:path*',
    '/profile/:path*',
    '/activity/:path*',
    '/playground/:path*',
    '/billing/:path*',
    '/success',
    '/login',
    '/register',
  ],
};
```

### Real-World Examples:

**Example 1: User tries to access /home without logging in**
```
Request: GET /home
Cookie: (none)

Proxy Check:
- isProtectedRoute('/home') → TRUE
- token → undefined
- Redirect to: /login?redirect=%2Fhome

After login:
- Check redirect param
- Redirect to /home (original destination)
```

**Example 2: Logged-in user tries to access /login**
```
Request: GET /login
Cookie: purana_access_token=eyJhbGc...

Proxy Check:
- isAuthRoute('/login') → TRUE
- token → "eyJhbGc..."
- Redirect to: /home
```

**Example 3: Logged-in user accesses /profile**
```
Request: GET /profile
Cookie: purana_access_token=eyJhbGc...

Proxy Check:
- isProtectedRoute('/profile') → TRUE
- token → "eyJhbGc..."
- Allow: NextResponse.next()
- Page renders normally
```

---

## 🔄 Token Refresh Flow

### Auto-Refresh on 401 Errors

```
┌─────────────────────────────────────────────────┐
│ 1. API REQUEST WITH EXPIRED TOKEN               │
│                                                 │
│    Any API call (e.g., GET /auth/me)           │
│    Headers: {                                   │
│      Authorization: "Bearer expired_token"     │
│    }                                            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 2. AXIOS REQUEST INTERCEPTOR                    │
│    File: lib/api/client.ts                      │
│                                                 │
│    // Before request is sent                    │
│    config.headers.Authorization =               │
│      `Bearer ${access_token}`;                  │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 3. API RESPONDS WITH 401 UNAUTHORIZED           │
│                                                 │
│    Response: {                                  │
│      status: 401,                               │
│      message: "Token expired"                   │
│    }                                            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 4. AXIOS RESPONSE INTERCEPTOR CATCHES ERROR     │
│    File: lib/api/client.ts                      │
│                                                 │
│    if (error.response?.status === 401) {        │
│      // Check if not already retrying           │
│      if (!originalRequest._retry) {             │
│        originalRequest._retry = true;           │
│        // Attempt token refresh                 │
│      }                                          │
│    }                                            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 5. GET REFRESH TOKEN FROM STORAGE               │
│                                                 │
│    const refreshToken =                         │
│      localStorage.getItem('purana_refresh_token');│
│                                                 │
│    if (!refreshToken) {                         │
│      // No refresh token → Force logout         │
│      return Promise.reject(error);              │
│    }                                            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 6. CALL REFRESH TOKEN ENDPOINT                  │
│    File: services/auth.service.ts               │
│    Function: refreshToken()                     │
│                                                 │
│    Request:                                     │
│    POST /auth/refresh                           │
│    {                                            │
│      refresh_token: "eyJhbGc..."               │
│    }                                            │
│                                                 │
│    Response:                                    │
│    {                                            │
│      access_token: "new_jwt_token",            │
│      refresh_token: "new_refresh_token"        │
│    }                                            │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 7. UPDATE TOKENS IN STORAGE                     │
│                                                 │
│    localStorage:                                │
│    • purana_access_token → new_jwt_token       │
│    • purana_refresh_token → new_refresh_token  │
│                                                 │
│    document.cookie:                             │
│    • purana_access_token → new_jwt_token       │
│    • purana_refresh_token → new_refresh_token  │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 8. RETRY ORIGINAL REQUEST                       │
│                                                 │
│    originalRequest.headers.Authorization =      │
│      `Bearer ${new_access_token}`;              │
│                                                 │
│    return apiClient(originalRequest);           │
│    // Request succeeds with new token           │
└─────────────────────────────────────────────────┘
```

### Code Implementation:

```typescript
// lib/api/client.ts - Response Interceptor

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 and not already retried
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Get refresh token
        const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
        
        if (!refreshToken) {
          // No refresh token → logout
          window.location.href = '/login';
          return Promise.reject(error);
        }

        // Call refresh endpoint
        const { authService } = await import('@/services/auth.service');
        const tokenData = await authService.refreshToken(refreshToken);

        // Update Authorization header
        originalRequest.headers.Authorization = 
          `Bearer ${tokenData.access_token}`;

        // Retry original request
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed → logout
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

### Token Lifecycle:

```
┌──────────────────────────────────────────────────────────┐
│                     TOKEN LIFECYCLE                       │
└──────────────────────────────────────────────────────────┘

Time: 0min          Access Token Created (expires in 60min)
                    Refresh Token Created (expires in 30 days)
  │
  │ ─────────────── User makes API calls ───────────────
  │
  ▼
Time: 59min         Access token still valid
  │
  ▼
Time: 61min         Access token EXPIRED
  │                 ↓
  │                 API returns 401
  │                 ↓
  │                 Auto-refresh triggered
  │                 ↓
  │                 New access token issued
  │                 ↓
  │                 Original request retried
  │                 ↓
  │                 Request succeeds ✓
  │
  ▼
Time: 30 days       Refresh token EXPIRED
  │                 ↓
  │                 Refresh fails
  │                 ↓
  │                 User logged out
  │                 ↓
  │                 Redirect to /login
  ▼
```

---

## 🚪 Logout Flow

```
User Clicks "Logout" Button
        ↓
┌─────────────────────────────────────────────────┐
│ 1. TRIGGER LOGOUT FUNCTION                      │
│    File: Any page with logout button            │
│                                                 │
│    const { logout } = useAuth();                │
│    <button onClick={logout}>Logout</button>     │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 2. CALL useAuth.logout()                        │
│    File: hooks/useAuth.ts                       │
│                                                 │
│    const logout = useCallback(async () => {     │
│      setIsLoading(true);                        │
│      try {                                      │
│        await authService.logout();              │
│        // ... rest of code                      │
│      }                                          │
│    }, [router]);                                │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 3. AUTH SERVICE LOGOUT                          │
│    File: services/auth.service.ts               │
│    Function: logout()                           │
│                                                 │
│    Step 1: Call API logout endpoint             │
│    POST /auth/logout                            │
│    (Invalidates token on server)                │
│                                                 │
│    Step 2: Clear client-side data                │
│    this.clearAuthData();                        │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 4. CLEAR AUTH DATA                              │
│    Function: clearAuthData()                    │
│                                                 │
│    localStorage.removeItem():                   │
│    ✗ purana_access_token                        │
│    ✗ purana_refresh_token                       │
│    ✗ purana_user_data                           │
│                                                 │
│    document.cookie (set max-age=0):             │
│    ✗ purana_access_token                        │
│    ✗ purana_refresh_token                       │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 5. UPDATE REACT STATE                           │
│    File: hooks/useAuth.ts                       │
│                                                 │
│    setUser(null);                               │
│    setIsAuthenticated(false);                   │
│    setIsLoading(false);                         │
└─────────────────────┬───────────────────────────┘
                      ▼
┌─────────────────────────────────────────────────┐
│ 6. REDIRECT TO LOGIN                            │
│                                                 │
│    router.push(ROUTES.LOGIN);                   │
│    // User is now on /login page                │
└─────────────────────────────────────────────────┘
```

### Code Implementation:

```typescript
// hooks/useAuth.ts
const logout = useCallback(async () => {
  setIsLoading(true);
  try {
    // Call API to invalidate token on server
    await authService.logout();
    
    // Clear local state
    setUser(null);
    setIsAuthenticated(false);
    
    // Redirect to login
    router.push(ROUTES.LOGIN);
  } catch (error) {
    console.error('Logout error:', error);
    
    // Even if API call fails, clear local data
    setUser(null);
    setIsAuthenticated(false);
    router.push(ROUTES.LOGIN);
  } finally {
    setIsLoading(false);
  }
}, [router]);
```

```typescript
// services/auth.service.ts
async logout(): Promise<void> {
  try {
    // Call API logout endpoint
    await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Always clear data, even if API call fails
    this.clearAuthData();
  }
}

private clearAuthData(): void {
  if (typeof window === 'undefined') return;

  // Clear localStorage
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  
  // Clear cookies
  document.cookie = 'purana_access_token=; path=/; max-age=0';
  document.cookie = 'purana_refresh_token=; path=/; max-age=0';
}
```

---

## 📊 Data Flow Diagram

### Complete Application Data Flow:

```
┌────────────────────────────────────────────────────────────────┐
│                        USER INTERFACE                          │
│  (Pages: login, register, success, dashboard, profile, etc.)   │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ User Actions (clicks, form submit)
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                      REACT COMPONENTS                          │
│     (UI Components: Button, Input, Forms, Cards, etc.)         │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ Event Handlers (onChange, onClick, onSubmit)
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                       CUSTOM HOOKS                             │
│  useAuth() → Authentication state & operations                 │
│  useUser() → User data management                              │
│  useAPI() → Generic API calls                                  │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ Function Calls (login, register, logout, etc.)
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                     BUSINESS LOGIC                             │
│  authService → Authentication operations                       │
│  Other services → Future feature services                      │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ HTTP Requests
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                      API CLIENT                                │
│  axios instance with interceptors                              │
│  • Request: Add auth headers                                   │
│  • Response: Handle errors, refresh tokens                     │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ HTTPS Requests
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                     EXTERNAL API                               │
│         https://purana-api.elginbrian.com/api/v1              │
│  Endpoints:                                                    │
│  • POST /auth/register                                         │
│  • POST /auth/login                                            │
│  • POST /auth/logout                                           │
│  • POST /auth/refresh                                          │
│  • GET /auth/me                                                │
│  • POST /auth/forgot-password                                  │
│  • POST /auth/reset-password                                   │
│  • POST /auth/change-password                                  │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ JSON Response
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                    RESPONSE PROCESSING                         │
│  • Parse JSON                                                  │
│  • Type checking (TypeScript)                                  │
│  • Error handling                                              │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ Return data
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                      DATA STORAGE                              │
│  localStorage:                                                 │
│  • purana_access_token                                         │
│  • purana_refresh_token                                        │
│  • purana_user_data                                            │
│                                                                │
│  Cookies:                                                      │
│  • purana_access_token (for middleware)                        │
│  • purana_refresh_token                                        │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ Update state
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                      REACT STATE                               │
│  useState/useCallback updates:                                 │
│  • user → User object or null                                  │
│  • isAuthenticated → boolean                                   │
│  • isLoading → boolean                                         │
└───────────────┬────────────────────────────────────────────────┘
                │
                │ Re-render
                │
                ▼
┌────────────────────────────────────────────────────────────────┐
│                     UI UPDATE                                  │
│  • Show/hide elements based on auth state                      │
│  • Display user data                                           │
│  • Navigation changes                                          │
└────────────────────────────────────────────────────────────────┘
```

---

## 🔗 File Dependencies

### Dependency Graph:

```
┌─────────────────────────────────────────────────────────────────┐
│                         PAGES LAYER                             │
│  login/page.tsx, register/page.tsx, success/page.tsx, etc.      │
└───┬─────────────────────────────────────────────────────────────┘
    │
    ├─→ hooks/useAuth.ts ───────────────────────────────────────┐
    │                                                            │
    ├─→ components/ui/Input.tsx                                 │
    │                                                            │
    ├─→ components/ui/Button.tsx                                │
    │                                                            │
    └─→ lib/utils/validation.ts                                 │
                                                                 │
┌────────────────────────────────────────────────────────────────▼┐
│                         HOOKS LAYER                             │
│  hooks/useAuth.ts, hooks/useUser.ts, hooks/useAPI.ts            │
└───┬─────────────────────────────────────────────────────────────┘
    │
    ├─→ services/auth.service.ts ────────────────────────────────┐
    │                                                            │
    ├─→ types/auth.ts                                            │
    │                                                            │
    ├─→ types/user.ts                                            │
    │                                                            │
    └─→ lib/constanst.ts                                         │
                                                                 │
┌────────────────────────────────────────────────────────────────▼┐
│                       SERVICES LAYER                            │
│  services/auth.service.ts                                       │
└───┬─────────────────────────────────────────────────────────────┘
    │
    ├─→ lib/api/client.ts ───────────────────────────────────────┐
    │                                                            │
    ├─→ lib/api/endpoints.ts                                     │
    │                                                            │
    ├─→ types/auth.ts                                            │
    │                                                            │
    ├─→ types/user.ts                                            │
    │                                                            │
    └─→ lib/constanst.ts                                         │
                                                                 │
┌────────────────────────────────────────────────────────────────▼┐
│                      API CLIENT LAYER                           │
│  lib/api/client.ts                                              │
└───┬─────────────────────────────────────────────────────────────┘
    │
    ├─→ axios (external library)                                 │
    │                                                            │
    ├─→ lib/constanst.ts                                         │
    │                                                            │
    └─→ types/api.ts                                             │
                                                                 │
┌────────────────────────────────────────────────────────────────▼┐
│                         TYPES LAYER                             │
│  types/api.ts, types/auth.ts, types/user.ts                     │
└─────────────────────────────────────────────────────────────────┘
```

### Import Chain Example (Login Flow):

```typescript
// 1. Page imports hook
// login/page.tsx
import { useAuth } from '@/hooks/useAuth';

// 2. Hook imports service
// hooks/useAuth.ts
import { authService } from '@/services/auth.service';
import type { LoginRequest } from '@/types/auth';

// 3. Service imports API client & types
// services/auth.service.ts
import apiClient from '@/lib/api/client';
import { API_ENDPOINTS } from '@/lib/api/endpoints';
import { STORAGE_KEYS } from '@/lib/constanst';
import type { LoginRequest, AuthResponse } from '@/types/auth';

// 4. API client imports axios & constants
// lib/api/client.ts
import axios from 'axios';
import { API_BASE_URL, STORAGE_KEYS } from '@/lib/constanst';

// 5. Constants imports environment
// lib/constanst.ts
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
```

---

## 🌐 API Integration

### API Endpoints Overview:

| Method | Endpoint | Purpose | Request Body | Response |
|--------|----------|---------|--------------|----------|
| POST | `/auth/register` | Register new user | RegisterRequest | AuthResponse |
| POST | `/auth/login` | Login user | LoginRequest | AuthResponse |
| POST | `/auth/logout` | Logout user | None | MessageResponse |
| POST | `/auth/refresh` | Refresh token | RefreshTokenRequest | RefreshTokenResponse |
| GET | `/auth/me` | Get current user | None | User |
| POST | `/auth/forgot-password` | Request reset code | ForgotPasswordRequest | MessageResponse |
| POST | `/auth/reset-password` | Reset password | ResetPasswordRequest | MessageResponse |
| POST | `/auth/change-password` | Change password | ChangePasswordRequest | MessageResponse |

### Type Definitions:

```typescript
// types/auth.ts

export interface RegisterRequest {
  email: string;
  username: string;
  full_name: string;
  organization: string;
  password: string;
}

export interface LoginRequest {
  email_or_username: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user?: User;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token: string;
}
```

```typescript
// types/user.ts

export interface User {
  id: number;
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

export type UserType = 'individual' | 'organization' | 'admin';
```

```typescript
// types/api.ts

export interface ApiResponse<T = any> {
  data: T;
  message?: string;
  status?: number;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status?: number;
}
```

### API Request Flow:

```typescript
// Example: Login Request

// 1. Component calls hook
const { login } = useAuth();
await login({ 
  email_or_username: 'user@example.com', 
  password: 'password123' 
});

// 2. Hook calls service
// hooks/useAuth.ts
const response = await authService.login(credentials);

// 3. Service makes API call
// services/auth.service.ts
const response = await apiClient.post<AuthResponse>(
  API_ENDPOINTS.AUTH.LOGIN,  // '/auth/login'
  data                        // { email_or_username, password }
);

// 4. API client adds headers
// lib/api/client.ts
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 5. HTTP Request sent
// POST https://purana-api.elginbrian.com/api/v1/auth/login
// Headers:
//   Content-Type: application/json
//   Authorization: Bearer eyJhbGc... (if exists)
// Body:
//   {
//     "email_or_username": "user@example.com",
//     "password": "password123"
//   }

// 6. API Response received
// {
//   "access_token": "eyJhbGciOiJIUzI1NiIs...",
//   "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
//   "user": {
//     "id": 1,
//     "email": "user@example.com",
//     "username": "johndoe",
//     "full_name": "John Doe",
//     ...
//   }
// }

// 7. Response interceptor processes
// lib/api/client.ts
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Handle 401, 422, 500, etc.
  }
);

// 8. Service saves data
this.saveAuthData(response.data);

// 9. Hook updates state
setUser(response.user);
setIsAuthenticated(true);

// 10. Component redirects
router.push('/success');
```

---

## 🎯 Summary

### Key Concepts:

1. **Layered Architecture**
   - Presentation → Business Logic → Data Access → API
   - Clear separation of concerns
   - Easy to test and maintain

2. **Type Safety**
   - TypeScript interfaces for all data
   - Compile-time error checking
   - Better IDE autocomplete

3. **Token Management**
   - Dual storage: localStorage + cookies
   - Auto-refresh on 401 errors
   - Secure logout clears all data

4. **Route Protection**
   - Proxy middleware intercepts requests
   - Cookie-based authentication check
   - Automatic redirects

5. **State Management**
   - React hooks for local state
   - Custom hooks for reusable logic
   - Context for global state (if needed)

6. **Error Handling**
   - Client-side validation
   - Server-side validation
   - Network error handling
   - User-friendly error messages

---

## 🚀 Next Steps

For developers working with this codebase:

1. **Read this documentation** to understand the flow
2. **Follow the patterns** established in existing code
3. **Add new features** following the layered architecture
4. **Write tests** for critical flows
5. **Update documentation** when making changes

---

**Happy Coding! 🎉**

