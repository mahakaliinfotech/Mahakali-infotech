import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';
import Sidebar from '@/components/admin/Sidebar';

export default function AdminProtectedLayout({ children }) {
  const session = getSession();
  if (!session) redirect('/admin/login');

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 overflow-x-auto bg-surface p-6 lg:p-8">{children}</main>
    </div>
  );
}
