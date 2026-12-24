import React from 'react';
import {
  AlertCircle,
  CalendarX2,
  FileSpreadsheet,
  CircleDollarSign,
  BarChart3,
  QrCode,
  RefreshCw,
  Zap,
} from 'lucide-react';

const challenges = [
  {
    icon: CalendarX2,
    title: 'Agenda ociosa e faltas',
    desc: 'Pacientes esquecem consultas e horários vagos ficam sem preenchimento por falta de confirmação automática.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Processos manuais',
    desc: 'Planilhas paralelas, prontuários em papel e retrabalho no faturamento TISS consomem horas da equipe.',
  },
  {
    icon: CircleDollarSign,
    title: 'Financeiro sem visão clara',
    desc: 'Dificuldade para calcular repasses de profissionais, controlar inadimplência e conciliar convênios.',
  },
  {
    icon: BarChart3,
    title: 'Falta de indicadores para decidir',
    desc: 'Sem dados em tempo real de ocupação, receita por especialidade e retorno de pacientes, o crescimento trava.',
  },
];

export default function ChallengesSection({ onOpenDemo }) {
  return (
    <section className="py-24 bg-white">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
          {/* Left Column */}
          <div>
            <span className="pill-badge">
              <AlertCircle className="size-4 text-accent-orange" />
              Desafios
            </span>

            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Os principais desafios das clínicas no Brasil
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body">
              Gerir uma clínica multidisciplinar exige equilíbrio entre atendimento humanizado, agenda cheia e controle financeiro rigoroso.
            </p>

            {/* Layered Visual Collage */}
            <div className="relative mt-10 mx-auto max-w-md lg:mx-0">
              <div className="relative rounded-3xl bg-gradient-to-br from-brand-400 to-brand-600 p-7 text-white shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-blue-100 font-semibold">
                      Diagnóstico em tempo real
                    </p>
                    <p className="mt-1 text-2xl font-bold">Painel Clínico</p>
                  </div>
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-xs">
                    <Zap className="size-6 text-white" />
                  </div>
                </div>

                {/* Inner Form Preview */}
                <div className="mt-6 rounded-2xl bg-white p-4 text-heading shadow-md">
                  <div className="flex items-center justify-between border-b border-border-muted pb-2.5">
                    <span className="text-xs font-bold">Ficha de Evolução • Paciente</span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Sincronizado
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-2.5 w-3/4 rounded-full bg-brand-50" />
                    <div className="h-2.5 w-full rounded-full bg-brand-50" />
                    <div className="h-2.5 w-2/3 rounded-full bg-brand-50" />
                  </div>
                </div>

                {/* Floating Agilidade Card */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-heading shadow-lg">
                    <span className="flex size-7 items-center justify-center rounded-full bg-accent-orange/15 text-accent-orange">
                      <RefreshCw className="size-4" />
                    </span>
                    <span className="text-xs font-bold">Agilidade no fluxo</span>
                  </div>

                  <div className="flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-heading shadow-lg">
                    <QrCode className="size-6 text-brand-500" />
                    <span className="text-[11px] font-semibold leading-tight">
                      Check-in<br />Digital
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div>
            <div className="space-y-7">
              {challenges.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`flex items-start gap-5 ${
                      index !== 0 ? 'border-t border-border pt-7' : ''
                    }`}
                  >
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-500/10 text-brand-500">
                      <Icon className="size-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-medium text-heading">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-body">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <button type="button" onClick={onOpenDemo} className="btn-primary">
                Solicitar Demonstração
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
