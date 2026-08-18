import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Product from '@/models/Product';
import { getSession } from '@/lib/auth';
import { uploadMedia } from '@/lib/cloudinary';
import { slugify } from '@/lib/slugify';
import { invalidateAllPublicCache } from '@/lib/cache';

export async function GET(request) {
  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ products: [] });

  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const search = searchParams.get('search');

  const query = {};
  if (category) query.category = category;
  if (search) query.title = { $regex: search, $options: 'i' };

  const products = await Product.find(query).populate('category', 'name slug').sort({ createdAt: -1 }).lean();
  return NextResponse.json({ products });
}

export async function POST(request) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) {
    return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });
  }

  const form = await request.formData();
  const title = form.get('title');
  const category = form.get('category');
  const price = Number(form.get('price'));

  if (!title || !category || Number.isNaN(price)) {
    return NextResponse.json({ error: 'title, category and price are required' }, { status: 400 });
  }

  const specifications = JSON.parse(form.get('specifications') || '[]');

  const baseSlug = slugify(title);
  let slug = baseSlug;
  let i = 1;
  while (await Product.exists({ slug })) {
    slug = `${baseSlug}-${i++}`;
  }

  const imageFiles = form.getAll('images').filter((f) => f instanceof File && f.size > 0);
  const videoFiles = form.getAll('videos').filter((f) => f instanceof File && f.size > 0);

  const images = await Promise.all(
    imageFiles.map(async (file, idx) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      const publicId = `${slug}-img-${idx + 1}-${Date.now()}`;
      return uploadMedia(buffer, 'mahakali-infotech/products', 'image', publicId);
    })
  );
  const videos = await Promise.all(
    videoFiles.map(async (file, idx) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      const publicId = `${slug}-vid-${idx + 1}-${Date.now()}`;
      return uploadMedia(buffer, 'mahakali-infotech/products', 'video', publicId);
    })
  );

  const product = await Product.create({
    title,
    slug,
    category,
    brand: form.get('brand') || '',
    price,
    description: form.get('description') || '',
    images,
    videos,
    isFeatured: form.get('isFeatured') === 'true',
    inStock: form.get('inStock') !== 'false',
    isActive: form.get('isActive') !== 'false',
    specifications,
  });

  await invalidateAllPublicCache();

  return NextResponse.json({ product }, { status: 201 });
}
