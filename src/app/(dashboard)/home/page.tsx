/**
 * HOME PAGE (Dashboard)
 * Halaman utama setelah login
 */

'use client';

import { useAuth } from '@/hooks/useAuth';
import Link from 'next/link';

export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.full_name || user?.username || 'User'}! 👋
        </h2>
        <p className="text-gray-600">
          You're logged in and ready to explore the dashboard.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          href="/profile"
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 hover:bg-blue-100 transition"
        >
          <div className="text-blue-600 text-3xl mb-2">👤</div>
          <h3 className="font-semibold text-gray-900">Profile</h3>
          <p className="text-sm text-gray-600">View your profile</p>
        </Link>

        <Link
          href="/activity"
          className="bg-green-50 border border-green-200 rounded-lg p-6 hover:bg-green-100 transition"
        >
          <div className="text-green-600 text-3xl mb-2">📊</div>
          <h3 className="font-semibold text-gray-900">Activity</h3>
          <p className="text-sm text-gray-600">Check your activity</p>
        </Link>

        <Link
          href="/playground"
          className="bg-purple-50 border border-purple-200 rounded-lg p-6 hover:bg-purple-100 transition"
        >
          <div className="text-purple-600 text-3xl mb-2">🎮</div>
          <h3 className="font-semibold text-gray-900">Playground</h3>
          <p className="text-sm text-gray-600">Try features</p>
        </Link>

        <Link
          href="/billing"
          className="bg-orange-50 border border-orange-200 rounded-lg p-6 hover:bg-orange-100 transition"
        >
          <div className="text-orange-600 text-3xl mb-2">💳</div>
          <h3 className="font-semibold text-gray-900">Billing</h3>
          <p className="text-sm text-gray-600">Manage billing</p>
        </Link>
      </div>

      {/* User Info Card */}
      {user && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{user.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Username</p>
              <p className="font-medium text-gray-900">{user.username}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Organization</p>
              <p className="font-medium text-gray-900">{user.organization || '-'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">User Type</p>
              <p className="font-medium text-gray-900 capitalize">{user.user_type}</p>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
