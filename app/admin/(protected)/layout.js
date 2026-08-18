import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import AdminLayoutClient from '@/components/admin/AdminLayoutClient';

export default function AdminProtectedLayout({ children }) {
  const session = getSession();
  if (!session) redirect('/admin/login');

  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
