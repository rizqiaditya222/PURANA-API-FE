/**
 * PROXY (MIDDLEWARE)
 * Next.js proxy untuk route protection
 * Menggantikan middleware.ts sesuai konvensi Next.js terbaru
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Protected routes (membutuhkan authentication)
const protectedRoutes = ['/home', '/profile', '/activity', '/playground', '/billing', '/success'];

// Auth routes (redirect ke dashboard jika sudah login)
const authRoutes = ['/login', '/register'];

export default function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const token = request.cookies.get('purana_access_token')?.value;

  // Check if accessing protected route
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));
  const isAuthRoute = authRoutes.some(route => pathname.startsWith(route));

  // Redirect to login if accessing protected route without token
  if (isProtectedRoute && !token) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect to dashboard if accessing auth routes with token
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/home', request.url));
  }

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
