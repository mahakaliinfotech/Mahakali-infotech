import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import { getSession } from '@/lib/auth';

export async function PUT(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const body = await request.json();
  const category = await Category.findByIdAndUpdate(params.id, body, { new: true });
  if (!category) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ category });
}

export async function DELETE(_request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const category = await Category.findByIdAndDelete(params.id);
  if (!category) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ ok: true });
}
