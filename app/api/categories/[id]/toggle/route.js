import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import { getSession } from '@/lib/auth';
import { invalidateAllPublicCache } from '@/lib/cache';

export async function PATCH(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  try {
    const body = await request.json();
    const update = {};

    if (body.hasOwnProperty('isActive')) update.isActive = Boolean(body.isActive);

    const category = await Category.findByIdAndUpdate(params.id, update, { new: true });
    if (!category) return NextResponse.json({ error: 'Category not found' }, { status: 404 });

    await invalidateAllPublicCache();

    return NextResponse.json({ category });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
