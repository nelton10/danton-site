import React, { useRef } from 'react';
import { Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const articles = [
  {
    tag: 'Gestão Clínica',
    readTime: '5 min de leitura',
    date: '18 Dez 2026',
    title: 'Como reduzir faltas em clínicas multidisciplinares usando automação no WhatsApp',
    excerpt: 'Descubra como lembretes inteligentes e confirmações automáticas aumentam a ocupação da agenda.',
  },
  {
    tag: 'Inteligência Artificial',
    readTime: '6 min de leitura',
    date: '12 Dez 2026',
    title: 'Prontuário com IA: como economizar até 2 horas por dia nos atendimentos',
    excerpt: 'Veja como a transcrição automática melhora a qualidade do registro clínico sem tirar o foco do paciente.',
  },
  {
    tag: 'Faturamento',
    readTime: '7 min de leitura',
    date: '05 Dez 2026',
    title: 'Guia prático do padrão TISS para evitar glosas em convênios médicos',
    excerpt: 'Checklist essencial para validar guias SP/SADT e lotes XML antes do envio às operadoras.',
  },
  {
    tag: 'Módulo ABA',
    readTime: '4 min de leitura',
    date: '28 Nov 2026',
    title: 'Boas práticas no registro de evolução terapêutica em clínicas de autismo',
    excerpt: 'Como estruturar protocolos e gráficos de progresso para equipes multidisciplinares.',
  },
  {
    tag: 'Financeiro',
    readTime: '5 min de leitura',
    date: '20 Nov 2026',
    title: 'Repasse médico e terapêutico sem planilhas: como automatizar o fechamento',
    excerpt: 'Elimine erros de cálculo e dê mais transparência para os profissionais da sua clínica.',
  },
];

export default function FinalCtaAndBlogSection({ onOpenDemo }) {
  const trackRef = useRef(null);

  const scrollBy = (offset) => {
    trackRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* 10. Final CTA Banner */}
      <section className="px-6 pt-10">
        <div className="container-site relative overflow-hidden rounded-2xl bg-surface-brand py-20 px-6 sm:px-12 text-center">
          {/* Decorative Concentric Rings Left */}
          <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 size-72 rounded-full border-[24px] border-brand-400/10" />
          <div className="pointer-events-none absolute -left-12 top-1/2 -translate-y-1/2 size-44 rounded-full border-[16px] border-brand-400/10" />
          {/* Decorative Concentric Rings Right */}
          <div className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 size-72 rounded-full border-[24px] border-brand-400/10" />
          <div className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 size-44 rounded-full border-[16px] border-brand-400/10" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Transforme a gestão da sua clínica
            </span>
            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] text-heading">
              Conheça o Sistema Danton na prática
            </h2>
            <p className="mt-4 text-base sm:text-lg text-body">
              Agende uma demonstração personalizada e descubra como automatizar sua clínica com inteligência artificial.
            </p>
            <div className="mt-8">
              <button type="button" onClick={onOpenDemo} className="btn-primary">
                Solicitar Demonstração
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Blog / Content Carousel */}
      <section className="py-24 overflow-x-clip">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="pill-badge">
                <Sparkles className="size-4 text-accent-orange" />
                Conteúdos
              </span>
              <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] text-heading">
                Conteúdo para impulsionar a gestão da sua clínica
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollBy(-380)}
                aria-label="Artigo anterior"
                className="flex size-11 items-center justify-center rounded-full border border-border text-heading transition-colors hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(380)}
                aria-label="Próximo artigo"
                className="flex size-11 items-center justify-center rounded-full border border-border text-heading transition-colors hover:bg-brand-500 hover:text-white hover:border-brand-500 cursor-pointer"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          <div
            ref={trackRef}
            className="mt-12 flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
          >
            {articles.map((post) => (
              <article
                key={post.title}
                className="group w-[300px] sm:w-[360px] lg:w-[calc((100%-4rem)/3)] shrink-0 snap-start"
              >
                <div className="h-52 overflow-hidden rounded-xl bg-surface-brand relative">
                  <div className="size-full bg-gradient-to-br from-surface-brand to-brand-100 transition-transform duration-500 group-hover:scale-105 flex items-center justify-center">
                    <span className="text-4xl font-bold text-brand-400/25">Danton</span>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-surface-brand px-3 py-1 font-semibold uppercase text-tag">
                    {post.tag}
                  </span>
                  <span className="text-meta">
                    {post.readTime} • {post.date}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold leading-snug text-heading transition-colors group-hover:text-brand-500 line-clamp-3">
                  {post.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-body line-clamp-2">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
