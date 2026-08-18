import { Camera } from 'lucide-react';
import Section from '@/components/Section';
import Reveal from '@/components/Reveal';
import GalleryClient from '@/components/GalleryClient';
import { BUSINESS } from '@/lib/constants';
import { getAllProjects } from '@/lib/data';

export const metadata = {
  title: `CCTV Installation Gallery | ${BUSINESS.name}`,
  description: `Showcase of our professional CCTV installation and security system fitting projects done in Balasinor and surrounding areas.`,
  openGraph: {
    title: `CCTV Showcase Portfolio — ${BUSINESS.name}`,
    description: `Check out our completed commercial and residential security system fittings.`,
  },
};

export default async function GalleryPage({ searchParams }) {
  const page = parseInt(searchParams?.page || '1', 10);
  const projects = await getAllProjects(true);

  // Paginate projects
  const itemsPerPage = 6;
  const totalProjects = projects.length;
  const totalPages = Math.ceil(totalProjects / itemsPerPage);
  const currentPage = Math.min(Math.max(page, 1), totalPages || 1);
  const paginatedProjects = projects.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      {/* Hero header */}
      <div className="relative overflow-hidden border-b border-border hero-bg grid-bg">
        <div className="container-shop py-14 sm:py-20">
          <Reveal>
            <div className="flex items-center gap-2 text-xs text-ink-500 mb-4">
              <a href="/" className="hover:text-circuit-500 transition-colors">Home</a>
              <span>/</span>
              <span className="text-ink-900 font-medium">Gallery</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-circuit-500 to-electric-500 shadow-glow">
                <Camera className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-display text-3xl font-bold text-ink-900 sm:text-4xl">
                  Our CCTV Showcase
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-ink-500 leading-relaxed">
                  We take pride in our neat wiring, optimal camera placements, and reliable setups. Browse our recently completed CCTV surveillance and security fittings.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Main projects gallery */}
      <Section className="py-12 sm:py-16">
        {paginatedProjects.length > 0 ? (
          <div>
            <GalleryClient projects={paginatedProjects} />

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-12 flex justify-center items-center gap-2 border-t border-border pt-8">
                {currentPage > 1 && (
                  <a
                    href={`/gallery?page=${currentPage - 1}`}
                    className="btn-outline px-3.5 py-1.5 text-xs bg-paper font-semibold hover:border-circuit-400 hover:text-circuit-600 transition-colors"
                  >
                    &larr; Previous
                  </a>
                )}
                <span className="text-xs font-semibold px-4 text-ink-600">
                  Page {currentPage} of {totalPages}
                </span>
                {currentPage < totalPages && (
                  <a
                    href={`/gallery?page=${currentPage + 1}`}
                    className="btn-outline px-3.5 py-1.5 text-xs bg-paper font-semibold hover:border-circuit-400 hover:text-circuit-600 transition-colors"
                  >
                    Next &rarr;
                  </a>
                )}
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-surface py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-circuit-50">
                <Camera className="h-8 w-8 text-circuit-400" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-900">
                  No projects showcased yet
                </p>
                <p className="mt-2 text-sm text-ink-500 max-w-sm">
                  We will add some showcases of our completed CCTV systems soon. Keep checking back!
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </Section>
    </>
  );
}
