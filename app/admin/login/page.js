'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { LogIn, AlertCircle, Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      router.push('/admin');
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center hero-bg grid-bg px-4">
      <div className="w-full max-w-sm">
        {/* Logo card */}
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-border bg-paper shadow-card">
            <Image
              src="/images/fevicon.png"
              alt="Mahakali Infotech Logo"
              fill
              sizes="80px"
              className="object-contain p-1"
              priority
            />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-ink-900">{BUSINESS.name}</p>
            <p className="text-sm text-ink-500">Admin Panel</p>
          </div>
        </div>

        {/* Login card */}
        <div className="card overflow-hidden">
          <div className="h-1 w-full bg-gradient-to-r from-circuit-500 via-electric-500 to-amber-500" />
          <div className="p-6">
            <h1 className="font-display text-lg font-bold text-ink-900">Sign in to continue</h1>
            <p className="mt-1 text-xs text-ink-500">Enter your admin credentials below</p>

            <form onSubmit={onSubmit} className="mt-5 space-y-4">
              <div>
                <label className="label" htmlFor="admin-email">Email Address</label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input
                    id="admin-email"
                    type="email"
                    required
                    autoComplete="email"
                    className="input pl-10"
                    placeholder="admin@example.com"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="label" htmlFor="admin-password">Password</label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                  <input
                    id="admin-password"
                    type={showPass ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    className="input pl-10 pr-10"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700 transition-colors"
                    tabIndex={-1}
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 rounded-xl border border-error-500/20 bg-error-50 px-4 py-3">
                  <AlertCircle className="h-4 w-4 shrink-0 text-error-500" />
                  <p className="text-sm font-medium text-error-500">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center"
                id="admin-login-btn"
              >
                <LogIn className="h-4 w-4" />
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-ink-400">
          {BUSINESS.name} · Admin Only
        </p>
      </div>
    </div>
  );
}
