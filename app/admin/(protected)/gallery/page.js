import { getAllProjects } from '@/lib/data';
import GalleryManager from '@/components/admin/GalleryManager';

export const metadata = {
  title: 'Manage CCTV Gallery | Admin',
};

export default async function AdminGalleryPage() {
  // Fetch all projects (onlyActive = false to show inactive ones in admin)
  const projects = await getAllProjects(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1 border-b border-border pb-4">
        <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl">CCTV Project Gallery</h1>
        <p className="text-xs text-ink-500">Add, edit, or hide CCTV showcase installations.</p>
      </div>

      <GalleryManager projects={projects} />
    </div>
  );
}
