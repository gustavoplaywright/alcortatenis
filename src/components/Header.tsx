import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl } from '../data/clubData';
import { AlcortaLogo } from './AlcortaLogo';

const NAV_LINKS = [
  { href: '#canchas', label: 'Canchas' },
  { href: '#clases', label: 'Clases y Escuelita' },
  { href: '#encordado', label: 'Encordado' },
  { href: '#ubicacion', label: 'Ubicación' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const reserveUrl = buildWhatsAppUrl(
    'Hola Alcorta Tenis Club, quiero consultar disponibilidad para reservar una cancha.'
  );

  return (
    <header className="sticky top-0 z-30 bg-[#F7F5F0]/95 border-b border-[#1B3B2B]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="#inicio"
            className="min-w-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C85A32] rounded-sm"
            aria-label="Inicio — Alcorta Tenis Club"
          >
            <AlcortaLogo size={42} showWordmark />
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1B3B2B] hover:text-[#C83326] transition-colors tracking-tight"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={reserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#C85A32] hover:bg-[#C83326] text-[#F7F5F0] text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors border border-[#181715]/15"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Reservar cancha</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center p-2 text-[#1B3B2B] border border-[#1B3B2B]/20 rounded-sm hover:bg-[#EFECE3]"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#1B3B2B]/15 bg-[#F7F5F0] px-4 py-4 space-y-3">
          <nav className="flex flex-col space-y-2.5" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-base font-medium text-[#1B3B2B] py-1.5 border-b border-[#1B3B2B]/10 hover:text-[#C83326]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={reserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="inline-flex w-full items-center justify-center gap-2 bg-[#C85A32] text-[#F7F5F0] text-sm font-semibold px-4 py-3 rounded-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Reservar cancha por WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
