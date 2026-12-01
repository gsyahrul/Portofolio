import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { CONTACT_LINKS } from '../data/portfolioData';

export default function ContactFooterSection({ copy }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_LINKS.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer id="contact" className="bg-[#4C1D95] pt-16 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* GTA 6 50% Neon Purple / 30% Pink / 20% Sunset Orange Contact Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#F472B6]/50 bg-gradient-to-br from-[#6D28D9] via-[#BE185D] to-[#EA580C] p-8 text-white shadow-neon-pink sm:p-12">
          <div
            className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#A855F7]/40 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-[#FB923C]/45 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FDBA74]/55 bg-[#4C1D95]/65 px-3 py-1 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#FB923C]" aria-hidden="true" />
                <span className="font-mono text-xs font-semibold text-[#FED7AA]">
                  {copy.eyebrow}
                </span>
              </div>

              <h2 className="mt-5 font-neon text-2xl tracking-wide text-white text-glow-pink sm:text-4xl">
                {copy.title}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#FFF7ED] sm:text-base">
                {copy.subtitle}
              </p>

              {/* Location Row */}
              <div className="mt-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#FED7AA] sm:text-sm">
                <MapPin className="h-4 w-4 text-[#FB923C]" aria-hidden="true" />
                <span>
                  {copy.locationLabel}: {copy.locationValue}
                </span>
              </div>
            </div>

            {/* Direct Interactive Contact Actions */}
            <div className="space-y-3 lg:col-span-5">
              {/* Email Card + One-Click Copy */}
              <div className="rounded-2xl border border-[#F472B6]/45 bg-[#4C1D95]/75 p-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F9A8D4]">
                    <Mail className="h-3.5 w-3.5 text-[#FB923C]" aria-hidden="true" />
                    <span>{copy.emailLabel}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all ${
                      copied
                        ? 'bg-gradient-to-r from-[#FF2E93] to-[#FB923C] text-white shadow-neon-pink'
                        : 'border border-[#F472B6]/45 bg-[#5B21B6] text-white hover:border-[#FB923C] hover:bg-[#FF2E93]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.copiedButton}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.copyButton}</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`mailto:${CONTACT_LINKS.email}`}
                  className="mt-2 inline-flex items-center gap-1.5 font-mono text-sm font-medium text-white transition-colors hover:text-[#FDBA74]"
                >
                  <span>{CONTACT_LINKS.email}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FB923C]" aria-hidden="true" />
                </a>
              </div>

              {/* WhatsApp */}
              <a
                href={CONTACT_LINKS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#F472B6]/45 bg-[#4C1D95]/75 p-4 backdrop-blur-md transition-all hover:border-[#FB923C] hover:bg-[#5B21B6]/90 hover:shadow-neon-sunset"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF2E93]/40 to-[#FB923C]/40 text-[#FFF7ED]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F9A8D4]">
                      {copy.whatsappLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-white">
                      {CONTACT_LINKS.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#F9A8D4] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FB923C]"
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn */}
              <a
                href={CONTACT_LINKS.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[#F472B6]/45 bg-[#4C1D95]/75 p-4 backdrop-blur-md transition-all hover:border-[#FF2E93] hover:bg-[#5B21B6]/90 hover:shadow-neon-pink"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#A855F7]/45 to-[#FF2E93]/40 text-[#FFF7ED]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F9A8D4]">
                      {copy.linkedinLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-medium text-white">
                      {CONTACT_LINKS.linkedinDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#F9A8D4] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF2E93]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Minimalist Footer */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#A855F7]/40 py-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2 text-xs text-[#F3E8FF]">
            <span className="font-gta text-lg tracking-wider text-white">
              Syahrul Gunawan
            </span>
            <span className="text-[#F472B6]">|</span>
            <span className="font-sans font-medium text-[#F3E8FF]">{copy.footerText}</span>
          </div>

          <p className="font-mono text-xs text-[#FED7AA]">{copy.locationValue}</p>
        </div>
      </div>
    </footer>
  );
}
