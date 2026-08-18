import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { uploadMedia } from '@/lib/cloudinary';

export async function POST(request) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const form = await request.formData();
  const file = form.get('file');
  const folder = form.get('folder') || 'mahakali-infotech/misc';

  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: 'file is required' }, { status: 400 });
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const resourceType = file.type?.startsWith('video') ? 'video' : 'image';
    const result = await uploadMedia(buffer, folder, resourceType);
    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
