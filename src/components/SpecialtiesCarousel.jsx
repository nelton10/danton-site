import React, { useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const specialties = [
  {
    label: 'Sistema para clínicas',
    subtitle: 'Gestão completa multiunidades',
    gradient: 'from-sky-600 via-blue-700 to-heading',
  },
  {
    label: 'Clínicas de Fisioterapia',
    subtitle: 'Pacotes de sessões e evoluções',
    gradient: 'from-teal-600 via-emerald-700 to-slate-900',
  },
  {
    label: 'Clínicas de Psicologia',
    subtitle: 'Prontuário sigiloso e teleatendimento',
    gradient: 'from-indigo-600 via-blue-800 to-slate-900',
  },
  {
    label: 'Clínicas de Estética',
    subtitle: 'Fotos antes/depois e comissões',
    gradient: 'from-rose-500 via-pink-700 to-slate-900',
  },
  {
    label: 'Módulo ABA',
    subtitle: 'Gráficos e protocolos terapêuticos',
    gradient: 'from-violet-600 via-purple-800 to-slate-900',
  },
  {
    label: 'IA para Clínicas',
    subtitle: 'Atendimento e transcrição inteligente',
    gradient: 'from-blue-500 via-indigo-700 to-heading',
  },
  {
    label: 'Fonoaudiologia',
    subtitle: 'Avaliações e acompanhamento contínuo',
    gradient: 'from-cyan-600 via-sky-800 to-slate-900',
  },
];

export default function SpecialtiesCarousel() {
  const trackRef = useRef(null);

  const scrollBy = (offset) => {
    trackRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section id="especialidades" className="py-24 bg-white overflow-hidden">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Segmentos Atendidos
            </span>
            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Uma solução para diferentes especialidades da saúde
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="max-w-xs text-sm sm:text-base text-body">
              Fluxos personalizáveis para cada área da sua clínica multidisciplinar.
            </p>
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-360)}
                aria-label="Anterior"
                className="flex size-11 items-center justify-center rounded-full border border-border text-heading transition-colors hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(360)}
                aria-label="Próximo"
                className="flex size-11 items-center justify-center rounded-full border border-border text-heading transition-colors hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Carousel Track */}
      <div
        ref={trackRef}
        className="mt-12 flex gap-6 overflow-x-auto no-scrollbar px-6 sm:px-12 lg:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] snap-x snap-mandatory cursor-grab active:cursor-grabbing"
      >
        {specialties.map((item) => (
          <div
            key={item.label}
            className="group relative h-[400px] w-[300px] sm:w-[340px] shrink-0 snap-start overflow-hidden rounded-2xl shadow-md"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-500 group-hover:scale-105`}
            />
            {/* Decorative pattern */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#ffffff_0%,_transparent_55%)]" />
            {/* Bottom light-blue glow scrim */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-card-glow/95" />

            <div className="relative flex h-full flex-col justify-end p-6">
              <p className="mb-3 text-sm font-medium text-heading/90">
                {item.subtitle}
              </p>
              <span className="inline-block self-start rounded-full bg-white px-4 py-2 text-sm font-semibold text-heading shadow-sm">
                {item.label}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
