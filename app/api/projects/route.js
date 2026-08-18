import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Project from '@/models/Project';
import { getSession } from '@/lib/auth';
import { uploadMedia } from '@/lib/cloudinary';
import { slugify } from '@/lib/slugify';
import { invalidateAllPublicCache } from '@/lib/cache';

export async function GET(request) {
  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ projects: [] });

  const { searchParams } = new URL(request.url);
  const includeInactive = searchParams.get('admin') === 'true';

  const query = {};
  if (!includeInactive) {
    query.isActive = { $ne: false };
  }

  const projects = await Project.find(query).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ projects });
}

export async function POST(request) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) {
    return NextResponse.json({ error: 'Database connection failed.' }, { status: 503 });
  }

  try {
    const form = await request.formData();
    const title = form.get('title');
    const description = form.get('description') || '';
    const location = form.get('location') || '';
    const dateCompleted = form.get('dateCompleted') || '';
    const isActive = form.get('isActive') !== 'false';

    if (!title) {
      return NextResponse.json({ error: 'title is required' }, { status: 400 });
    }

    const baseSlug = slugify(title);
    let slug = baseSlug;
    let i = 1;
    while (await Project.exists({ slug })) {
      slug = `${baseSlug}-${i++}`;
    }

    const imageFiles = form.getAll('images').filter((f) => f instanceof File && f.size > 0);
    const images = await Promise.all(
      imageFiles.map(async (file, idx) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        const publicId = `${slug}-showcase-${idx + 1}-${Date.now()}`;
        return uploadMedia(buffer, 'mahakali-infotech/projects', 'image', publicId);
      })
    );

    const project = await Project.create({
      title,
      slug,
      description,
      location,
      dateCompleted,
      images,
      isActive,
    });

    await invalidateAllPublicCache();

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
