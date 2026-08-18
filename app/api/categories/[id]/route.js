import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import { getSession } from '@/lib/auth';
import { uploadMedia } from '@/lib/cloudinary';
import { invalidateAllPublicCache } from '@/lib/cache';

export async function PUT(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  try {
    const category = await Category.findById(params.id);
    if (!category) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const contentType = request.headers.get('content-type') || '';
    const update = {};

    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      if (form.has('name')) update.name = form.get('name');
      if (form.has('description')) update.description = form.get('description');
      if (form.has('displayOrder')) update.displayOrder = Number(form.get('displayOrder') || 0);
      if (form.has('isActive')) update.isActive = form.get('isActive') !== 'false';

      const imageFile = form.get('image');
      if (imageFile instanceof File && imageFile.size > 0) {
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const publicId = `${category.slug}-banner-upd-${Date.now()}`;
        const res = await uploadMedia(buffer, 'mahakali-infotech/categories', 'image', publicId);
        update.image = res.url;
      }
    } else {
      const body = await request.json();
      Object.assign(update, body);
    }

    Object.assign(category, update);
    await category.save();

    await invalidateAllPublicCache();

    return NextResponse.json({ category });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const category = await Category.findById(params.id);
  if (!category) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  if (category.isActive !== false) {
    // Soft delete: set isActive to false (make it inactive)
    category.isActive = false;
    await category.save();
    await invalidateAllPublicCache();
    return NextResponse.json({ ok: true, softDeleted: true });
  }

  // Hard delete: permanently remove from database
  await category.deleteOne();

  await invalidateAllPublicCache();

  return NextResponse.json({ ok: true, permanentlyDeleted: true });
}
