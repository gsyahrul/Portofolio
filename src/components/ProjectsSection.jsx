import { useState } from 'react';
import { ArrowUpRight, FolderGit2, ShieldAlert, Server } from 'lucide-react';
import ProjectModal from './ProjectModal';

const CATEGORY_ICON = {
  web: FolderGit2,
  qa: ShieldAlert,
  infra: Server,
};

export default function ProjectsSection({ copy }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'all'
      ? copy.items
      : copy.items.filter((project) => project.categoryKey === activeFilter);

  return (
    <section
      id="projects"
      className="border-b border-[#A855F7]/40 bg-gradient-to-b from-[#4C1D95] via-[#5B21B6] to-[#6B21A8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-script text-2xl text-[#FDBA74] text-glow-sunset">
              {copy.eyebrow}
            </p>
            <h2 className="mt-1 font-neon text-2xl tracking-wide text-white text-glow-pink sm:text-3xl">
              {copy.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#F3E8FF] sm:text-base">
              {copy.subtitle}
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#F472B6]/40 bg-[#4C1D95]/85 p-1"
            role="tablist"
            aria-label="Project category filters"
          >
            {copy.filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-lg px-3.5 py-2 font-neon text-xs tracking-wide transition-all sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF2E93] to-[#FB923C] text-white shadow-neon-pink'
                      : 'text-[#F3E8FF] hover:bg-[#6D28D9] hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => {
            const CategoryIcon = CATEGORY_ICON[project.categoryKey] || FolderGit2;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setSelectedProject(project)}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#F472B6]/35 bg-[#5B21B6]/65 p-6 text-left backdrop-blur-sm transition-all hover:border-[#FB923C] hover:bg-[#701A75]/65 hover:shadow-neon-pink focus:outline-none focus:ring-2 focus:ring-[#FB923C]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FDBA74]">
                      <CategoryIcon className="h-3.5 w-3.5 text-[#FF2E93]" aria-hidden="true" />
                      {project.categoryLabel}
                    </span>
                    <span className="inline-flex items-center rounded-md border border-[#FF2E93]/45 bg-[#FF2E93]/25 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FFF7ED]">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-neon text-lg tracking-wide text-white transition-colors group-hover:text-[#FDBA74] sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#FDF4FF]/90">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 w-full">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#A855F7]/45 bg-[#4C1D95]/85 px-2.5 py-1 font-mono text-xs font-medium text-[#FCE7F3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#A855F7]/40 pt-4 font-neon text-xs tracking-wide text-[#F9A8D4] group-hover:text-[#FDBA74]">
                    <span>{copy.inspectButton}</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        labels={copy.modalLabels}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
