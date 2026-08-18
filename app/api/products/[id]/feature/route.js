import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Product from '@/models/Product';
import { getSession } from '@/lib/auth';

export async function PATCH(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const { isFeatured } = await request.json();

  const product = await Product.findByIdAndUpdate(
    params.id,
    { isFeatured: Boolean(isFeatured) },
    { new: true }
  );
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ product });
}
