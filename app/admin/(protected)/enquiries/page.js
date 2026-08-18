import { dbConnect } from '@/lib/db';
import Enquiry from '@/models/Enquiry';
import EnquiriesTable from '@/components/admin/EnquiriesTable';

function serialize(doc) {
  return JSON.parse(JSON.stringify(doc));
}

export default async function AdminEnquiriesPage() {
  const conn = await dbConnect();
  const enquiries = conn
    ? await Enquiry.find().populate('productInterest', 'title slug').sort({ createdAt: -1 }).lean()
    : [];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-ink-900">Enquiries</h1>
      <p className="mt-1 text-sm text-ink-500">All Contact Us submissions, newest first.</p>
      <div className="mt-6">
        <EnquiriesTable enquiries={serialize(enquiries)} />
      </div>
    </div>
  );
}
