'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Save, Plus, Trash2, Edit2, X, Eye, EyeOff, MapPin, Calendar, Camera, FileImage, Loader2, SlidersHorizontal, Search } from 'lucide-react';
import ConfirmDialog from './ConfirmDialog';

export default function GalleryManager({ projects }) {
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('active'); // 'active', 'inactive', 'all'
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [confirmState, setConfirmState] = useState({
    isOpen: false,
    title: '',
    message: '',
    confirmText: 'Confirm',
    isDanger: false,
    onConfirm: null,
  });

  const filteredProjects = projects.filter((proj) => {
    const term = search.toLowerCase().trim();
    const matchesSearch = !term ||
      proj.title?.toLowerCase().includes(term) ||
      proj.description?.toLowerCase().includes(term) ||
      proj.location?.toLowerCase().includes(term) ||
      proj.dateCompleted?.toLowerCase().includes(term);

    let matchesStatus = true;
    if (statusFilter === 'active') matchesStatus = proj.isActive !== false;
    else if (statusFilter === 'inactive') matchesStatus = proj.isActive === false;

    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
  const paginatedProjects = filteredProjects.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  function handleSearchChange(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleStatusChange(e) {
    setStatusFilter(e.target.value);
    setCurrentPage(1);
  }

  // Add Project form state
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newImages, setNewImages] = useState([]);
  const [newIsActive, setNewIsActive] = useState(true);

  // Edit Project form state
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editImages, setEditImages] = useState([]);
  const [editIsActive, setEditIsActive] = useState(true);
  const [existingImages, setExistingImages] = useState([]);
  const [removedImageIds, setRemovedImageIds] = useState([]);

  // Inline visibility toggler
  async function toggleActive(project) {
    setBusyId(project._id);
    try {
      const res = await fetch(`/api/projects/${project._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, // parsed as form fields
        body: new URLSearchParams({ isActive: String(!project.isActive) }),
      });
      if (!res.ok) throw new Error('Toggle status failed');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Handle new project submission
  async function handleAddProject(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setBusyId('add');

    try {
      const formData = new FormData();
      formData.set('title', newTitle);
      formData.set('description', newDesc);
      formData.set('location', newLocation);
      formData.set('dateCompleted', newDate);
      formData.set('isActive', String(newIsActive));
      newImages.forEach((file) => formData.append('images', file));

      const res = await fetch('/api/projects', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to create project');
      }

      setNewTitle('');
      setNewDesc('');
      setNewLocation('');
      setNewDate('');
      setNewImages([]);
      setAdding(false);
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Start edit mode for project
  function startEdit(proj) {
    setEditingId(proj._id);
    setEditTitle(proj.title);
    setEditDesc(proj.description || '');
    setEditLocation(proj.location || '');
    setEditDate(proj.dateCompleted || '');
    setEditImages([]);
    setExistingImages(proj.images || []);
    setRemovedImageIds([]);
    setEditIsActive(proj.isActive !== false);
  }

  // Remove existing image in edit mode
  function removeExistingImage(publicId) {
    setExistingImages((prev) => prev.filter((img) => img.public_id !== publicId));
    setRemovedImageIds((prev) => [...prev, publicId]);
  }

  // Handle edit project submission
  async function handleEditProject(e, projectId) {
    e.preventDefault();
    setBusyId(projectId);

    try {
      const formData = new FormData();
      formData.set('title', editTitle);
      formData.set('description', editDesc);
      formData.set('location', editLocation);
      formData.set('dateCompleted', editDate);
      formData.set('isActive', String(editIsActive));
      formData.set('removedMediaIds', JSON.stringify(removedImageIds));
      editImages.forEach((file) => formData.append('images', file));

      const res = await fetch(`/api/projects/${projectId}`, {
        method: 'PUT',
        body: formData,
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || 'Failed to update project');
      }

      setEditingId(null);
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  // Delete project
  async function triggerDelete(proj) {
    setBusyId(proj._id);
    try {
      const res = await fetch(`/api/projects/${proj._id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete project');
      router.refresh();
    } catch (err) {
      alert(err.message);
    } finally {
      setBusyId(null);
    }
  }

  function deleteProject(proj) {
    if (proj.isActive !== false) {
      setConfirmState({
        isOpen: true,
        title: 'Deactivate Showcase Project',
        message: `Are you sure you want to deactivate project "${proj.title}"?\n\nIt will be hidden from the public CCTV showcase gallery page. You can permanently delete it later from the Inactive filter.`,
        confirmText: 'Deactivate',
        isDanger: false,
        onConfirm: () => triggerDelete(proj),
      });
    } else {
      setConfirmState({
        isOpen: true,
        title: 'Permanently Delete Showcase Project',
        message: `Are you sure you want to permanently delete project "${proj.title}"?\n\nThis will completely delete this CCTV installation showcase and erase all its images from the database and Cloudinary storage. This action is IRREVERSIBLE.`,
        confirmText: 'Delete Permanently',
        isDanger: true,
        onConfirm: () => triggerDelete(proj),
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Top bar info */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Search Project */}
          <div className="relative flex-1 max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-400" />
            <input
              type="text"
              placeholder="Search projects by title, description..."
              value={search}
              onChange={handleSearchChange}
              className="input pl-9 py-1.5 text-xs bg-paper"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={handleStatusChange}
              className="input py-1.5 px-3 text-xs font-medium text-ink-900 bg-paper"
            >
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
              <option value="all">All Statuses</option>
            </select>
          </div>
        </div>

        {!adding && (
          <button
            onClick={() => setAdding(true)}
            className="btn-primary flex items-center gap-1.5 py-2 px-3 text-xs shrink-0"
          >
            <Plus className="h-4 w-4" /> Add CCTV Project
          </button>
        )}
      </div>

      {/* Add Project Form */}
      {adding && (
        <form onSubmit={handleAddProject} className="card p-5 space-y-4 bg-paper border border-circuit-100 shadow-glow/10">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="font-display font-bold text-ink-900 text-sm flex items-center gap-1.5">
              <Camera className="h-4.5 w-4.5 text-circuit-500" />
              New Showcase Project
            </h3>
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="rounded-lg p-1 text-ink-400 hover:bg-surface hover:text-ink-600"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Project Title *</label>
              <input
                className="input"
                required
                placeholder="e.g. Bank of Baroda CCTV Fitting"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="label">Location</label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" />
                <input
                  className="input pl-10"
                  placeholder="e.g. Balasinor, Gujarat"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Completion Date</label>
              <div className="relative">
                <Calendar className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" />
                <input
                  className="input pl-10"
                  placeholder="e.g. August 2026 or 2026-08-18"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 text-sm text-ink-700 font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={newIsActive}
                  onChange={(e) => setNewIsActive(e.target.checked)}
                  className="rounded border-border text-circuit-500 focus:ring-circuit-500"
                />
                Visible on Public Showcase page
              </label>
            </div>
          </div>

          <div>
            <label className="label">Description / Details</label>
            <textarea
              className="input"
              rows={3}
              placeholder="Detail the installation: number of cameras setup, model types used, area coverage details..."
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
            />
          </div>

          <div>
            <label className="label">Project Images *</label>
            <div className="relative">
              <FileImage className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" />
              <input
                type="file"
                accept="image/*"
                multiple
                required
                onChange={(e) => setNewImages(Array.from(e.target.files || []))}
                className="input pl-10 py-2.5 text-xs bg-paper"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end pt-3 border-t border-border">
            <button
              type="button"
              onClick={() => setAdding(false)}
              className="btn-outline py-2 px-3 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busyId === 'add'}
              className="btn-primary py-2 px-4 text-xs"
            >
              {busyId === 'add' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" /> Saving...
                </>
              ) : (
                'Publish Project'
              )}
            </button>
          </div>
        </form>
      )}

      {/* Projects Grid List */}
      <div className="grid gap-6 sm:grid-cols-2">
        {paginatedProjects.map((proj) => {
          const isEditing = editingId === proj._id;
          const isBusy = busyId === proj._id;

          if (isEditing) {
            return (
              <form
                key={proj._id}
                onSubmit={(e) => handleEditProject(e, proj._id)}
                className="card p-5 space-y-4 bg-surface/40 border border-circuit-500/30"
              >
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <h4 className="font-display font-semibold text-xs text-circuit-600">Editing Project Portfolio</h4>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className="rounded-lg p-1 text-ink-400 hover:bg-surface hover:text-ink-600"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Project Title *</label>
                  <input
                    className="input"
                    required
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label text-2xs uppercase tracking-wider">Location</label>
                    <input
                      className="input"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="label text-2xs uppercase tracking-wider">Date Completed</label>
                    <input
                      className="input"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex items-center">
                  <label className="flex items-center gap-1.5 text-xs text-ink-700 font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editIsActive}
                      onChange={(e) => setEditIsActive(e.target.checked)}
                      className="rounded border-border text-circuit-500"
                    />
                    Active on public page
                  </label>
                </div>

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Description</label>
                  <textarea
                    className="input"
                    rows={3}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                  />
                </div>

                {/* Existing Images edit */}
                {existingImages.length > 0 && (
                  <div>
                    <label className="label text-2xs uppercase tracking-wider mb-1.5">Existing Photos (Click X to remove)</label>
                    <div className="flex flex-wrap gap-2">
                      {existingImages.map((img) => (
                        <div key={img.public_id} className="relative h-14 w-14 overflow-hidden rounded-xl border border-border">
                          <Image src={img.url} alt="" fill sizes="56px" className="object-cover" />
                          <button
                            type="button"
                            onClick={() => removeExistingImage(img.public_id)}
                            className="absolute top-0.5 right-0.5 rounded-full bg-black/60 p-0.5 text-white hover:bg-black"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <label className="label text-2xs uppercase tracking-wider">Add New Photos</label>
                  <label className="label text-2xs uppercase tracking-wider">Upload New Photos</label>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(e) => setNewImages(Array.from(e.target.files || []))}
                    className="block w-full text-xs text-ink-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-circuit-50 file:text-circuit-700 hover:file:bg-circuit-100 cursor-pointer"
                  />
                </div>

                <button type="submit" disabled={isBusy} className="btn-primary w-full py-2 justify-center text-xs">
                  {isBusy ? 'Saving...' : 'Save Project Details'}
                </button>
              </form>
            );
          }

          const hasImages = proj.images && proj.images.length > 0;
          return (
            <div
              key={proj._id}
              className={`card flex flex-col justify-between overflow-hidden bg-paper ${
                proj.isActive === false ? 'opacity-70 border-dashed border-ink-300' : ''
              }`}
            >
              {/* Project main image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface border-b border-border">
                {hasImages ? (
                  <Image src={proj.images[0].url} alt={proj.title} fill sizes="380px" className="object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-ink-300 text-xs">No photos uploaded</div>
                )}
                {hasImages && proj.images.length > 1 && (
                  <span className="absolute bottom-3 right-3 rounded-lg bg-black/60 px-2 py-0.5 text-3xs font-semibold text-white">
                    +{proj.images.length - 1} More Photos
                  </span>
                )}
                <span className={`absolute right-3 top-3 rounded-lg px-2.5 py-0.5 text-3xs font-extrabold uppercase ${
                  proj.isActive !== false ? 'bg-success-500 text-white' : 'bg-ink-500 text-white'
                }`}>
                  {proj.isActive !== false ? 'Active' : 'Inactive'}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-base text-ink-900 leading-snug">{proj.title}</h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-3xs font-semibold uppercase tracking-wider text-ink-400">
                    {proj.location && (
                      <span className="flex items-center gap-0.5">
                        <MapPin className="h-3.5 w-3.5 text-circuit-400" />
                        {proj.location}
                      </span>
                    )}
                    {proj.dateCompleted && (
                      <span className="flex items-center gap-0.5">
                        <Calendar className="h-3.5 w-3.5 text-ink-400" />
                        {proj.dateCompleted}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex gap-2 pt-3 border-t border-border">
                  <button
                    onClick={() => startEdit(proj)}
                    disabled={isBusy}
                    className="btn-outline flex-1 py-1.5 text-2xs flex items-center justify-center gap-1 hover:text-circuit-600"
                  >
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => deleteProject(proj)}
                    disabled={isBusy}
                    className={`btn-outline flex-1 py-1.5 text-2xs flex items-center justify-center gap-1 ${
                      proj.isActive !== false
                        ? 'text-ink-600 border-border hover:bg-ink-50'
                        : 'text-error-500 border-error-100 hover:bg-error-50 hover:border-error-200'
                    }`}
                  >
                    <Trash2 className="h-3.5 w-3.5" /> {proj.isActive !== false ? 'Deactivate' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {filteredProjects.length === 0 && (
          <p className="text-sm text-ink-500 col-span-2 text-center py-10">No CCTV projects found matching query/status filter.</p>
        )}
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border border-border bg-paper p-4 rounded-2xl shadow-sm">
          <p className="text-xs text-ink-500 font-medium">
            Showing <span className="font-semibold">{Math.min(filteredProjects.length, (currentPage - 1) * itemsPerPage + 1)}</span> to{' '}
            <span className="font-semibold">{Math.min(filteredProjects.length, currentPage * itemsPerPage)}</span> of{' '}
            <span className="font-semibold">{filteredProjects.length}</span> CCTV projects
          </p>
          <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((c) => Math.max(1, c - 1))}
              className="btn-outline px-3 py-1.5 text-xs bg-paper disabled:opacity-50 disabled:cursor-not-allowed select-none"
            >
              Previous
            </button>
            <span className="text-xs font-semibold px-3 text-ink-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((c) => Math.min(totalPages, c + 1))}
              className="btn-outline px-3 py-1.5 text-xs bg-paper disabled:opacity-50 disabled:cursor-not-allowed select-none"
            >
              Next
            </button>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmState.isOpen}
        title={confirmState.title}
        message={confirmState.message}
        confirmText={confirmState.confirmText}
        isDanger={confirmState.isDanger}
        onConfirm={confirmState.onConfirm}
        onClose={() => setConfirmState((s) => ({ ...s, isOpen: false }))}
      />
    </div>
  );
}
