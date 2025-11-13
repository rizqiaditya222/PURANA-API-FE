'use client';

/**
 * SUCCESS PAGE
 * Halaman yang menampilkan user profile setelah berhasil login
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { authService } from '@/services/auth.service';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/lib/constanst';
import type { User } from '@/types/user';

export default function SuccessPage() {
  const router = useRouter();
  const { user: authUser, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [userProfile, setUserProfile] = useState<User | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(false);
  const [error, setError] = useState('');

  // Fetch user profile dari API
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!isAuthenticated) {
        router.push(ROUTES.LOGIN);
        return;
      }

      setIsLoadingProfile(true);
      try {
        const profile = await authService.getCurrentUser();
        setUserProfile(profile);
        setError('');
      } catch (err: any) {
        setError(err.message || 'Gagal mengambil data profil');
        // Fallback ke data dari useAuth jika fetch gagal
        setUserProfile(authUser);
      } finally {
        setIsLoadingProfile(false);
      }
    };

    if (!authLoading) {
      fetchUserProfile();
    }
  }, [isAuthenticated, authLoading, authUser, router]);

  const handleLogout = async () => {
    await logout();
  };

  const handleGoToDashboard = () => {
    router.push(ROUTES.DASHBOARD);
  };

  // Loading state
  if (authLoading || isLoadingProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-blue-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Memuat data profil...</p>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const displayUser = userProfile || authUser;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Success Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full mb-4 animate-bounce">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Login Berhasil! 🎉
          </h1>
          <p className="text-gray-600">
            Selamat datang kembali, {displayUser?.full_name || 'User'}!
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg">
            <p className="text-sm">⚠️ {error}</p>
            <p className="text-xs mt-1">Menampilkan data dari cache lokal.</p>
          </div>
        )}

        {/* User Profile Card */}
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden mb-6">
          {/* Header dengan gradient */}
          <div className="bg-gradient-to-r from-primary to-blue-600 px-8 py-6">
            <h2 className="text-2xl font-bold text-white">Profil Pengguna</h2>
            <p className="text-blue-100 text-sm mt-1">Informasi akun Anda</p>
          </div>

          {/* Profile Content */}
          <div className="px-8 py-6 space-y-6">
            {/* User Avatar & Name */}
            <div className="flex items-center space-x-4 pb-6 border-b">
              <div className="w-20 h-20 bg-gradient-to-br from-primary to-blue-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                {displayUser?.full_name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">
                  {displayUser?.full_name}
                </h3>
                <p className="text-gray-500">@{displayUser?.username}</p>
              </div>
            </div>

            {/* Profile Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Email
                </label>
                <p className="text-gray-900 font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {displayUser?.email}
                </p>
              </div>

              {/* Organization */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Organisasi
                </label>
                <p className="text-gray-900 font-medium flex items-center">
                  <svg className="w-5 h-5 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {displayUser?.organization}
                </p>
              </div>

              {/* User ID */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  User ID
                </label>
                <p className="text-gray-900 font-mono text-sm">
                  {displayUser?.id}
                </p>
              </div>

              {/* User Type */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Tipe User
                </label>
                <p className="text-gray-900 font-medium">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                    {displayUser?.user_type}
                  </span>
                </p>
              </div>
            </div>

            {/* Status Badges */}
            <div className="pt-4 border-t">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-3">
                Status Akun
              </label>
              <div className="flex flex-wrap gap-3">
                {/* Active Status */}
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${displayUser?.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  <span className="text-sm text-gray-700">
                    {displayUser?.is_active ? 'Aktif' : 'Tidak Aktif'}
                  </span>
                </div>

                {/* Verified Status */}
                <div className="flex items-center space-x-2">
                  {displayUser?.is_verified ? (
                    <>
                      <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-700">Terverifikasi</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-700">Belum Terverifikasi</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Timestamps */}
            <div className="pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                  Terdaftar
                </label>
                <p className="text-gray-700">
                  {displayUser?.created_at ? new Date(displayUser.created_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  }) : '-'}
                </p>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                  Terakhir Update
                </label>
                <p className="text-gray-700">
                  {displayUser?.updated_at ? new Date(displayUser.updated_at).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  }) : '-'}
                </p>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide block mb-1">
                  Login Terakhir
                </label>
                <p className="text-gray-700">
                  {displayUser?.last_login ? new Date(displayUser.last_login).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  }) : 'Baru saja'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleGoToDashboard}
            variant="primary"
            fullWidth
            className="flex-1"
          >
            <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Ke Dashboard
          </Button>
          <Button
            onClick={handleLogout}
            variant="secondary"
            fullWidth
            className="flex-1"
          >
            <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </Button>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <svg className="w-6 h-6 text-blue-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">Data profil telah berhasil dimuat dari server!</p>
              <p className="text-blue-700">
                Endpoint: <code className="bg-blue-100 px-2 py-0.5 rounded text-xs">GET /auth/me</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
