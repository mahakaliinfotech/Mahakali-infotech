import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import { isCloudinaryConfigured } from '@/lib/cloudinary';

export async function GET() {
  const conn = await dbConnect();

  return NextResponse.json({
    db: Boolean(conn),
    cloudinary: isCloudinaryConfigured(),
    email: Boolean(process.env.EMAIL_USER && process.env.EMAIL_APP_PASSWORD),
    jwt: Boolean(process.env.JWT_SECRET),
  });
}
