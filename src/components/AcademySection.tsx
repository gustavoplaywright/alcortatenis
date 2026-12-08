import { ArrowUpRight, Trophy } from 'lucide-react';
import { ACADEMY_BLOCKS, buildWhatsAppUrl } from '../data/clubData';

export function AcademySection() {
  return (
    <section id="clases" className="py-16 lg:py-24 border-b border-[#1B3B2B]/15 bg-[#EFECE3]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C85A32] font-semibold">
              02 · Formación y Competencia
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#181715] mt-2 leading-[0.96]">
              Escuelita, clases y competencia IML
            </h2>
            <p className="mt-4 text-base text-[#1B3B2B]/85 leading-relaxed">
              Más allá del alquiler de canchas, en Alcorta Tenis Club se aprende y se compite todo
              el año. Desde los primeros golpes en la escuelita infantil hasta los equipos que
              defienden el club en <strong>IML Tenis</strong>.
            </p>

            {/* Editorial badge for IML Tenis */}
            <div className="mt-8 p-5 bg-[#F7F5F0] border border-[#1B3B2B]/20 rounded-sm">
              <div className="flex items-center gap-2.5 text-[#C83326]">
                <Trophy className="w-5 h-5 shrink-0" />
                <span className="font-mono text-xs uppercase tracking-wider font-semibold">
                  Competencia oficial
                </span>
              </div>
              <p className="font-serif italic text-lg text-[#181715] mt-2 leading-snug">
                “Representamos a Castelar en interclubes de IML Tenis y torneos internos de fin de
                semana.”
              </p>
            </div>
          </div>

          {/* Right Numbered Editorial List */}
          <div className="lg:col-span-8 border-t border-[#181715]">
            {ACADEMY_BLOCKS.map((block) => (
              <article
                key={block.number}
                className="py-8 sm:py-10 border-b border-[#1B3B2B]/20 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start"
              >
                <div className="sm:col-span-2 flex sm:flex-col items-baseline sm:items-start justify-between">
                  <span className="font-display text-5xl sm:text-6xl font-extrabold text-[#C85A32] leading-none">
                    {block.number}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#1B3B2B]/60 sm:mt-2">
                    Alcorta
                  </span>
                </div>

                <div className="sm:col-span-10">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#C83326] font-semibold">
                    {block.category}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#181715] mt-1">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-base text-[#1B3B2B]/85 leading-relaxed">
                    {block.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-l-2 border-[#C85A32]/50 pl-4">
                    {block.highlights.map((item) => (
                      <li key={item} className="text-sm text-[#181715]/90 leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6">
                    <a
                      href={buildWhatsAppUrl(block.whatsappDraft)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B3B2B] hover:text-[#C83326] underline underline-offset-4 decoration-[#C85A32] transition-colors"
                    >
                      <span>{block.ctaText}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
