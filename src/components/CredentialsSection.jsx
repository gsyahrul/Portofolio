import { Award, BadgeCheck, BookOpen, GraduationCap } from 'lucide-react';

export default function CredentialsSection({ copy }) {
  return (
    <section
      id="credentials"
      className="border-b border-[#A855F7]/40 bg-gradient-to-b from-[#5B21B6] to-[#4C1D95] py-16 sm:py-20"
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

        {/* 2-Column Structured Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column: Education + Intensive Vocational Training */}
          <div className="space-y-8">
            {/* Education */}
            <div className="rounded-2xl border border-[#F472B6]/35 bg-[#6D28D9]/45 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FB923C]/45 bg-gradient-to-br from-[#FF2E93]/35 to-[#FB923C]/35 text-[#FFF7ED]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold tracking-tight text-white">
                  {copy.educationHeading}
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {copy.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-[#A855F7]/40 bg-[#4C1D95]/75 p-4"
                  >
                    <p className="text-sm font-bold text-white sm:text-base">
                      {edu.degree}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#F9A8D4]">
                      {edu.institution}
                    </p>
                    <p className="mt-2 inline-flex rounded-md border border-[#FB923C]/45 bg-gradient-to-r from-[#FF2E93]/30 to-[#FB923C]/25 px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FED7AA]">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Intensive Vocational Training */}
            <div className="rounded-2xl border border-[#F472B6]/35 bg-[#6D28D9]/45 p-6 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#F472B6]/45 bg-[#FF2E93]/30 text-[#FFF7ED]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold tracking-tight text-white">
                  {copy.trainingHeading}
                </h3>
              </div>

              <div className="mt-4 space-y-3">
                {copy.training.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#A855F7]/40 bg-[#4C1D95]/75 p-4"
                  >
                    <p className="text-sm font-bold text-white">{item.title}</p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-[#FDBA74]">
                      {item.provider}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#FDF4FF]/90 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Certifications */}
          <div className="flex flex-col rounded-2xl border border-[#F472B6]/35 bg-[#6D28D9]/45 p-6 backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#FB923C]/45 bg-gradient-to-br from-[#FF2E93]/35 to-[#FB923C]/35 text-[#FFF7ED]">
                <Award className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold tracking-tight text-white">
                {copy.certificationsHeading}
              </h3>
            </div>

            <div className="mt-4 grid flex-1 grid-cols-1 gap-3">
              {copy.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between rounded-xl border border-[#A855F7]/40 bg-[#4C1D95]/75 p-5 transition-all hover:border-[#FB923C] hover:bg-[#701A75]/60 hover:shadow-neon-pink"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <BadgeCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#FB923C]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-white sm:text-base">
                          {cert.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#F3E8FF] sm:text-sm">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-md border border-[#F472B6]/45 bg-[#FF2E93]/25 px-2.5 py-1 font-mono text-xs font-semibold text-[#FFF7ED]">
                      {cert.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
