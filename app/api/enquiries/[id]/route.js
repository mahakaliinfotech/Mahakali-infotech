import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Enquiry from '@/models/Enquiry';
import { getSession } from '@/lib/auth';

export async function PATCH(request, { params }) {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ error: 'Database is not configured yet.' }, { status: 503 });

  const { status } = await request.json();
  if (!['new', 'contacted', 'closed'].includes(status)) {
    return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
  }

  const enquiry = await Enquiry.findByIdAndUpdate(params.id, { status }, { new: true });
  if (!enquiry) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({ enquiry });
}
