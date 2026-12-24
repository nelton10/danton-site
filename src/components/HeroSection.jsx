import React from 'react';
import {
  Sparkles,
  Check,
  ArrowRight,
  Calendar,
  FileText,
  Receipt,
  Wallet,
  Users,
  PlusCircle,
  MessageSquare,
  ClipboardCheck,
  TrendingUp,
} from 'lucide-react';

const quickFeatures = [
  { icon: Calendar, label: 'Agenda online e WhatsApp' },
  { icon: FileText, label: 'Prontuário com IA' },
  { icon: Receipt, label: 'Faturamento TISS' },
  { icon: Wallet, label: 'Financeiro e repasses' },
  { icon: Users, label: 'CRM e reativação de pacientes' },
  { icon: PlusCircle, label: 'E muito mais' },
];

const aiAgents = [
  {
    name: 'Lia',
    role: 'IA de agendamento',
    desc: 'Confirma e agenda pelo WhatsApp',
    bg: 'bg-[#f5f9ff]',
    border: 'border-brand-100',
    iconBg: 'bg-brand-600',
    nameColor: 'text-brand-600',
    anim: 'animate-ca-float',
    Icon: MessageSquare,
  },
  {
    name: 'Theo',
    role: 'IA de prontuário',
    desc: 'Transcreve e organiza evoluções',
    bg: 'bg-[#f1fcf6]',
    border: 'border-emerald-200/80',
    iconBg: 'bg-[#22c55e]',
    nameColor: 'text-[#16a34a]',
    anim: 'animate-ca-float-delay-1',
    Icon: ClipboardCheck,
  },
  {
    name: 'Gabi',
    role: 'IA de faturamento',
    desc: 'Audita guias TISS e repasses',
    bg: 'bg-[#f7f5ff]',
    border: 'border-purple-200/80',
    iconBg: 'bg-[#8b6cf0]',
    nameColor: 'text-[#6d4ce6]',
    anim: 'animate-ca-float-delay-2',
    Icon: TrendingUp,
  },
];

export default function HeroSection({ onOpenDemo }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden rounded-b-[30px] pt-32 pb-16 lg:pt-44 lg:pb-24"
      style={{
        background: 'linear-gradient(30deg, #f7faff 29%, #dfedfe 83%)',
      }}
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] items-center gap-10 lg:gap-6">
          {/* Left Copy */}
          <div className="max-w-2xl">
            <h1 className="inline-flex items-center gap-2 rounded-full border border-[#fde4bd] bg-[#fff7ec] px-4 py-1.5 text-[12px] sm:text-[13px] font-semibold uppercase tracking-wide text-brand-600 shadow-xs">
              <Sparkles className="size-4 text-accent-orange shrink-0" />
              Sistema de gestão para clínicas multidisciplinares com IA
            </h1>

            <p className="mt-6 text-[32px] sm:text-[44px] xl:text-[46px] font-semibold leading-[1.1] tracking-[-0.03em] text-hero-title">
              Mais pacientes agendados.{' '}
              <span className="text-brand-600">Menos oportunidades perdidas.</span>{' '}
              Mais faturamento.
            </p>

            <p className="mt-5 text-lg leading-relaxed text-[#5b6676]">
              O Danton é a plataforma que ajuda sua clínica a faturar mais, perder menos pacientes e automatizar sua operação com inteligência artificial.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                'Automatize agendamentos com a IA Lia',
                'Reduza faltas e recupere pacientes',
                'Simplifique prontuário, faturamento e gestão financeira',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-base sm:text-lg font-medium text-heading">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-green/20 text-[#129b72]">
                    <Check className="size-4 stroke-[2.5]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col items-start gap-4">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2.5 rounded-full bg-brand-600 px-8 py-4 text-base font-semibold text-white shadow-[0_10px_24px_rgba(23,105,232,0.25)] transition-all duration-300 hover:bg-brand-700 hover:-translate-y-0.5 cursor-pointer"
              >
                Quero conhecer o Danton
                <ArrowRight className="size-5" />
              </button>
              <p className="text-xs sm:text-sm text-[#6b7686] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Demonstração personalizada e sem compromisso</span>
                <span className="text-gray-300">|</span>
                <span className="font-medium text-heading">+4.000 clínicas em 27 estados</span>
              </p>
            </div>
          </div>

          {/* Right Product UI Visual + Floating AI Agents */}
          <div className="relative lg:pl-8 mt-6 lg:mt-0">
            {/* Agenda Mockup Card */}
            <div className="relative ml-auto w-full max-w-[600px] rounded-2xl border border-white/80 bg-white p-4 sm:p-5 shadow-[0_20px_40px_rgba(15,23,42,0.10)]">
              {/* Mockup Top Bar */}
              <div className="flex items-center justify-between border-b border-border-muted pb-3.5">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-rose-400" />
                  <div className="size-3 rounded-full bg-amber-400" />
                  <div className="size-3 rounded-full bg-emerald-400" />
                  <span className="ml-3 text-xs font-semibold text-heading">
                    Agenda Inteligente — Unidade Centro
                  </span>
                </div>
                <span className="rounded-full bg-surface-brand px-3 py-1 text-[11px] font-semibold text-brand-600">
                  98% ocupação hoje
                </span>
              </div>

              {/* Mockup Calendar Grid */}
              <div className="mt-4 grid grid-cols-4 gap-2.5 text-xs">
                {['Seg 22', 'Ter 23', 'Qua 24', 'Qui 25'].map((day, idx) => (
                  <div key={day} className="space-y-2">
                    <div
                      className={`rounded-lg py-1.5 text-center font-semibold ${
                        idx === 1
                          ? 'bg-brand-600 text-white'
                          : 'bg-brand-50 text-heading'
                      }`}
                    >
                      {day}
                    </div>
                    <div className="rounded-lg border border-blue-100 bg-blue-50/70 p-2">
                      <p className="font-semibold text-heading truncate">09:00 • Lucas M.</p>
                      <p className="text-[10px] text-brand-600">Fisioterapia • Confirmado</p>
                    </div>
                    <div className="rounded-lg border border-emerald-100 bg-emerald-50/70 p-2">
                      <p className="font-semibold text-heading truncate">10:30 • Ana P.</p>
                      <p className="text-[10px] text-emerald-700">Psicologia • IA Lia</p>
                    </div>
                    <div className="rounded-lg border border-purple-100 bg-purple-50/70 p-2">
                      <p className="font-semibold text-heading truncate">14:00 • Pedro S.</p>
                      <p className="text-[10px] text-purple-700">Terapia ABA • TISS</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Floating AI Agent Cards */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 lg:absolute lg:-left-4 lg:top-1/2 lg:-translate-y-1/2 lg:mt-0 lg:w-60">
              {aiAgents.map((agent) => {
                const Icon = agent.Icon;
                return (
                  <div
                    key={agent.name}
                    className={`${agent.bg} ${agent.border} ${agent.anim} flex items-center gap-3 rounded-[20px] border p-3.5 shadow-[0_12px_28px_rgba(15,23,42,0.08)] backdrop-blur-sm`}
                  >
                    <div className={`${agent.iconBg} flex size-10 shrink-0 items-center justify-center rounded-full text-white shadow-xs`}>
                      <Icon className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className={`text-sm font-bold ${agent.nameColor}`}>
                          {agent.name}
                        </span>
                        <span className="text-[11px] font-medium text-ink-500 truncate">
                          • {agent.role}
                        </span>
                      </div>
                      <p className="text-xs text-body-soft truncate">{agent.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom 6-item Quick Feature Bar */}
        <div className="mt-14 rounded-[24px] bg-white p-4 sm:p-6 shadow-[0_8px_30px_rgba(15,23,42,0.06)] border border-white">
          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4 xl:gap-0">
            {quickFeatures.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.label}
                  className={`flex items-center gap-3 px-2 xl:px-4 ${
                    idx !== 0 ? 'xl:border-l xl:border-[#e5e9f0]' : ''
                  }`}
                >
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-brand text-brand-500">
                    <Icon className="size-4.5" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-heading leading-tight">
                    {feat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
