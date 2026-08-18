import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Category from '@/models/Category';
import { getSession } from '@/lib/auth';
import { slugify } from '@/lib/slugify';
import { uploadMedia } from '@/lib/cloudinary';
import { invalidateAllPublicCache } from '@/lib/cache';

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

  try {
    const contentType = request.headers.get('content-type') || '';
    let name, description = '', displayOrder = 0, image = '', isActive = true;

    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      name = form.get('name');
      description = form.get('description') || '';
      displayOrder = Number(form.get('displayOrder') || 0);
      isActive = form.get('isActive') !== 'false';

      if (!name) return NextResponse.json({ error: 'name is required' }, { status: 400 });
      const slug = slugify(name);

      const imageFile = form.get('image');
      if (imageFile instanceof File && imageFile.size > 0) {
        const buffer = Buffer.from(await imageFile.arrayBuffer());
        const publicId = `${slug}-banner-${Date.now()}`;
        const res = await uploadMedia(buffer, 'mahakali-infotech/categories', 'image', publicId);
        image = res.url;
      }
    } else {
      const body = await request.json();
      name = body.name;
      description = body.description || '';
      displayOrder = body.displayOrder ?? 0;
      image = body.image || '';
      isActive = body.isActive !== false;
    }

    if (!name) return NextResponse.json({ error: 'name is required' }, { status: 400 });
    const slug = slugify(name);

    const category = await Category.create({
      name,
      slug,
      description,
      image,
      displayOrder,
      isActive,
    });

    await invalidateAllPublicCache();

    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
