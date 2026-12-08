import { ArrowUpRight, Coffee, Crosshair, Layers, ShieldCheck, SlidersHorizontal, Wrench } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLUB_INFO,
  publicAsset,
  STRINGING_BRANDS,
  STRINGING_SPECS,
} from '../data/clubData';

const SPEC_ICONS = [Crosshair, SlidersHorizontal, ShieldCheck, Layers] as const;

export function ServicesBento() {
  const stringingUrl = buildWhatsAppUrl(
    'Hola Alcorta Tenis Club, quiero consultar por el servicio técnico de encordado profesional en máquina Siboasi.'
  );
  const clubLifeUrl = buildWhatsAppUrl(
    'Hola Alcorta Tenis Club, quiero hacer una consulta sobre el club y el buffet / tercer tiempo.'
  );

  return (
    <section id="encordado" className="py-16 lg:py-24 border-b border-[#1B3B2B]/15 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-10">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C85A32] font-semibold">
            03 · Servicios del Club
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#181715] mt-2 leading-none">
            Más que canchas: taller de encordado y tercer tiempo
          </h2>
          <p className="mt-3 text-base text-[#1B3B2B]/85 leading-relaxed">
            Además del alquiler de canchas y las clases de tenis y pádel, el club cuenta con taller
            técnico propio con máquina electrónica de última generación y buffet para quedarse
            después de jugar.
          </p>
        </div>

        {/* Asymmetric 2-Module Contrasting Bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Module 1 (Featured Dark Charcoal Technical Module — echoing flyer 1000316314 & logo bottom arc) */}
          <div className="lg:col-span-7 bg-[#181715] text-[#F7F5F0] rounded-sm border border-[#181715] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F7F5F0]/15">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C83326] font-semibold">
                  <Wrench className="w-4 h-4" />
                  Taller Técnico de Encordado
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider bg-[#C83326] text-[#F7F5F0] px-2.5 py-1 rounded-sm font-semibold">
                  Entrega rápida
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-8">
                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight leading-[0.98]">
                    Encordado profesional con{' '}
                    <span className="text-[#E07B39]">máquina SIBOASI</span> de última generación
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#F7F5F0]/80 leading-relaxed">
                    Asesoramiento personalizado según tu nivel de juego, ajuste exacto de tensión y
                    cambio de cubre-grips para que sientas la diferencia en cada golpe.
                  </p>
                </div>

                {/* Cropped visual reference of the SIBOASI stringing machine from the club flyer */}
                <div className="sm:col-span-4">
                  <div className="relative aspect-[4/3] sm:aspect-square rounded-sm overflow-hidden border border-[#F7F5F0]/20 bg-[#252320]">
                    <img
                      src={publicAsset('images/encordado-siboasi.jpg')}
                      alt="Máquina electrónica Siboasi de encordado profesional en Alcorta Tenis Club"
                      className="w-full h-full object-cover object-[92%_28%]"
                    />
                    <span className="absolute bottom-1.5 right-1.5 bg-[#181715]/90 text-[#F7F5F0] font-mono text-[10px] px-2 py-0.5 border border-[#F7F5F0]/20">
                      SIBOASI Digital
                    </span>
                  </div>
                </div>
              </div>

              {/* 4 structured benefits from 1000316314.png */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-[#F7F5F0]/15">
                {STRINGING_SPECS.map((spec, idx) => {
                  const Icon = SPEC_ICONS[idx];
                  return (
                    <div key={spec.title} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-sm bg-[#252320] border border-[#C83326]/50 flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4 h-4 text-[#C83326]" />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-bold uppercase tracking-wide text-[#F7F5F0]">
                          {spec.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#F7F5F0]/75 leading-snug mt-0.5">
                          {spec.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* First-tier brands */}
              <div className="mt-6 pt-5 border-t border-[#F7F5F0]/15">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C83326] font-semibold block mb-2.5">
                  Trabajamos con primeras marcas
                </span>
                <div className="flex flex-wrap gap-2">
                  {STRINGING_BRANDS.map((brand) => (
                    <span
                      key={brand}
                      className="font-mono text-xs font-semibold px-3 py-1.5 bg-[#252320] border border-[#F7F5F0]/15 text-[#F7F5F0] rounded-sm"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-[#F7F5F0]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs font-mono text-[#F7F5F0]/75">
                Retiro y entrega en {CLUB_INFO.addressMain} · WhatsApp {CLUB_INFO.whatsappDisplay}
              </div>
              <a
                href={stringingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#C83326] hover:bg-[#C85A32] text-[#F7F5F0] text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                <span>Encordar mi raqueta</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Module 2 (Warm Chalk & Terracotta Buffet + Club Life Module) */}
          <div className="lg:col-span-5 bg-[#EFECE3] text-[#181715] rounded-sm border border-[#1B3B2B]/20 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#1B3B2B]/15">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#C85A32] font-semibold">
                  <Coffee className="w-4 h-4" />
                  Buffet &amp; Tercer Tiempo
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#1B3B2B] border border-[#1B3B2B]/25 px-2.5 py-1 rounded-sm">
                  En el club
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase tracking-tight mt-6 leading-[0.98]">
                El punto de encuentro post-partido en Castelar
              </h3>

              <p className="mt-4 text-sm sm:text-base text-[#1B3B2B]/90 leading-relaxed">
                Después de un set intenso en el polvo de ladrillo o un partido de pádel, el
                buffet del club te espera con bebidas frescas, café y minutas para compartir el
                tercer tiempo con tu grupo.
              </p>

              <div className="mt-7 space-y-4 border-t border-[#1B3B2B]/15 pt-6">
                <div className="border-l-2 border-[#C85A32] pl-3.5">
                  <h4 className="font-display text-xl font-bold uppercase text-[#181715]">
                    Tercer tiempo y torneos
                  </h4>
                  <p className="text-sm text-[#1B3B2B]/80 mt-0.5">
                    Mesas junto a las canchas para seguir las fechas de IML Tenis y los torneos
                    internos de fin de semana.
                  </p>
                </div>

                <div className="border-l-2 border-[#1B3B2B] pl-3.5">
                  <h4 className="font-display text-xl font-bold uppercase text-[#181715]">
                    Todo resuelto en un mismo lugar
                  </h4>
                  <p className="text-sm text-[#1B3B2B]/80 mt-0.5">
                    Canchas iluminadas, clases, encordado con máquina Siboasi, cubre-grips y buffet
                    para jugadores y familias del barrio.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#1B3B2B]/15 flex flex-wrap items-center justify-between gap-3">
              <span className="font-serif italic text-base text-[#C85A32]">
                Ambiente familiar de club de barrio
              </span>
              <a
                href={clubLifeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#181715] hover:text-[#C83326] transition-colors shrink-0"
              >
                <span>Escribir al club</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
