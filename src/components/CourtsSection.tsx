import { ArrowUpRight, Lightbulb, Repeat, Sun } from 'lucide-react';
import { useState } from 'react';
import { buildWhatsAppUrl, CLUB_INFO, COURT_MODALITIES, publicAsset } from '../data/clubData';

type SportChoice = 'Tenis (Polvo de ladrillo)' | 'Pádel';
type TimeWindow = 'Mañana' | 'Tarde' | 'Nocturno iluminado';

export function CourtsSection() {
  const [selectedSport, setSelectedSport] = useState<SportChoice>('Tenis (Polvo de ladrillo)');
  const [selectedWindow, setSelectedWindow] = useState<TimeWindow>('Nocturno iluminado');

  const availabilityUrl = buildWhatsAppUrl(
    `Hola Alcorta Tenis Club, quiero consultar disponibilidad para ${selectedSport} en horario ${selectedWindow}.`
  );

  return (
    <section id="canchas" className="py-16 lg:py-24 border-b border-[#1B3B2B]/15 bg-[#F7F5F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split Header + Photo Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-10 border-b border-[#1B3B2B]/15">
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C85A32] font-semibold">
              01 · Canchas y Turnos
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#181715] mt-2 leading-none">
              Tenis en polvo de ladrillo &amp; Pádel por turno
            </h2>
            <p className="mt-4 text-base text-[#1B3B2B]/85 max-w-2xl leading-relaxed">
              Elegí entre nuestras <strong>3 canchas de tenis de polvo de ladrillo iluminadas</strong>{' '}
              o nuestras <strong>canchas de pádel</strong>. Turnos sueltos, abonos fijos para tu
              grupo semanal o partidos nocturnos bajo reflectores.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
            <div className="flex items-center gap-3 bg-[#EFECE3] border border-[#1B3B2B]/15 p-3 rounded-sm">
              <img
                src={publicAsset('images/cancha-polvo-1.jpg')}
                alt="Vista de cancha de tenis de polvo de ladrillo en Alcorta Tenis Club"
                className="w-16 h-16 object-cover rounded-sm shrink-0 border border-[#181715]/20"
              />
              <div className="text-xs leading-snug">
                <span className="font-mono uppercase text-[10px] text-[#C83326] font-semibold block">
                  Infraestructura real
                </span>
                <strong className="text-[#181715] text-sm block">3 canchas polvo + Pádel</strong>
                <span className="text-[#1B3B2B]/75">Ingreso Pichincha 1082 y 1182</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two-discipline comparison strip (Asymmetric horizontal bands, NOT equal icon cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#1B3B2B]/15">
          <div className="lg:col-span-7 py-7 lg:pr-8 lg:border-r border-[#1B3B2B]/15">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C85A32] font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C85A32]" />
                Tenis · Polvo de ladrillo
              </span>
              <span className="font-mono text-xs bg-[#1B3B2B] text-[#F7F5F0] px-2.5 py-0.5 rounded-sm">
                3 Canchas Iluminadas
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#181715] mt-2">
              Polvo de ladrillo cuidado todo el año
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#1B3B2B]/85 leading-relaxed">
              Canchas mantenidas diariamente con flejes limpios, red reglamentaria, cubre-cercos
              verdes y torres de iluminación para jugar sin apuro cuando baja el sol.
            </p>
          </div>

          <div className="lg:col-span-5 py-7 lg:pl-8 border-t lg:border-t-0 border-[#1B3B2B]/15 bg-[#EFECE3]/60 lg:bg-transparent px-4 sm:px-5 lg:px-0 rounded-sm lg:rounded-none">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#1B3B2B] font-semibold">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D9E021] border border-[#181715]" />
                Pádel · Alquiler por turno
              </span>
              <span className="font-mono text-xs border border-[#1B3B2B]/30 text-[#1B3B2B] px-2.5 py-0.5 rounded-sm">
                Turnos y Clases
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#181715] mt-2">
              Canchas de pádel en el mismo club
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#1B3B2B]/85 leading-relaxed">
              Disponibles para alquiler por hora, turnos fijos semanales y clases de pádel para
              todos los niveles, con acceso al buffet y tercer tiempo del club.
            </p>
          </div>
        </div>

        {/* Horizontal Schedule Strip / Timetable Rows */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#1B3B2B]/75">
              Modalidades de reserva — Grilla operativa
            </h3>
            <span className="hidden sm:inline font-mono text-xs text-[#C85A32]">
              Tenis &amp; Pádel
            </span>
          </div>

          <div className="border-t border-[#181715]">
            {COURT_MODALITIES.map((row, idx) => {
              const Icon = idx === 0 ? Sun : idx === 1 ? Repeat : Lightbulb;
              return (
                <div
                  key={row.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 py-5 border-b border-[#1B3B2B]/20 items-center hover:bg-[#EFECE3]/65 transition-colors px-2 sm:px-3"
                >
                  <div className="md:col-span-4 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-sm bg-[#181715] text-[#F7F5F0] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#D9E021]" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#C85A32] block">
                        {row.tag}
                      </span>
                      <span className="font-display text-2xl font-bold uppercase text-[#181715]">
                        {row.modality}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <span className="inline-block font-mono text-xs font-medium bg-[#EFECE3] border border-[#1B3B2B]/20 text-[#1B3B2B] px-3 py-1 rounded-sm">
                      {row.windowLabel}
                    </span>
                  </div>

                  <div className="md:col-span-5 text-sm text-[#1B3B2B]/85 leading-relaxed">
                    {row.details}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Quick Availability Bar */}
        <div className="mt-10 bg-[#1B3B2B] text-[#F7F5F0] p-6 sm:p-8 rounded-sm border border-[#181715]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D9E021]">
                Consulta rápida de turno
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase mt-1">
                ¿Cuándo querés jugar?
              </h3>
              <p className="text-xs sm:text-sm text-[#F7F5F0]/75 mt-1">
                Elegí deporte y franja horaria y consultá disponibilidad directa por WhatsApp (
                {CLUB_INFO.whatsappDisplay}).
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Elegir deporte">
                {(['Tenis (Polvo de ladrillo)', 'Pádel'] as const).map((sport) => (
                  <button
                    key={sport}
                    type="button"
                    onClick={() => setSelectedSport(sport)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-sm border transition-colors cursor-pointer ${
                      selectedSport === sport
                        ? 'bg-[#D9E021] text-[#181715] border-[#D9E021]'
                        : 'bg-transparent text-[#F7F5F0] border-[#F7F5F0]/25 hover:border-[#F7F5F0]'
                    }`}
                  >
                    {sport}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Elegir franja horaria">
                {(['Mañana', 'Tarde', 'Nocturno iluminado'] as const).map((win) => (
                  <button
                    key={win}
                    type="button"
                    onClick={() => setSelectedWindow(win)}
                    className={`px-3 py-1.5 font-mono text-xs rounded-sm border transition-colors cursor-pointer ${
                      selectedWindow === win
                        ? 'bg-[#C85A32] text-[#F7F5F0] border-[#C85A32]'
                        : 'bg-transparent text-[#F7F5F0]/80 border-[#F7F5F0]/20 hover:border-[#F7F5F0]/60'
                    }`}
                  >
                    {win}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <a
                href={availabilityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full lg:w-auto items-center justify-center gap-2 bg-[#C85A32] hover:bg-[#C83326] text-[#F7F5F0] font-semibold text-sm px-5 py-3.5 rounded-sm transition-colors"
              >
                <span>Consultar disponibilidad</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
