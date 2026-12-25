import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/defaultPortfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  hasMultiple: boolean;
}

export default function ProjectModal({
  project,
  onClose,
  onNavigate,
  hasMultiple,
}: ProjectModalProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onNavigate('next');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate, hasMultiple]);

  if (!project) return null;

  const showImage = Boolean(project.imageUrl) && !imageFailed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#2C293D] bg-[#13121A] shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#262433] bg-[#0F0E15] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#948FA5]">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  aria-label="Previous project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262433] text-[#F5F4F9] transition-colors hover:bg-[#1B1926]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  aria-label="Next project"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#262433] text-[#F5F4F9] transition-colors hover:bg-[#1B1926]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F5F4F9] text-[#0B0A10] transition-colors hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto">
          <div className="border-b border-[#262433] bg-[#181622]">
            {showImage ? (
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="aspect-[16/9] max-h-[290px] w-full object-cover object-center"
              />
            ) : (
              <div className="flex aspect-[16/9] max-h-[260px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#19162B] via-[#111019] to-[#0B0A10] p-8 text-center text-[#F5F4F9]">
                <p className="font-mono text-xs text-[#9E99B2]">{project.stack}</p>
                <p className="mt-2 font-display text-3xl font-semibold tracking-tight">
                  {project.title}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 p-5 sm:p-7">
            <div className="flex flex-col justify-between gap-5 border-b border-[#262433] pb-5 md:flex-row md:items-end">
              <div className="space-y-2">
                <h2
                  id="case-study-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#F5F4F9] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="max-w-2xl text-[15px] leading-relaxed text-[#B8B4C6]">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#7C6CF6] px-4 py-2 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#6A5AE6]"
                  >
                    Live Preview
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#2C293D] bg-[#1B1926] px-4 py-2 text-sm font-medium text-[#F5F4F9] whitespace-nowrap transition-colors hover:border-[#7C6CF6]"
                  >
                    Source Code
                    <Github className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#948FA5]">Role</p>
                <p className="mt-1 text-sm font-medium text-[#F5F4F9]">{project.role}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#948FA5]">Technologies</p>
                <p className="mt-1 text-sm font-medium text-[#F5F4F9]">{project.stack}</p>
              </div>
            </div>

            <div className="grid gap-8 border-t border-[#262433] pt-6 md:grid-cols-3">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F4F9]">
                  The Challenge
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B4C6]">
                  {project.challenge}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F4F9]">
                  Technical Approach
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B4C6]">
                  {project.approach}
                </p>
              </div>
              <div>
                <h3 className="font-display text-base font-semibold text-[#F5F4F9]">
                  Outcome
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8B4C6]">
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
