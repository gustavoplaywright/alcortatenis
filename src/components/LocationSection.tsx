import { ExternalLink, MapPin, MessageCircle, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl, CLUB_INFO } from '../data/clubData';

const INQUIRY_TOPICS = [
  'Alquiler de cancha de Tenis',
  'Alquiler de cancha de Pádel',
  'Escuelita infantil y juvenil',
  'Clases para adultos',
  'Encordado profesional Siboasi',
  'Torneos / IML Tenis',
] as const;

export function LocationSection() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      `Hola Alcorta Tenis Club, soy ${name.trim() || 'un jugador del barrio'}.`,
      `Consulta por: ${topic}.`,
      notes.trim() ? `Detalle: ${notes.trim()}` : '',
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join(' ')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="ubicacion" className="py-16 lg:py-24 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info + Direct WhatsApp Form (5 cols) */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C85A32] font-semibold">
              04 · Ubicación y Contacto
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#181715] mt-2 leading-none">
              Vení a jugar a Castelar
            </h2>

            {/* Real exact address */}
            <div className="mt-6 p-5 bg-[#EFECE3] border border-[#1B3B2B]/20 rounded-sm space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C83326] shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#1B3B2B]/65 block">
                    Dirección oficial
                  </span>
                  <p className="font-display text-2xl font-bold uppercase text-[#181715]">
                    {CLUB_INFO.addressMain}
                  </p>
                  <p className="text-sm text-[#1B3B2B]/85">
                    Acceso también por <strong>{CLUB_INFO.addressAlt}</strong> ·{' '}
                    {CLUB_INFO.locality}, {CLUB_INFO.province}.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#1B3B2B]/15 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#1B3B2B]/65 block">
                    WhatsApp del club
                  </span>
                  <a
                    href={buildWhatsAppUrl('Hola Alcorta Tenis Club, quiero hacer una consulta.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-base font-semibold text-[#181715] hover:text-[#C83326]"
                  >
                    {CLUB_INFO.whatsappDisplay}
                  </a>
                </div>

                <a
                  href={CLUB_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#181715] hover:bg-[#1B3B2B] text-[#F7F5F0] text-xs font-semibold px-3.5 py-2 rounded-sm transition-colors"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Direct WhatsApp Inquiry Composer */}
            <form
              onSubmit={handleSubmit}
              className="mt-6 p-5 sm:p-6 bg-[#F7F5F0] border border-[#181715]/25 rounded-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold uppercase text-[#181715]">
                  Consultá directo por WhatsApp
                </h3>
                <MessageCircle className="w-5 h-5 text-[#1B3B2B]" />
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#1B3B2B]/80 mb-1"
                >
                  Tu nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej: Martín"
                  className="w-full px-3.5 py-2.5 bg-[#EFECE3]/60 border border-[#1B3B2B]/25 rounded-sm text-base sm:text-sm text-[#181715] placeholder:text-[#1B3B2B]/45 focus:outline-none focus:border-[#C85A32]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#1B3B2B]/80 mb-1"
                >
                  Motivo de la consulta
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#EFECE3]/60 border border-[#1B3B2B]/25 rounded-sm text-base sm:text-sm text-[#181715] focus:outline-none focus:border-[#C85A32]"
                >
                  {INQUIRY_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#1B3B2B]/80 mb-1"
                >
                  Día / horario o comentario (opcional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Busco turno de tenis el jueves a las 20 hs o encordado con Babolat."
                  className="w-full px-3.5 py-2 bg-[#EFECE3]/60 border border-[#1B3B2B]/25 rounded-sm text-base sm:text-sm text-[#181715] placeholder:text-[#1B3B2B]/45 focus:outline-none focus:border-[#C85A32]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#C85A32] hover:bg-[#C83326] text-[#F7F5F0] font-semibold text-sm px-5 py-3 rounded-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Enviar mensaje por WhatsApp</span>
              </button>
            </form>
          </div>

          {/* Right Integrated Google Map (7 cols) */}
          <div className="lg:col-span-7">
            <div className="border border-[#181715] rounded-sm overflow-hidden bg-[#EFECE3]">
              <div className="bg-[#181715] text-[#F7F5F0] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider">
                  Mapa interactivo · Pichincha 1082 / 1182, Castelar
                </span>
                <span className="font-mono text-[11px] text-[#D9E021]">
                  Partido de Morón · Buenos Aires
                </span>
              </div>
              <div className="aspect-square sm:aspect-[16/11] w-full bg-[#EFECE3]">
                <iframe
                  title="Mapa de ubicación de Alcorta Tenis Club en Pichincha 1082, Castelar"
                  src={CLUB_INFO.mapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
