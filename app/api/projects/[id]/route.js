import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Project from '@/models/Project';
import { getSession } from '@/lib/auth';
import { uploadMedia, deleteMedia } from '@/lib/cloudinary';
import { invalidateAllPublicCache } from '@/lib/cache';

export async function GET(_request, { params }) {
  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const project = await Project.findById(params.id).lean();
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });
  return NextResponse.json({ project });
}

export async function PUT(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const project = await Project.findById(params.id);
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  try {
    const form = await request.formData();

    const removedIds = JSON.parse(form.get('removedMediaIds') || '[]');
    if (removedIds.length > 0) {
      await Promise.all(removedIds.map((id) => deleteMedia(id, 'image')));
      project.images = project.images.filter((m) => !removedIds.includes(m.public_id));
    }

    const imageFiles = form.getAll('images').filter((f) => f instanceof File && f.size > 0);
    const newImages = await Promise.all(
      imageFiles.map(async (file, idx) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        const publicId = `${project.slug}-showcase-upd-${idx + 1}-${Date.now()}`;
        return uploadMedia(buffer, 'mahakali-infotech/projects', 'image', publicId);
      })
    );

    project.title = form.get('title') || project.title;
    project.description = form.get('description') ?? project.description;
    project.location = form.get('location') ?? project.location;
    project.dateCompleted = form.get('dateCompleted') ?? project.dateCompleted;
    if (form.has('isActive')) project.isActive = form.get('isActive') === 'true';
    project.images = [...project.images, ...newImages];

    await project.save();

    await invalidateAllPublicCache();

    return NextResponse.json({ project });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const project = await Project.findById(params.id);
  if (!project) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  if (project.isActive !== false) {
    // Soft delete: set isActive to false (make it inactive)
    project.isActive = false;
    await project.save();
    await invalidateAllPublicCache();
    return NextResponse.json({ ok: true, softDeleted: true });
  }

  // Hard delete: permanently remove from database
  try {
    await Promise.all(
      project.images.map((m) => deleteMedia(m.public_id, 'image'))
    );
    await project.deleteOne();

    await invalidateAllPublicCache();

    return NextResponse.json({ ok: true, permanentlyDeleted: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
