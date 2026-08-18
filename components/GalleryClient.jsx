'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Camera, MapPin, Calendar, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getOptimizedMediaUrl } from '@/lib/cloudinary-client';

export default function GalleryClient({ projects }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  function openProject(project) {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  }

  function closeProject() {
    setSelectedProject(null);
  }

  function nextImage(e) {
    e.stopPropagation();
    if (!selectedProject || !selectedProject.images) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
  }

  function prevImage(e) {
    e.stopPropagation();
    if (!selectedProject || !selectedProject.images) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedProject.images.length) % selectedProject.images.length);
  }

  return (
    <>
      {/* Projects Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <div
            key={project._id}
            onClick={() => openProject(project)}
            className="card group overflow-hidden bg-paper flex flex-col h-full hover:shadow-glow duration-300 cursor-pointer hover:-translate-y-1 transform transition"
          >
            {/* Project Cover Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface border-b border-border">
              {project.images && project.images.length > 0 ? (
                <Image
                  src={getOptimizedMediaUrl(project.images[0].url)}
                  alt={project.title}
                  fill
                  sizes="(max-w-768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-surface text-ink-400">
                  <Camera className="h-10 w-10 opacity-30" />
                </div>
              )}

              {/* Photos count pill */}
              {project.images && project.images.length > 0 && (
                <span className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-2.5 py-1 text-2xs font-extrabold text-white backdrop-blur-md flex items-center gap-1">
                  <ZoomIn className="h-3.5 w-3.5" />
                  {project.images.length} Photo{project.images.length > 1 ? 's' : ''}
                </span>
              )}
            </div>

            {/* Project text details */}
            <div className="flex flex-col flex-grow p-6">
              <div className="flex flex-wrap items-center gap-3 text-2xs font-semibold text-ink-500 uppercase tracking-wider">
                {project.location && (
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-circuit-500 shrink-0" />
                    {project.location}
                  </span>
                )}
                {project.dateCompleted && (
                  <span className="flex items-center gap-1 ml-auto">
                    <Calendar className="h-3.5 w-3.5 text-ink-400 shrink-0" />
                    {project.dateCompleted}
                  </span>
                )}
              </div>

              <h2 className="mt-3 font-display text-base sm:text-lg font-bold text-ink-900 group-hover:text-circuit-600 transition-colors">
                {project.title}
              </h2>

              {project.description && (
                <p className="mt-2 text-sm text-ink-500 leading-relaxed line-clamp-2">
                  {project.description}
                </p>
              )}
              
              <span className="mt-4 text-xs font-bold text-circuit-500 hover:text-circuit-600 inline-flex items-center gap-1">
                View Project Details &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Showcase Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Animated backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProject}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-5xl rounded-3xl bg-paper shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] z-10"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeProject}
                className="absolute top-4 right-4 z-20 rounded-full bg-black/60 p-2 text-white hover:bg-black transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left Side: Photo Slider / Gallery */}
              <div className="relative flex flex-col md:w-3/5 bg-slate-950 items-center justify-center p-4">
                {/* Main Image Stage */}
                <div className="relative aspect-[4/3] w-full max-h-[50vh] md:max-h-[60vh] flex items-center justify-center overflow-hidden rounded-2xl bg-black">
                  {selectedProject.images && selectedProject.images.length > 0 ? (
                    <Image
                      src={getOptimizedMediaUrl(selectedProject.images[currentImageIndex].url)}
                      alt={selectedProject.title}
                      fill
                      sizes="(max-w-1024px) 100vw, 60vw"
                      className="object-contain"
                      priority
                    />
                  ) : (
                    <Camera className="h-16 w-16 text-slate-700 opacity-40 animate-pulse" />
                  )}

                  {/* Left / Right Slide arrows */}
                  {selectedProject.images && selectedProject.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-xl bg-black/50 p-2.5 text-white hover:bg-black/80 transition backdrop-blur-xs"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl bg-black/50 p-2.5 text-white hover:bg-black/80 transition backdrop-blur-xs"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  {/* Index indicator */}
                  {selectedProject.images && selectedProject.images.length > 0 && (
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-xs">
                      {currentImageIndex + 1} / {selectedProject.images.length}
                    </span>
                  )}
                </div>

                {/* Horizontal thumbnails view */}
                {selectedProject.images && selectedProject.images.length > 1 && (
                  <div className="mt-4 flex gap-2 overflow-x-auto w-full max-w-full pb-2 py-1 justify-center scrollbar-thin">
                    {selectedProject.images.map((img, idx) => (
                      <button
                        key={img.public_id || idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`relative h-12 w-16 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                          idx === currentImageIndex ? 'border-circuit-500 scale-105 shadow-glow' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <Image src={getOptimizedMediaUrl(img.url)} alt="" fill sizes="64px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right Side: Showcase text info */}
              <div className="flex flex-col md:w-2/5 p-6 sm:p-8 overflow-y-auto max-h-[40vh] md:max-h-none">
                {/* Meta details */}
                <div className="flex flex-wrap items-center gap-3 text-3xs font-bold uppercase tracking-wider text-ink-500">
                  {selectedProject.location && (
                    <span className="flex items-center gap-1 bg-surface px-2.5 py-1 rounded-lg border border-border">
                      <MapPin className="h-3 w-3 text-circuit-500" />
                      {selectedProject.location}
                    </span>
                  )}
                  {selectedProject.dateCompleted && (
                    <span className="flex items-center gap-1 bg-surface px-2.5 py-1 rounded-lg border border-border">
                      <Calendar className="h-3 w-3 text-ink-500" />
                      {selectedProject.dateCompleted}
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-display text-xl font-extrabold text-ink-900 leading-snug">
                  {selectedProject.title}
                </h3>

                <div className="mt-6 border-t border-border pt-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-400 mb-2">Project Overview</p>
                  <p className="text-sm leading-relaxed text-ink-700 whitespace-pre-wrap bg-surface p-4 rounded-2xl border border-border/60">
                    {selectedProject.description || 'No project specifications provided.'}
                  </p>
                </div>

                {/* Consultation notice */}
                <div className="mt-auto pt-6 border-t border-border">
                  <p className="text-2xs text-ink-400 leading-relaxed">
                    Need a similar high-security setup? Reach out to Mahakali Infotech for commercial and residential fittings.
                  </p>
                  <a
                    href="/contact"
                    className="mt-3 w-full btn-primary text-xs py-2.5 justify-center"
                    onClick={closeProject}
                  >
                    Request Consultation
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
