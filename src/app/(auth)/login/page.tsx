'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { validateLoginForm } from '@/lib/utils/validation';
import { ROUTES } from '@/lib/constanst';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { ApiError } from '@/types/api';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email_or_username: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');

    const validationErrors = validateLoginForm(
      formData.email_or_username,
      formData.password
    );

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      await login(formData);
      router.push('/success');
    } catch (error) {
      const err = error as ApiError;
      setApiError(err.message || 'Login gagal. Periksa email/username dan password Anda.');
      
      if (err.errors) {
        const fieldErrors: Record<string, string> = {};
        Object.entries(err.errors).forEach(([key, messages]) => {
          fieldErrors[key] = messages[0];
        });
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Masuk ke Akun Anda
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Belum punya akun?{' '}
            <Link href={ROUTES.REGISTER} className="font-medium text-primary hover:text-primary/80">
              Daftar di sini
            </Link>
          </p>
        </div>

        {/* Form */}
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {/* API Error */}
          {apiError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
              {apiError}
            </div>
          )}

          <div className="space-y-4">
            <Input
              label="Email atau Username"
              type="text"
              value={formData.email_or_username}
              onChange={(e) => handleChange('email_or_username', e.target.value)}
              error={errors.email_or_username}
              placeholder="user@example.com atau username"
              disabled={isLoading}
              autoComplete="username"
            />

            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={errors.password}
              placeholder="••••••••"
              disabled={isLoading}
              autoComplete="current-password"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                Ingat saya
              </label>
            </div>

            <Link href="/forgot-password" className="text-sm font-medium text-primary hover:text-primary/80">
              Lupa password?
            </Link>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            fullWidth
          >
            {isLoading ? 'Memproses...' : 'Masuk'}
          </Button>
        </form>

        {/* Test Info */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm font-medium text-blue-900">Info Testing:</p>
          <p className="text-xs text-blue-700 mt-1">
            Gunakan email/username dan password yang sudah terdaftar di API
          </p>
        </div>
      </div>
    </div>
  );
}
