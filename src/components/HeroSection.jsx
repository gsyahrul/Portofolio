import {
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Cpu,
  FileCheck2,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';

const METRIC_ICONS = {
  GraduationCap,
  Clock,
  FileCheck2,
  Cpu,
};

export default function HeroSection({ copy }) {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#A855F7]/40 bg-gradient-to-br from-[#4C1D95] via-[#701A75] to-[#C2410C]/85"
    >
      {/* GTA 6 Vice City Sunset Horizon Glows & Neon Grid */}
      <div className="bg-grid-gta pointer-events-none absolute inset-0 opacity-75" />
      <div
        className="pointer-events-none absolute -left-24 -top-28 h-[28rem] w-[28rem] rounded-full bg-[#9333EA]/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/3 top-10 h-80 w-80 rounded-full bg-[#FF2E93]/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-16 h-96 w-96 rounded-full bg-[#FB923C]/45 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-4xl">
          {/* Status Badge + Location */}
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F472B6]/55 bg-[#5B21B6]/70 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FB923C] opacity-80" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FB923C]" />
              </span>
              <span className="text-xs font-semibold text-[#FFF7ED] sm:text-sm">
                {copy.statusBadge}
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FB923C]/45 bg-[#5B21B6]/70 px-3 py-1.5 font-mono text-xs font-medium text-[#FED7AA] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#FB923C]" aria-hidden="true" />
              {copy.locationLabel}
            </span>
          </div>

          {/* Vice City Script Tagline */}
          <p className="font-script text-2xl text-[#FDBA74] text-glow-sunset sm:text-3xl">
            Portfolio
          </p>

          {/* Headline (Tilt Neon Display) */}
          <h1 className="mt-2 font-neon text-3xl tracking-wide text-white text-glow-pink sm:text-5xl sm:leading-[1.14]">
            {copy.headline}
          </h1>

          {/* GTA 6 50/30/20 Gradient Accent Bar */}
          <div
            className="mt-5 h-1.5 w-36 rounded-full bg-gradient-to-r from-[#A855F7] via-[#FF2E93] to-[#FB923C] shadow-neon-pink"
            aria-hidden="true"
          />

          {/* Subheadline */}
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#FDF4FF] sm:text-lg">
            {copy.subheadline}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#FF2E93] via-[#F43F5E] to-[#FB923C] px-5 py-3 font-neon text-sm tracking-wide text-white shadow-neon-pink transition-all hover:brightness-110"
            >
              <span>{copy.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={CONTACT_LINKS.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#F472B6]/60 bg-[#5B21B6]/75 px-5 py-3 font-neon text-sm tracking-wide text-white backdrop-blur-sm transition-all hover:border-[#FB923C] hover:bg-[#FF2E93]/30 hover:shadow-neon-sunset"
            >
              <span>{copy.ctaSecondary}</span>
              <ArrowUpRight className="h-4 w-4 text-[#FDBA74]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Key Metrics Bar (4-Column Grid) */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.metrics.map((metric) => {
            const Icon = METRIC_ICONS[metric.icon] || Cpu;
            return (
              <div
                key={metric.label}
                className="group rounded-xl border border-[#F472B6]/35 bg-[#5B21B6]/75 p-5 backdrop-blur-md transition-all hover:border-[#FB923C] hover:bg-[#6D28D9]/85 hover:shadow-neon-pink"
              >
                <div className="flex items-center justify-between">
                  <span className="bg-gradient-to-r from-[#F9A8D4] via-[#FF2E93] to-[#FDBA74] bg-clip-text font-gta text-2xl tracking-wider text-transparent sm:text-3xl">
                    {metric.value}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FF2E93]/40 bg-[#701A75]/70 text-[#FDBA74] transition-colors group-hover:border-[#FB923C] group-hover:bg-gradient-to-br group-hover:from-[#FF2E93] group-hover:to-[#FB923C] group-hover:text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-2.5 text-sm font-medium text-[#FDF4FF]">{metric.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
