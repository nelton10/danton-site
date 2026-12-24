import React, { useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      '“O Danton transformou nossa recepção. Antes perdíamos horas confirmando agenda manualmente; hoje a IA cuida de tudo e nossa taxa de faltas caiu pela metade.”',
    name: 'Francine Negretto Gerstle',
    clinic: 'Clínica Integrar Saúde',
    initials: 'FN',
  },
  {
    quote:
      '“O Módulo ABA integrado ao prontuário trouxe uma agilidade absurda para nossos terapeutas. Os gráficos de evolução ficam prontos na hora.”',
    name: 'Leonardo Fernandes',
    clinic: 'Espaço Evoluir Terapias',
    initials: 'LF',
  },
  {
    quote:
      '“Fechar o repasse dos profissionais levava dois dias inteiros. Agora fazemos em cinco minutos com total transparência e zero erros.”',
    name: 'Aline Miconi',
    clinic: 'Centro Multidisciplinar Vida',
    initials: 'AM',
  },
  {
    quote:
      '“O faturamento TISS e a conferência automática nos ajudaram a zerar glosas por erro de preenchimento. O suporte é sempre muito ágil.”',
    name: 'Juliene Matos Fernandes',
    clinic: 'Clínica Movimente Fisio',
    initials: 'JM',
  },
  {
    quote:
      '“Com a transcrição por IA no prontuário, consigo dar muito mais atenção ao paciente durante a consulta sem perder nenhum detalhe clínico.”',
    name: 'Alan Pioli',
    clinic: 'Instituto Pioli Saúde',
    initials: 'AP',
  },
  {
    quote:
      '“A migração foi super tranquila e nossa equipe aprendeu a usar o sistema em poucos dias. Recomendo para qualquer clínica em crescimento.”',
    name: 'Alê Juvencio',
    clinic: 'Núcleo Cuidar',
    initials: 'AJ',
  },
];

export default function TestimonialsSection() {
  const trackRef = useRef(null);

  const scrollBy = (offset) => {
    trackRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section className="py-24 bg-white overflow-x-clip">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 items-start">
          {/* Left Fixed Header */}
          <div className="max-w-md">
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Depoimentos
            </span>
            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Resultados percebidos por quem vive a gestão de uma clínica
            </h2>

            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollBy(-420)}
                aria-label="Depoimento anterior"
                className="flex size-11 items-center justify-center rounded-full border border-border text-heading transition-colors hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(420)}
                aria-label="Próximo depoimento"
                className="flex size-11 items-center justify-center rounded-full border border-border text-heading transition-colors hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          {/* Right Scroll-Snap Track */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
          >
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="flex min-h-[300px] w-[320px] sm:w-[420px] shrink-0 snap-start flex-col justify-between rounded-xl border border-border bg-white px-8 pt-10 pb-7 shadow-xs"
              >
                <div>
                  <Quote className="size-8 text-brand-400/70" />
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-heading">
                    {t.quote}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-border pt-5">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-slate-200 text-base font-bold text-slate-700 grayscale">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-heading">{t.name}</p>
                    <p className="text-xs text-meta">{t.clinic}</p>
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
