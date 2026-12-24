import React from 'react';
import {
  Sparkles,
  BarChart2,
  BellRing,
  Bot,
  Puzzle,
  FileCheck2,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';

const solutions = [
  {
    icon: BarChart2,
    title: 'Indicadores e Gestão',
    desc: 'Acompanhe ocupação da agenda, ticket médio, taxa de faltas e faturamento por profissional em dashboards claros.',
  },
  {
    icon: BellRing,
    title: 'Lembretes Automatizados',
    desc: 'Confirmações e lembretes via WhatsApp com um clique, reduzindo drasticamente o absenteísmo na clínica.',
  },
  {
    icon: Bot,
    title: 'Inteligência Artificial',
    desc: 'Agentes de IA para atendimento, transcrição de prontuário e auditoria financeira trabalhando 24/7.',
  },
  {
    icon: Puzzle,
    title: 'Módulo ABA',
    desc: 'Protocolos completos, gráficos de evolução e acompanhamento terapêutico integrados ao prontuário.',
  },
  {
    icon: FileCheck2,
    title: 'Faturamento TISS',
    desc: 'Geração de guias, lotes XML e conferência automática de glosas para receber dos convênios sem dor de cabeça.',
  },
  {
    icon: HeartHandshake,
    title: 'Experiência do Paciente',
    desc: 'Agendamento online, anamnese digital antes da consulta e comunicação humanizada em toda a jornada.',
  },
];

export default function SolutionsSection({ onOpenDemo }) {
  return (
    <section
      id="funcionalidades"
      className="py-24 bg-gradient-to-b from-white to-surface-brand"
    >
      <div className="container-site">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Solução
            </span>
            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Software de gestão para clínicas
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body">
              Tudo o que sua equipe precisa em uma única plataforma, pensada para escalar atendimentos sem perder a qualidade.
            </p>
          </div>

          {/* 120x120 Spinning Badge */}
          <button
            type="button"
            onClick={onOpenDemo}
            aria-label="Solicitar Demonstração"
            className="relative flex size-[120px] shrink-0 items-center justify-center group cursor-pointer self-start md:self-auto"
          >
            <svg
              viewBox="0 0 120 120"
              className="size-full animate-spin-slow text-heading"
            >
              <defs>
                <path
                  id="circleTextPath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text className="fill-current text-[10px] font-semibold uppercase tracking-[0.13em]">
                <textPath href="#circleTextPath" startOffset="0%">
                  SISTEMA DANTON • GESTÃO CLÍNICA •
                </textPath>
              </text>
            </svg>
            <span className="absolute flex size-13 items-center justify-center rounded-full bg-brand-400 text-white shadow-md transition-transform group-hover:scale-110">
              <ArrowRight className="size-5 -rotate-45" />
            </span>
          </button>
        </div>

        {/* 3x2 Cards Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group flex flex-col justify-between rounded-xl border border-gray-300/30 bg-white p-8 sm:p-9 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-card-glow"
              >
                <div>
                  <div className="flex size-15 items-center justify-center rounded-full bg-surface-brand text-brand-500">
                    <Icon className="size-7" />
                  </div>
                  <h3 className="mt-6 text-xl font-medium text-heading">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-body">
                    {item.desc}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors group-hover:text-brand-600 cursor-pointer"
                >
                  Explorar solução
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
