import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Admin from '@/models/Admin';
import { comparePassword, signSession, SESSION_COOKIE } from '@/lib/auth';

export async function POST(request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
  }

  const conn = await dbConnect();
  if (!conn) {
    return NextResponse.json(
      { error: 'Database is not configured yet. Set MONGODB_URI in .env.local.' },
      { status: 503 }
    );
  }

  const admin = await Admin.findOne({ email: email.toLowerCase() });
  const valid = admin && (await comparePassword(password, admin.passwordHash));

  if (!valid) {
    return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
  }

  const token = signSession({ sub: admin._id.toString(), email: admin.email });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
