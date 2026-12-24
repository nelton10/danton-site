import React, { useState } from 'react';
import {
  Sparkles,
  Check,
  CalendarCheck,
  Clock,
  TrendingUp,
  PiggyBank,
  Bot,
  Users,
} from 'lucide-react';

const tabs = [
  {
    id: 'agenda',
    label: 'Agenda Inteligente',
    title: 'Organize horários, salas e profissionais sem conflitos',
    desc: 'Visualize toda a grade da clínica em segundos, com bloqueios inteligentes, encaixes rápidos e confirmação automática integrada ao WhatsApp.',
    highlights: [
      'Secretária Inteligente com IA para agendamentos 24h',
      'Confirmação automática com redução drástica de faltas',
    ],
    badgeTitle: 'Secretária Inteligente',
    badgeSub: '42 confirmações hoje',
    mockupHeader: 'Agenda Multidisciplinar • Hoje',
    mockupRows: [
      { time: '08:30', patient: 'Mariana Costa', tag: 'Confirmado', color: 'bg-emerald-100 text-emerald-700' },
      { time: '09:15', patient: 'Rafael Oliveira', tag: 'Em atendimento', color: 'bg-blue-100 text-brand-600' },
      { time: '10:00', patient: 'Beatriz Lima', tag: 'Aguardando', color: 'bg-amber-100 text-amber-700' },
    ],
  },
  {
    id: 'prontuario',
    label: 'Prontuário Eletrônico',
    title: 'Evoluções clínicas completas com transcrição por IA',
    desc: 'Grave a consulta ou dite suas observações e deixe a IA estruturar a evolução clínica, anamnese e plano terapêutico em segundos.',
    highlights: [
      'Transcrição automática com resumo estruturado',
      'Histórico unificado e seguro na nuvem (LGPD)',
    ],
    badgeTitle: 'IA Theo Ativa',
    badgeSub: 'Economize 2h/dia',
    mockupHeader: 'Prontuário Eletrônico • Evolução',
    mockupRows: [
      { time: 'Anamnese', patient: 'Avaliação Inicial Completa', tag: 'Assinado', color: 'bg-emerald-100 text-emerald-700' },
      { time: 'Evolução', patient: 'Sessão #12 • Progresso +18%', tag: 'IA Gerado', color: 'bg-purple-100 text-purple-700' },
      { time: 'Anexos', patient: 'Exames e Laudos Digitais', tag: '3 arquivos', color: 'bg-blue-100 text-brand-600' },
    ],
  },
  {
    id: 'financeiro',
    label: 'Financeiro',
    title: 'Controle de caixa, repasses e conciliação sem planilhas',
    desc: 'Saiba exatamente quanto entrou, o que está a receber e calcule automaticamente os repasses de cada profissional por porcentagem ou valor fixo.',
    highlights: [
      'Cálculo automático de repasses médicos e terapêuticos',
      'Emissão de NFS-e e controle de inadimplência',
    ],
    badgeTitle: 'Fluxo de Caixa',
    badgeSub: 'Conciliado em tempo real',
    mockupHeader: 'Financeiro • Visão Mensal',
    mockupRows: [
      { time: 'Receitas', patient: 'Consultas Particulares + Convênios', tag: '+24% mês', color: 'bg-emerald-100 text-emerald-700' },
      { time: 'Repasses', patient: '14 profissionais fechados', tag: 'Pronto', color: 'bg-blue-100 text-brand-600' },
      { time: 'Boletos/Pix', patient: 'Baixa automática bancária', tag: 'Ativo', color: 'bg-purple-100 text-purple-700' },
    ],
  },
  {
    id: 'relatorios',
    label: 'Relatórios',
    title: 'Indicadores estratégicos para decisões rápidas',
    desc: 'Descubra quais especialidades trazem mais retorno, acompanhe a taxa de retenção e identifique pacientes inativos para campanhas de retorno.',
    highlights: [
      'Painel de ocupação por sala e profissional',
      'Relatório de pacientes para reativação ativa',
    ],
    badgeTitle: 'BI Clínico',
    badgeSub: 'Dados atualizados',
    mockupHeader: 'Relatórios • Performance',
    mockupRows: [
      { time: 'Ocupação', patient: 'Taxa média da semana', tag: '91,4%', color: 'bg-emerald-100 text-emerald-700' },
      { time: 'Retorno', patient: 'Pacientes reativados via CRM', tag: '+38 pac.', color: 'bg-blue-100 text-brand-600' },
      { time: 'Ticket', patient: 'Média por atendimento', tag: 'R$ 245,00', color: 'bg-purple-100 text-purple-700' },
    ],
  },
  {
    id: 'faturamento',
    label: 'Faturamento',
    title: 'Faturamento ágil de pacotes, sessões e atendimentos',
    desc: 'Gerencie pacotes de sessões, créditos de pacientes e cobranças recorrentes com controle total de saldo utilizado e pendente.',
    highlights: [
      'Controle automático de pacotes e sessões realizadas',
      'Links de pagamento e cobrança recorrente integrados',
    ],
    badgeTitle: 'Faturamento Ágil',
    badgeSub: 'Zero perda de cobrança',
    mockupHeader: 'Faturamento • Pacotes',
    mockupRows: [
      { time: 'Pacote 10x', patient: 'Fisioterapia Ortopédica', tag: '7/10 sessões', color: 'bg-blue-100 text-brand-600' },
      { time: 'Mensal', patient: 'Terapia Multidisciplinar', tag: 'Pago via Pix', color: 'bg-emerald-100 text-emerald-700' },
      { time: 'NF-e', patient: 'Lote emitido automaticamente', tag: 'Concluído', color: 'bg-purple-100 text-purple-700' },
    ],
  },
  {
    id: 'convenios',
    label: 'Convênios',
    title: 'Padrão TISS completo com prevenção de glosas',
    desc: 'Gere guias SP/SADT, consultas e lotes XML no padrão ANS atualizado. Valide campos obrigatórios antes do envio para evitar glosas.',
    highlights: [
      'Geração de guias e arquivos XML TISS em poucos cliques',
      'Auditoria inteligente para reduzir glosas e retrabalho',
    ],
    badgeTitle: 'Auditoria Gabi',
    badgeSub: '99% guias válidas',
    mockupHeader: 'Convênios • Lotes TISS',
    mockupRows: [
      { time: 'Lote #408', patient: 'Unimed • 48 guias SP/SADT', tag: 'Validado', color: 'bg-emerald-100 text-emerald-700' },
      { time: 'Lote #409', patient: 'Bradesco Saúde • 22 guias', tag: 'Enviado', color: 'bg-blue-100 text-brand-600' },
      { time: 'Glosas', patient: 'Conferência de retorno XML', tag: '0 pendências', color: 'bg-purple-100 text-purple-700' },
    ],
  },
];

const kpis = [
  {
    icon: CalendarCheck,
    title: 'Redução de faltas',
    desc: 'Até 38% menos ausências com confirmações e lembretes automáticos.',
  },
  {
    icon: Clock,
    title: 'Automatização',
    desc: 'Economize +15h por semana na recepção e no fechamento financeiro.',
  },
  {
    icon: TrendingUp,
    title: 'Mais faturamento',
    desc: 'Recupere pacientes inativos e preencha horários ociosos da agenda.',
  },
  {
    icon: PiggyBank,
    title: 'Economia operacional',
    desc: 'Substitua múltiplas ferramentas por um único sistema integrado.',
  },
];

export default function PlatformTabsSection({ onOpenDemo }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = tabs[activeIdx];

  return (
    <section
      id="plataforma"
      className="relative py-24 rounded-b-3xl bg-gradient-to-b from-white to-surface-brand"
    >
      <div className="container-site">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="pill-badge">
            <Sparkles className="size-4 text-accent-orange" />
            Nossas Funcionalidades
          </span>
          <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
            Conheça o sistema por dentro
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-body">
            Navegue pelos módulos e veja como o Danton conecta recepção, atendimento clínico e gestão financeira em um fluxo contínuo.
          </p>
        </div>

        {/* Interactive Tabs */}
        <div className="mt-12">
          <div
            role="tablist"
            aria-label="Módulos da plataforma"
            className="flex items-center justify-start lg:justify-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar border-b-2 border-card-glow pb-0"
          >
            {tabs.map((tab, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIdx(idx)}
                  className={`relative shrink-0 px-4 py-3.5 text-sm sm:text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-brand-500 font-semibold'
                      : 'text-ink-500 hover:text-heading'
                  }`}
                >
                  {tab.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[2px] h-1 rounded-full bg-brand-400 transition-all duration-300" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Panel */}
          <div
            key={current.id}
            role="tabpanel"
            className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          >
            {/* Left Copy */}
            <div>
              <h3 className="text-2xl sm:text-3xl font-medium leading-snug text-heading">
                {current.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-body">
                {current.desc}
              </p>

              <div className="my-6 h-1 w-12 rounded-full bg-brand-400" />

              <ul className="space-y-3.5">
                {current.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-base font-medium text-heading">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-green/20 text-[#129b72]">
                      <Check className="size-4 stroke-[2.5]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <button type="button" onClick={onOpenDemo} className="btn-primary">
                  Solicitar Demonstração
                </button>
              </div>
            </div>

            {/* Right Mockup */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="relative rounded-3xl bg-gradient-to-br from-brand-400/20 to-card-glow/60 p-6 sm:p-8">
                <div className="rounded-2xl border border-white bg-white p-5 shadow-xl">
                  <div className="flex items-center justify-between border-b border-border-muted pb-3">
                    <span className="text-sm font-bold text-heading">
                      {current.mockupHeader}
                    </span>
                    <span className="size-2.5 rounded-full bg-accent-green" />
                  </div>
                  <div className="mt-4 space-y-3">
                    {current.mockupRows.map((row) => (
                      <div
                        key={row.patient}
                        className="flex items-center justify-between gap-3 rounded-xl border border-border-muted bg-brand-25 p-3"
                      >
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold text-meta">{row.time}</p>
                          <p className="text-sm font-semibold text-heading truncate">
                            {row.patient}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${row.color}`}
                        >
                          {row.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating Card 1 */}
                <div className="animate-plataforma-float -mt-4 ml-2 sm:absolute sm:-left-4 sm:-top-5 sm:mt-0 inline-flex items-center gap-3 rounded-2xl border border-border-muted bg-white px-4 py-3 shadow-lg">
                  <div className="flex size-9 items-center justify-center rounded-full bg-brand-400 text-white">
                    <Bot className="size-4.5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-heading">{current.badgeTitle}</p>
                    <p className="text-[11px] text-meta">{current.badgeSub}</p>
                  </div>
                </div>

                {/* Floating Card 2 */}
                <div className="animate-plataforma-float-delay mt-3 sm:absolute sm:-right-4 sm:-bottom-5 sm:mt-0 inline-flex items-center gap-2.5 rounded-2xl border border-border-muted bg-white px-4 py-3 shadow-lg">
                  <div className="flex size-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Users className="size-4" />
                  </div>
                  <span className="text-xs font-bold text-heading">
                    +30.000 Profissionais já usam
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 KPI Strip */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-card-glow/60 pt-12">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.title} className="flex flex-col items-start">
                <div className="flex size-12 items-center justify-center rounded-xl bg-white text-brand-500 shadow-sm">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-heading">
                  {kpi.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  {kpi.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
