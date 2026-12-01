import { useState } from 'react';
import { Globe, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ lang, onToggleLang, copy }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#A855F7]/40 bg-[#4C1D95]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram + Name */}
        <a
          href="#about"
          className="group flex items-center gap-2.5 text-white focus:outline-none"
        >
          <span className="flex h-9 items-center rounded-lg border border-[#F472B6]/45 bg-[#6D28D9]/80 px-2.5 font-mono text-sm font-semibold tracking-tight text-white transition-all group-hover:border-[#FB923C] group-hover:shadow-neon-pink">
            SG
            <span className="text-[#FB923C]">.</span>
          </span>
          <span className="text-sm font-bold tracking-tight text-white sm:text-base">
            Syahrul Gunawan
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {copy.links.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-sm font-medium text-[#F3E8FF] transition-colors hover:text-[#FDBA74]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Language Toggle + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <div
            className="inline-flex items-center rounded-lg border border-[#A855F7]/45 bg-[#5B21B6]/80 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-[#FDBA74]" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-md px-2 py-1 font-mono text-xs font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#FF2E93] to-[#FB923C] text-white shadow-sm'
                  : 'text-[#E9D5FF] hover:text-white'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('id')}
              className={`rounded-md px-2 py-1 font-mono text-xs font-semibold transition-all ${
                lang === 'id'
                  ? 'bg-gradient-to-r from-[#FF2E93] to-[#FB923C] text-white shadow-sm'
                  : 'text-[#E9D5FF] hover:text-white'
              }`}
              aria-pressed={lang === 'id'}
            >
              ID
            </button>
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF2E93] via-[#F43F5E] to-[#FB923C] px-3.5 py-2 text-xs font-semibold text-white shadow-neon-pink transition-all hover:brightness-110 sm:inline-flex sm:text-sm"
          >
            <span>{copy.cta}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#A855F7]/45 bg-[#5B21B6] text-white transition-colors hover:border-[#FF2E93] lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.menuCloseLabel : copy.menuOpenLabel}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#A855F7]/40 bg-[#5B21B6] px-4 py-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {copy.links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleLinkClick}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#FDF4FF] transition-colors hover:bg-[#6D28D9] hover:text-[#FDBA74]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FF2E93] via-[#F43F5E] to-[#FB923C] px-4 py-2.5 text-sm font-semibold text-white shadow-neon-pink transition-all hover:brightness-110"
            >
              <span>{copy.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
