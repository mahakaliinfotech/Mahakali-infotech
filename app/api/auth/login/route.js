import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Admin from '@/models/Admin';
import { comparePassword, signSession, SESSION_COOKIE } from '@/lib/auth';

export async function POST(request) {
  const { username, password } = await request.json();

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
  }

  const conn = await dbConnect();
  if (!conn) {
    return NextResponse.json(
      { error: 'Database is not configured yet. Set MONGODB_URI in .env.local.' },
      { status: 503 }
    );
  }

  const admin = await Admin.findOne({ username: username.toLowerCase() });
  const valid = admin && (await comparePassword(password, admin.passwordHash));

  if (!valid) {
    return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
  }

  const token = signSession({ sub: admin._id.toString(), username: admin.username });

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
