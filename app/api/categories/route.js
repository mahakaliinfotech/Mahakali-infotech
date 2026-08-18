import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import { getSession } from '@/lib/auth';
import { slugify } from '@/lib/slugify';

export async function GET() {
  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ categories: [] });

  const categories = await Category.find().sort({ displayOrder: 1 }).lean();
  return NextResponse.json({ categories });
}

export async function POST(request) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const body = await request.json();
  if (!body.name) return NextResponse.json({ error: 'name is required' }, { status: 400 });

  const category = await Category.create({
    name: body.name,
    slug: body.slug ? slugify(body.slug) : slugify(body.name),
    description: body.description || '',
    image: body.image || '',
    displayOrder: body.displayOrder ?? 0,
  });

  return NextResponse.json({ category }, { status: 201 });
}
