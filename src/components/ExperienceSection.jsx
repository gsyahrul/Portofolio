import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function ExperienceSection({ copy }) {
  return (
    <section
      id="experience"
      className="border-b border-[#A855F7]/40 bg-gradient-to-b from-[#6B21A8] to-[#5B21B6] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FDBA74]">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {copy.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#F3E8FF] sm:text-base">
            {copy.subtitle}
          </p>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="relative mt-12 pl-6 sm:pl-8">
          {/* Vertical Spine (Purple -> Pink -> Sunset Orange) */}
          <div
            className="absolute bottom-2 left-2.5 top-2 w-0.5 bg-gradient-to-b from-[#FB923C] via-[#FF2E93] to-[#A855F7] sm:left-3.5"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {copy.items.map((item, idx) => (
              <article key={`${item.organization}-${item.period}`} className="relative">
                {/* Timeline Dot */}
                <span
                  className={`absolute -left-[22px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-[#5B21B6] sm:-left-[26px] ${
                    idx === 0 ? 'border-[#FB923C] shadow-neon-sunset' : 'border-[#FF2E93]'
                  }`}
                  aria-hidden="true"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 0 ? 'bg-[#FB923C]' : 'bg-[#FF2E93]'
                    }`}
                  />
                </span>

                <div className="rounded-2xl border border-[#F472B6]/35 bg-[#4C1D95]/75 p-6 backdrop-blur-sm transition-all hover:border-[#FB923C] hover:bg-[#701A75]/60 hover:shadow-neon-pink">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#FF2E93]/45 bg-[#FF2E93]/25 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FFF7ED]">
                        <Briefcase className="h-3 w-3 text-[#FDBA74]" aria-hidden="true" />
                        {item.type}
                      </span>
                      <h3 className="mt-2.5 text-lg font-bold tracking-tight text-white">
                        {item.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#FDBA74]">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#FDF4FF] sm:flex-col sm:items-end sm:gap-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#FB923C]" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#F9A8D4]">
                        <MapPin className="h-3.5 w-3.5 text-[#FF2E93]" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#FDF4FF]/90">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[#A855F7]/45 bg-[#5B21B6]/85 px-2.5 py-1 font-mono text-xs font-medium text-[#FED7AA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
