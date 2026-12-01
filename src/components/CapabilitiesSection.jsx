import { Code2, Server, ShieldCheck } from 'lucide-react';

const CAPABILITY_ICONS = {
  Code2,
  ShieldCheck,
  Server,
};

export default function CapabilitiesSection({ copy }) {
  return (
    <section
      id="capabilities"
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {copy.items.map((item) => {
            const Icon = CAPABILITY_ICONS[item.icon] || Code2;
            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-[#F472B6]/35 bg-[#6D28D9]/55 p-6 backdrop-blur-sm transition-all hover:border-[#FF2E93] hover:bg-[#701A75]/55 hover:shadow-neon-pink"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FB923C]/45 bg-gradient-to-br from-[#FF2E93]/40 to-[#FB923C]/35 text-[#FFF7ED]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#F9A8D4]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#FDF4FF]/90">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#A855F7]/40 pt-4">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#F472B6]/35 bg-[#4C1D95]/80 px-2.5 py-1 font-mono text-xs font-medium text-[#FED7AA]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
