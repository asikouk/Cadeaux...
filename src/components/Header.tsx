import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#catalogue', label: 'Nos box' },
  { href: '#gammes', label: 'Gammes' },
  { href: '#personnaliser', label: 'Personnaliser' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F0DFE4] bg-[#FCF8F7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#accueil"
          className="shrink-0 whitespace-nowrap font-serif text-xl font-semibold tracking-tight text-[#7A1F3D] transition-opacity hover:opacity-85 sm:text-2xl"
        >
          DREAMS <span className="font-normal italic">Gift</span>
        </a>

        <nav
          aria-label="Navigation principale"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-[#4A393E] underline-offset-4 transition-colors hover:text-[#7A1F3D] hover:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#personnaliser"
            className="hidden shrink-0 whitespace-nowrap rounded-full bg-[#7A1F3D] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#5E162E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D] md:inline-flex"
          >
            Précommander
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#7A1F3D] transition-colors hover:bg-[#F9EEF1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F3D] md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Navigation mobile"
          className="border-t border-[#F0DFE4] bg-[#FCF8F7] px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#2E2226] transition-colors hover:bg-[#F9EEF1] hover:text-[#7A1F3D]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#personnaliser"
              onClick={handleLinkClick}
              className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#7A1F3D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#5E162E]"
            >
              Précommander
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
