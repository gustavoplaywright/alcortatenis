import { buildWhatsAppUrl, CLUB_INFO } from '../data/clubData';
import { AlcortaLogo } from './AlcortaLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#181715] text-[#F7F5F0] border-t border-[#181715]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#F7F5F0]/15 items-start">
          <div className="md:col-span-5">
            <AlcortaLogo size={54} variant="inverted" />
            <p className="mt-4 text-sm text-[#F7F5F0]/75 max-w-sm leading-relaxed">
              Club tradicional de tenis en polvo de ladrillo y pádel en Castelar. Canchas
              iluminadas, escuelita, competencia IML Tenis, buffet y encordado profesional.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-sm">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#E07B39] block mb-2">
              Secciones
            </span>
            <a href="#canchas" className="block text-[#F7F5F0]/80 hover:text-[#D9E021]">
              Canchas y turnos
            </a>
            <a href="#clases" className="block text-[#F7F5F0]/80 hover:text-[#D9E021]">
              Escuelita, clases e IML
            </a>
            <a href="#encordado" className="block text-[#F7F5F0]/80 hover:text-[#D9E021]">
              Encordado Siboasi y Buffet
            </a>
            <a href="#ubicacion" className="block text-[#F7F5F0]/80 hover:text-[#D9E021]">
              Ubicación y contacto
            </a>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#E07B39] block mb-2">
              Club en Castelar
            </span>
            <p className="text-[#F7F5F0]/90">
              {CLUB_INFO.addressMain} (y acceso {CLUB_INFO.addressAlt})
            </p>
            <p className="text-[#F7F5F0]/70">
              {CLUB_INFO.locality}, {CLUB_INFO.province}
            </p>
            <p className="pt-1">
              WhatsApp:{' '}
              <a
                href={buildWhatsAppUrl('Hola Alcorta Tenis Club, tengo una consulta.')}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[#D9E021] hover:underline"
              >
                {CLUB_INFO.whatsappDisplay}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#F7F5F0]/60">
          <span>© {CURRENT_YEAR} Alcorta Tenis Club · Castelar, Buenos Aires.</span>
          <span className="font-mono text-[11px] text-[#F7F5F0]/55">
            {CLUB_INFO.addressMain} · {CLUB_INFO.locality}
          </span>
        </div>
      </div>
    </footer>
  );
}
