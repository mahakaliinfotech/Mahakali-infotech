import { NextResponse } from 'next/server';
import { SESSION_COOKIE } from '@/lib/session-cookie';

// Middleware runs on the Edge runtime, where `jsonwebtoken` (Node crypto) is
// unreliable, so this only does a cheap "cookie present?" redirect. The
// actual signature verification happens server-side (Node.js runtime) in
// app/admin/(protected)/layout.js and in every mutating API route via
// lib/auth.js's getSession() — that's the real enforcement boundary.
export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (pathname === '/admin/login') return NextResponse.next();

  const hasSession = request.cookies.has(SESSION_COOKIE);
  if (!hasSession) {
    const loginUrl = new URL('/admin/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
