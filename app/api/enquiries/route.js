import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import Enquiry from '@/models/Enquiry';
import { getSession } from '@/lib/auth';
import { sendEnquiryNotification } from '@/lib/email';

export async function POST(request) {
  const body = await request.json();
  const { name, phone, email, message, productInterest } = body;

  if (!name || !phone || !message) {
    return NextResponse.json({ error: 'name, phone and message are required' }, { status: 400 });
  }

  const conn = await dbConnect();
  if (!conn) {
    return NextResponse.json(
      { error: 'Database is not configured yet. Please call us directly instead.' },
      { status: 503 }
    );
  }

  const enquiry = await Enquiry.create({
    name,
    phone,
    email: email || '',
    message,
    productInterest: productInterest || null,
  });

  await sendEnquiryNotification({ name, phone, email, message, productInterest });

  return NextResponse.json({ enquiry }, { status: 201 });
}

export async function GET() {
  const session = getSession();
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const conn = await dbConnect();
  if (!conn) return NextResponse.json({ enquiries: [] });

  const enquiries = await Enquiry.find()
    .populate('productInterest', 'title slug')
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json({ enquiries });
}
