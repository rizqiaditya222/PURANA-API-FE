'use client';


import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { validateRegisterForm } from '@/lib/utils/validation';
import { ROUTES } from '@/lib/constanst';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import type { RegisterRequest } from '@/types/auth';
import type { ApiError } from '@/types/api';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [formData, setFormData] = useState<RegisterRequest>({
    email: '',
    username: '',
    full_name: '',
    organization: '',
    password: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (field: keyof RegisterRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError('');

    // Validasi client-side
    const validationErrors = validateRegisterForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      await register(formData);
      // Redirect ke success page untuk menampilkan user profile

    } catch (error) {
      const err = error as ApiError;
      setApiError(err.message || 'Registrasi gagal. Silakan coba lagi.');
      
      // Handle field-specific errors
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
            Buat Akun Baru
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Sudah punya akun?{' '}
            <Link href={ROUTES.LOGIN} className="font-medium text-primary hover:text-primary/80">
              Masuk di sini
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
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={errors.email}
              placeholder="user@example.com"
              disabled={isLoading}
              autoComplete="email"
            />

            <Input
              label="Username"
              type="text"
              value={formData.username}
              onChange={(e) => handleChange('username', e.target.value)}
              error={errors.username}
              placeholder="johndoe"
              disabled={isLoading}
              autoComplete="username"
            />

            <Input
              label="Nama Lengkap"
              type="text"
              value={formData.full_name}
              onChange={(e) => handleChange('full_name', e.target.value)}
              error={errors.full_name}
              placeholder="John Doe"
              disabled={isLoading}
              autoComplete="name"
            />

            <Input
              label="Organisasi"
              type="text"
              value={formData.organization}
              onChange={(e) => handleChange('organization', e.target.value)}
              error={errors.organization}
              placeholder="University of Indonesia"
              disabled={isLoading}
              autoComplete="organization"
            />

            <Input
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              error={errors.password}
              placeholder="••••••••"
              disabled={isLoading}
              autoComplete="new-password"
            />
          </div>

          <div className="text-xs text-gray-600">
            <p>Password harus memenuhi kriteria:</p>
            <ul className="list-disc ml-5 mt-1 space-y-1">
              <li>Minimal 8 karakter</li>
              <li>Mengandung huruf besar dan kecil</li>
              <li>Mengandung angka</li>
            </ul>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            fullWidth
          >
            {isLoading ? 'Memproses...' : 'Daftar'}
          </Button>
        </form>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
          <p className="text-sm font-medium text-blue-900">Info Testing:</p>
          <p className="text-xs text-blue-700 mt-1">
            Form ini akan mengirim data ke: <code className="bg-blue-100 px-1 rounded">{ROUTES.REGISTER}</code>
          </p>
        </div>
      </div>
    </div>
  );
}
