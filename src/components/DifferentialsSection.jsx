import React from 'react';
import { Sparkles, Check, Stethoscope, Activity } from 'lucide-react';

const differentials = [
  'Secretária Inteligente no WhatsApp com agendamento 24h',
  'Prontuário transcrito por IA em segundos durante a consulta',
  'Módulo ABA completo integrado diretamente ao prontuário',
];

export default function DifferentialsSection({ onOpenDemo }) {
  return (
    <section className="relative pt-24 pb-16 bg-white">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-12 xl:gap-20 items-center">
          {/* Left Visual Composition */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative rounded-[28px] bg-gradient-to-br from-surface-brand to-brand-100 p-8 sm:p-10">
              {/* Simulated Doctor/Clinic Card */}
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-brand-500 to-heading p-8 text-white shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="flex size-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
                    <Stethoscope className="size-8 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                      Experiência Clínica
                    </p>
                    <p className="text-xl font-bold">Gestão sem fricção</p>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/10 p-4 backdrop-blur-xs">
                    <p className="text-2xl font-bold">90%</p>
                    <p className="mt-1 text-xs text-blue-100">
                      Menos tempo em tarefas administrativas
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 p-4 backdrop-blur-xs">
                    <p className="text-2xl font-bold">24/7</p>
                    <p className="mt-1 text-xs text-blue-100">
                      Atendimento automatizado com IA
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Gauge Card */}
              <div className="animate-plataforma-float mt-4 sm:mt-0 sm:absolute sm:-top-5 sm:-right-5 flex items-center gap-3 rounded-2xl border border-border-muted bg-white p-4 shadow-lg">
                <div className="flex size-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-bold text-sm">
                  90%
                </div>
                <div>
                  <p className="text-xs font-bold text-heading">Eficiência Operacional</p>
                  <p className="text-[11px] text-meta">Aprovado por gestores</p>
                </div>
              </div>

              {/* Floating Schedule Preview */}
              <div className="animate-plataforma-float-delay mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:-left-5 flex items-center gap-3 rounded-2xl border border-border-muted bg-white px-4 py-3 shadow-lg">
                <Activity className="size-5 text-brand-500" />
                <span className="text-xs font-semibold text-heading">
                  Evolução + Financeiro integrados
                </span>
              </div>
            </div>
          </div>

          {/* Right Copy */}
          <div>
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Nossos Diferenciais
            </span>

            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Por que escolher o Sistema Danton
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body">
              Desenvolvido junto a gestores e profissionais da saúde para eliminar gargalos reais da rotina clínica.
            </p>

            <ul className="mt-7 space-y-4">
              {differentials.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base font-medium text-heading">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-green/20 text-[#129b72]">
                    <Check className="size-4 stroke-[2.5]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <button type="button" onClick={onOpenDemo} className="btn-primary">
                Solicitar Demonstração
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Divider with Centered Circular Brand Mark */}
        <div className="relative mt-24 border-t-2 border-surface-brand">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex size-20 items-center justify-center rounded-full bg-white ring-8 ring-surface-brand shadow-sm">
            <div className="flex size-12 items-center justify-center rounded-full bg-brand-400 text-white">
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
