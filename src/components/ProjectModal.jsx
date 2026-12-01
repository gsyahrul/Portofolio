import { useEffect } from 'react';
import {
  CheckCircle2,
  FlaskConical,
  Layers,
  Target,
  Wrench,
  X,
} from 'lucide-react';

export default function ProjectModal({ project, labels, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#4C1D95]/70 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#F472B6]/55 bg-gradient-to-br from-[#5B21B6] via-[#6D28D9] to-[#831843] text-white shadow-neon-pink"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#F472B6]/35 bg-[#5B21B6]/95 px-6 py-5 backdrop-blur-sm">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-[#FB923C]/50 bg-[#FB923C]/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FED7AA]">
                {project.badge}
              </span>
              <span className="font-mono text-xs font-medium text-[#F9A8D4]">
                {labels.category}: {project.categoryLabel}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 font-neon text-xl tracking-wide text-white text-glow-pink sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F472B6]/45 bg-[#4C1D95]/85 text-white transition-colors hover:border-[#FB923C] hover:bg-gradient-to-r hover:from-[#FF2E93] hover:to-[#FB923C]"
            aria-label={labels.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 px-6 py-6">
          {/* Tech Stack */}
          <div>
            <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FED7AA]">
              <Layers className="h-3.5 w-3.5 text-[#FF2E93]" aria-hidden="true" />
              <span>{labels.stack}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[#F472B6]/40 bg-[#4C1D95]/80 px-2.5 py-1 font-mono text-xs font-medium text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#F472B6]/35 bg-[#4C1D95]/70 p-4">
              <div className="flex items-center gap-2 font-neon text-sm tracking-wide text-white">
                <Target className="h-4 w-4 text-[#FF2E93]" aria-hidden="true" />
                <span>{labels.problem}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FDF4FF]/90">
                {project.caseStudy.problem}
              </p>
            </div>

            <div className="rounded-xl border border-[#F472B6]/35 bg-[#4C1D95]/70 p-4">
              <div className="flex items-center gap-2 font-neon text-sm tracking-wide text-white">
                <Wrench className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
                <span>{labels.solution}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FDF4FF]/90">
                {project.caseStudy.solution}
              </p>
            </div>
          </div>

          {/* Testing & Validation */}
          <div className="rounded-xl border border-[#A855F7]/45 bg-[#4C1D95]/80 p-4">
            <div className="flex items-center gap-2 font-neon text-sm tracking-wide text-white">
              <FlaskConical className="h-4 w-4 text-[#F9A8D4]" aria-hidden="true" />
              <span>{labels.testing}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#FDF4FF]/90">
              {project.caseStudy.testing}
            </p>
          </div>

          {/* Key Outcomes */}
          <div className="rounded-xl border border-[#FB923C]/50 bg-gradient-to-r from-[#FF2E93]/25 via-[#EC4899]/20 to-[#FB923C]/25 p-5">
            <div className="flex items-center gap-2 font-neon text-sm tracking-wide text-white">
              <CheckCircle2 className="h-4 w-4 text-[#FDBA74]" aria-hidden="true" />
              <span>{labels.outcomes}</span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {project.caseStudy.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#FFF7ED]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FB923C]"
                    aria-hidden="true"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
