import { ArrowDownRight, MapPin, MessageCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { buildWhatsAppUrl, CLUB_INFO, HERO_VIDEO, publicAsset } from '../data/clubData';

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialReducedMotion);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMotionPreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      const video = videoRef.current;
      if (!video) return;
      if (reduced) {
        video.pause();
      } else if (!videoFailed) {
        void video.play().catch(() => {
          // Autoplay puede quedar bloqueado por ahorro de batería/datos; el poster permanece visible.
        });
      }
    };

    syncMotionPreference();
    mediaQuery.addEventListener('change', syncMotionPreference);
    return () => mediaQuery.removeEventListener('change', syncMotionPreference);
  }, [videoFailed]);

  const whatsappHero = buildWhatsAppUrl(
    'Hola Alcorta Tenis Club, quiero consultar turnos disponibles para jugar.'
  );

  const showStaticPoster = prefersReducedMotion || videoFailed;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-[#181715] bg-[#181715] text-[#F7F5F0] pt-10 pb-14 lg:pt-14 lg:pb-20"
    >
      {/* Fondo de video en loop continuo (o poster estático con prefers-reduced-motion / respaldo) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none" aria-hidden="true">
        {showStaticPoster ? (
          <img
            src={HERO_VIDEO.poster}
            alt=""
            className="w-full h-full object-cover object-center pointer-events-none"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={HERO_VIDEO.poster}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center pointer-events-none"
          >
            <source src={HERO_VIDEO.src} type="video/mp4" />
          </video>
        )}

        {/* Capa semitransparente de contraste cálido/oscuro de la paleta del club */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#181715]/88 via-[#181715]/76 to-[#1B3B2B]/65" />
        <div className="absolute inset-0 bg-[#C85A32]/15" />
      </div>

      {/* Contenido principal sobre el overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top club coordinate strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-[#F7F5F0]/20">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#F7F5F0]/90">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D9E021] border border-[#181715]" />
            <span>Club de Tenis y Pádel · Castelar, Morón</span>
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#F7F5F0]/85">
            <MapPin className="w-3.5 h-3.5 text-[#E07B39]" />
            <span>
              {CLUB_INFO.addressMain} / {CLUB_INFO.addressAlt}
            </span>
          </div>
        </div>

        {/* Asymmetric 60% / 40% Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 60% (7 of 12 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-serif italic text-lg sm:text-xl text-[#E07B39] mb-3">
                Polvo de ladrillo de verdad en el corazón de Castelar
              </p>

              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.55rem] font-extrabold uppercase tracking-tight leading-[0.96] text-[#F7F5F0]">
                Tu cancha de <span className="text-[#E07B39]">polvo de ladrillo</span> y pádel, de
                día y bajo reflectores.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#F7F5F0]/90 max-w-2xl leading-relaxed">
                En <strong>Alcorta Tenis Club</strong> entrenás, jugás por turno y vivís el club de
                barrio todo el año: <strong>3 canchas de tenis de polvo de ladrillo iluminadas</strong>,{' '}
                <strong>canchas de pádel</strong>, <strong>escuelita infantil y juvenil</strong>,{' '}
                <strong>competencia en IML Tenis</strong>, <strong>buffet</strong> y{' '}
                <strong>taller profesional de encordado</strong>.
              </p>
            </div>

            {/* Dual CTA */}
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={whatsappHero}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-[#C85A32] hover:bg-[#C83326] text-[#F7F5F0] font-semibold px-6 py-3.5 rounded-sm transition-colors text-sm sm:text-base border border-[#F7F5F0]/15"
              >
                <MessageCircle className="w-4 h-4 text-[#D9E021]" />
                <span>Reservar turno por WhatsApp</span>
              </a>

              <a
                href="#clases"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-[#181715]/60 hover:bg-[#1B3B2B] text-[#F7F5F0] border border-[#F7F5F0]/45 font-semibold px-6 py-3.5 rounded-sm transition-colors text-sm sm:text-base"
              >
                <span>Ver actividades</span>
                <ArrowDownRight className="w-4 h-4 text-[#D9E021]" />
              </a>
            </div>

            {/* Quick factual club strip */}
            <dl className="mt-10 pt-6 border-t border-[#F7F5F0]/20 grid grid-cols-2 sm:grid-cols-4 gap-5">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#F7F5F0]/65">
                  Tenis
                </dt>
                <dd className="font-display text-2xl font-bold text-[#F7F5F0] mt-0.5">
                  3 Canchas
                </dd>
                <dd className="text-xs text-[#F7F5F0]/80">Polvo iluminado</dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#F7F5F0]/65">
                  Pádel
                </dt>
                <dd className="font-display text-2xl font-bold text-[#F7F5F0] mt-0.5">
                  Turnos
                </dd>
                <dd className="text-xs text-[#F7F5F0]/80">Diurno y nocturno</dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#F7F5F0]/65">
                  Competencia
                </dt>
                <dd className="font-display text-2xl font-bold text-[#D9E021] mt-0.5">
                  IML Tenis
                </dd>
                <dd className="text-xs text-[#F7F5F0]/80">Interclubes y torneos</dd>
              </div>

              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#F7F5F0]/65">
                  Taller propio
                </dt>
                <dd className="font-display text-2xl font-bold text-[#F7F5F0] mt-0.5">
                  Encordado
                </dd>
                <dd className="text-xs text-[#F7F5F0]/80">Máquina Siboasi</dd>
              </div>
            </dl>
          </div>

          {/* Right 40% (5 of 12 cols): Real club clay court photograph + Club Scoreboard */}
          <div className="lg:col-span-5">
            <div className="border border-[#F7F5F0]/25 bg-[#F7F5F0] text-[#181715] rounded-sm overflow-hidden">
              <div className="relative aspect-[4/3.6] overflow-hidden bg-[#C85A32]/20">
                <img
                  src={publicAsset('images/cancha-polvo-1.jpg')}
                  alt="Jugadores en cancha de tenis de polvo de ladrillo en Alcorta Tenis Club, Castelar"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute top-3 left-3 bg-[#F7F5F0] border border-[#181715] px-2.5 py-1">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#181715]">
                    Cancha real · Castelar
                  </span>
                </div>
              </div>

              {/* Tablero técnico de club */}
              <div className="bg-[#181715] text-[#F7F5F0] p-4 sm:p-5 border-t border-[#181715]">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#F7F5F0]/15">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E07B39]">
                    Tablero del Club
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#D9E021]">
                    <span className="w-2 h-2 rounded-full bg-[#D9E021]" />
                    Abierto por turno
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="border-l-2 border-[#C85A32] pl-2.5">
                    <span className="block font-mono text-[10px] uppercase text-[#F7F5F0]/60">
                      Superficie
                    </span>
                    <span className="font-semibold text-[#F7F5F0]">Polvo de ladrillo</span>
                  </div>
                  <div className="border-l-2 border-[#D9E021] pl-2.5">
                    <span className="block font-mono text-[10px] uppercase text-[#F7F5F0]/60">
                      Iluminación
                    </span>
                    <span className="font-semibold text-[#F7F5F0]">Nocturna en 3 canchas</span>
                  </div>
                  <div className="border-l-2 border-[#C83326] pl-2.5">
                    <span className="block font-mono text-[10px] uppercase text-[#F7F5F0]/60">
                      Ubicación
                    </span>
                    <span className="font-semibold text-[#F7F5F0]">Pichincha 1082</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
