'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Lock, Mail } from 'lucide-react';
import { login } from '@/lib/rbac';
import { seedIfNeeded } from '@/lib/rbacSeed';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    seedIfNeeded();
    const user = login(email, password);

    if (user && user.role === 'admin') {
      router.push('/admin/dashboard');
    } else if (user) {
      setError('Access denied. Admin accounts only.');
    } else {
      setError('Invalid email or password.');
    }

    setLoading(false);
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: '#F8F9FC' }}>
      <div className="w-full max-w-md">
        {/* Card */}
        <div
          className="rounded-2xl p-8 shadow-lg"
          style={{ background: '#FFFFFF', boxShadow: '0 4px 24px rgba(10,22,40,0.08)' }}>
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Surya Homes</h1>
            <p className="text-gray-600">Admin Login</p>
          </div>

          {/* Error Message */}
          {error && (
            <div
              className="mb-6 p-4 rounded-lg flex gap-3 items-start"
              style={{
                background: 'rgba(239, 68, 68, 0.1)',
                borderLeft: '4px solid #EF4444',
              }}>
              <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <p className="text-red-700 text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@suryahomes.in"
                  className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                  style={{ borderColor: '#E2E6F0', background: '#FFFFFF' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#C9A84C')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '#E2E6F0')}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 border rounded-lg focus:outline-none transition-colors"
                  style={{ borderColor: '#E2E6F0', background: '#FFFFFF' }}
                  onFocus={(e) => (e.currentTarget.style.borderColor = '#C9A84C')}
                  onBlur={(e) => (e.currentTarget.style.borderColor = '#E2E6F0')}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg font-semibold text-white transition-all duration-200 mt-6"
              style={{ background: '#C9A84C', opacity: loading ? 0.7 : 1 }}
              onMouseEnter={(e) => {
                if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#A8872E';
              }}
              onMouseLeave={(e) => {
                if (!loading) (e.currentTarget as HTMLButtonElement).style.background = '#C9A84C';
              }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Help Text */}
          <div className="mt-6 p-4 rounded-lg" style={{ background: '#F1F3F8' }}>
            <p className="text-xs text-gray-600">
              <strong>Demo Credentials:</strong><br />
              Email: <code className="text-gray-900 font-mono">admin@suryahomes.in</code><br />
              Password: <code className="text-gray-900 font-mono">admin123</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
