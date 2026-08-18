import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { SESSION_COOKIE } from '@/lib/session-cookie';

export { SESSION_COOKIE };
const JWT_SECRET = process.env.JWT_SECRET;

export async function hashPassword(plain) {
  return bcrypt.hash(plain, 10);
}

export async function comparePassword(plain, hash) {
  if (!hash) return false;
  return bcrypt.compare(plain, hash);
}

export function signSession(payload) {
  if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is not set — add it to .env.local');
  }
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifySessionToken(token) {
  if (!JWT_SECRET || !token) return null;
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch {
    return null;
  }
}

/** Server Component / Route Handler helper: reads and verifies the session cookie. */
export function getSession() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  return verifySessionToken(token);
}
