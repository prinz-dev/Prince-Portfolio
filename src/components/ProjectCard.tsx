import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/defaultPortfolio';

interface ProjectCardProps {
  project: ProjectItem;
  layoutClass?: string;
  featured?: boolean;
  onOpen: (project: ProjectItem) => void;
}

export default function ProjectCard({
  project,
  layoutClass = '',
  featured = false,
  onOpen,
}: ProjectCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.imageUrl) && !imageFailed;
  const isMotionLab = project.id === 'css-motion-specimen' && !showImage;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-[#262433] bg-[#13121A] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#3A3552] ${layoutClass}`}
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Open case study for ${project.title}`}
        className="flex h-full w-full flex-col text-left focus-visible:outline-offset-[-2px]"
      >
        {/* Media Frame */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#262433] bg-[#181622] lg:aspect-auto lg:h-[310px]">
          {showImage ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              loading={featured ? 'eager' : 'lazy'}
              onError={() => setImageFailed(true)}
              className="h-full w-full object-cover object-center brightness-[0.94] contrast-[1.03] transition-all duration-300 ease-out group-hover:scale-[1.025] group-hover:brightness-100"
            />
          ) : isMotionLab ? (
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#141221] via-[#100F17] to-[#0B0A10] p-6 text-[#F5F4F9] sm:p-7">
              <div className="flex items-center justify-between text-xs text-[#9E99B2]">
                <span className="font-mono">01—12 CSS Studies</span>
                <span className="font-mono">60fps · GPU</span>
              </div>
              <div className="grid grid-cols-3 gap-3 py-3">
                <div className="flex aspect-square flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="block h-1.5 w-6 rounded-full bg-[#7C6CF6]" />
                  <span className="font-mono text-[11px] text-[#CFCBDF]">clamp()</span>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-lg border border-[#9689FF]/40 bg-[#7C6CF6] p-2.5 transition-transform duration-300 group-hover:scale-[1.04]">
                  <span className="block h-1.5 w-6 rounded-full bg-white" />
                  <span className="font-mono text-[11px] text-white">grid</span>
                </div>
                <div className="flex aspect-square flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-2.5 transition-transform duration-300 group-hover:translate-y-1">
                  <span className="block h-1.5 w-6 rounded-full bg-[#C7C2DE]" />
                  <span className="font-mono text-[11px] text-[#CFCBDF]">motion</span>
                </div>
              </div>
              <div className="border-t border-white/10 pt-3">
                <span className="font-display text-lg font-semibold tracking-tight text-[#F5F4F9]">
                  Native CSS Transitions &amp; Fluid Type
                </span>
              </div>
            </div>
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1B1829] via-[#13121A] to-[#262040] p-6">
              <span className="font-mono text-xs text-[#9E99B2]">{project.year}</span>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-[#F5F4F9]">
                  {project.title}
                </p>
                <p className="mt-1 text-sm text-[#B8B4C6]">{project.stack}</p>
              </div>
            </div>
          )}
        </div>

        {/* Clean Unboxed Metadata & Editorial Summary */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[#948FA5]">
              <span className="whitespace-nowrap">
                {project.category} · <span className="tabular-nums">{project.year}</span>
              </span>
              <span className="min-w-0 truncate font-medium text-[#ABA6BC]">
                {project.stack}
              </span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h3
                className={`font-display font-semibold tracking-tight text-[#F5F4F9] transition-colors group-hover:text-[#A295FF] ${
                  featured ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                }`}
              >
                {project.title}
              </h3>
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#948FA5] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A295FF]"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-[#B8B4C6] sm:text-[15px]">
              {project.summary}
            </p>
          </div>
        </div>
      </button>
    </article>
  );
}
