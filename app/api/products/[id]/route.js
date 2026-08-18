import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Product from '@/models/Product';
import { getSession } from '@/lib/auth';
import { uploadMedia, deleteMedia } from '@/lib/cloudinary';

export async function GET(_request, { params }) {
  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const product = await Product.findById(params.id).populate('category', 'name slug').lean();
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ product });
}

export async function PUT(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const product = await Product.findById(params.id);
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  const form = await request.formData();

  const removedIds = JSON.parse(form.get('removedMediaIds') || '[]');
  if (removedIds.length > 0) {
    await Promise.all(removedIds.map((id) => deleteMedia(id)));
    product.images = product.images.filter((m) => !removedIds.includes(m.public_id));
    product.videos = product.videos.filter((m) => !removedIds.includes(m.public_id));
  }

  const imageFiles = form.getAll('images').filter((f) => f instanceof File && f.size > 0);
  const videoFiles = form.getAll('videos').filter((f) => f instanceof File && f.size > 0);

  const newImages = await Promise.all(
    imageFiles.map(async (file) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      return uploadMedia(buffer, 'mahakali-infotech/products', 'image');
    })
  );
  const newVideos = await Promise.all(
    videoFiles.map(async (file) => {
      const buffer = Buffer.from(await file.arrayBuffer());
      return uploadMedia(buffer, 'mahakali-infotech/products', 'video');
    })
  );

  product.title = form.get('title') || product.title;
  product.category = form.get('category') || product.category;
  product.brand = form.get('brand') ?? product.brand;
  const price = Number(form.get('price'));
  if (!Number.isNaN(price)) product.price = price;
  product.description = form.get('description') ?? product.description;
  if (form.has('specifications')) product.specifications = JSON.parse(form.get('specifications'));
  if (form.has('isFeatured')) product.isFeatured = form.get('isFeatured') === 'true';
  if (form.has('inStock')) product.inStock = form.get('inStock') !== 'false';
  product.images = [...product.images, ...newImages];
  product.videos = [...product.videos, ...newVideos];

  await product.save();

  return NextResponse.json({ product });
}

export async function DELETE(_request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const product = await Product.findById(params.id);
  if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  await Promise.all([
    ...product.images.map((m) => deleteMedia(m.public_id, 'image')),
    ...product.videos.map((m) => deleteMedia(m.public_id, 'video')),
  ]);
  await product.deleteOne();

  return NextResponse.json({ ok: true });
}
