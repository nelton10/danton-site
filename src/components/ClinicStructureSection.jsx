import React from 'react';
import {
  Calendar,
  FileText,
  Wallet,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';

const mustHaveCards = [
  {
    icon: Calendar,
    title: 'Agenda da equipe',
    desc: 'Grade compartilhada por profissional e sala, com confirmação automática e lista de espera.',
  },
  {
    icon: FileText,
    title: 'Prontuário eletrônico',
    desc: 'Modelos personalizados por especialidade, assinatura digital e evolução assistida por IA.',
  },
  {
    icon: Wallet,
    title: 'Financeiro',
    desc: 'Contas a pagar e receber, fluxo de caixa diário e cálculo automático de repasses.',
  },
  {
    icon: FileCheck2,
    title: 'Convênio e TISS',
    desc: 'Geração de guias e lotes XML no padrão ANS com conferência para evitar glosas.',
  },
];

const specialtyLinks = [
  'Fisioterapia',
  'Psicologia',
  'Fonoaudiologia',
  'Terapia ABA',
  'Clínica de terapias',
  'Clínica de autismo',
  'Pilates',
  'Acupuntura',
  'Osteopatia',
  'Estética',
];

const buyingSteps = [
  {
    num: '1.',
    title: 'Agenda da equipe',
    desc: 'Verifique se o sistema permite visualizar múltiplos profissionais e enviar lembretes automáticos.',
  },
  {
    num: '2.',
    title: 'Prontuário flexível',
    desc: 'Cada especialidade tem sua rotina: o prontuário precisa se adaptar ao profissional, não o contrário.',
  },
  {
    num: '3.',
    title: 'Repasses sem erro',
    desc: 'Escolha uma ferramenta que calcule comissões e repasses automaticamente ao fechar o caixa.',
  },
  {
    num: '4.',
    title: 'Faturamento TISS',
    desc: 'Se atende convênios, exija geração de guias e lotes XML validados para reduzir glosas.',
  },
  {
    num: '5.',
    title: 'Implantação e suporte',
    desc: 'Conte com migração de dados assistida, treinamento da equipe e suporte humano rápido.',
  },
];

export default function ClinicStructureSection() {
  return (
    <div>
      {/* 6a: O que um sistema para clínicas precisa ter */}
      <section className="py-22 bg-white">
        <div className="container-site">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-25 border border-[#e8edf4] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-heading">
            <span className="size-2 rounded-full bg-[#ee7c1b]" />
            Sistema para Clínicas
          </span>
          <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] text-heading">
            O que um sistema para clínicas precisa ter
          </h2>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-body">
            Para substituir planilhas e controles paralelos com segurança, a plataforma deve integrar operação, atendimento e finanças.
          </p>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mustHaveCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-[#e8edf4] bg-white p-7 shadow-xs transition-shadow hover:shadow-md"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-surface-brand text-brand-500">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-heading">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6b: Band #f7faff 5x2 specialty grid */}
      <section className="py-22 bg-brand-25">
        <div className="container-site">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-[#e8edf4] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-heading">
            <span className="size-2 rounded-full bg-[#ee7c1b]" />
            Especialidades
          </span>
          <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] text-heading">
            Conheça o sistema para clínicas em cada especialidade
          </h2>
          <p className="mt-4 max-w-3xl text-base sm:text-lg leading-relaxed text-body">
            Recursos dedicados para clínicas multidisciplinares, consultórios e centros de reabilitação.
          </p>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {specialtyLinks.map((name) => (
              <a
                key={name}
                href="#plataforma"
                className="group flex items-center justify-between rounded-2xl border border-[#e8edf4] bg-white px-5 py-4 text-sm sm:text-base font-medium text-heading transition-all hover:border-brand-400 hover:text-brand-500 hover:shadow-sm"
              >
                <span>{name}</span>
                <ArrowUpRight className="size-4 text-meta transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-500" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6c: Como escolher + pricing note */}
      <section className="py-22 bg-white">
        <div className="container-site">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-25 border border-[#e8edf4] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-heading">
            <span className="size-2 rounded-full bg-[#ee7c1b]" />
            Escolha
          </span>
          <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] text-heading">
            Como escolher um sistema para clínicas
          </h2>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {buyingSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-[#e8edf4] bg-white p-6"
              >
                <span className="text-2xl font-bold text-brand-400">{step.num}</span>
                <h3 className="mt-3 text-base font-semibold text-heading">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-[#e8edf4] bg-brand-25 p-6 sm:p-8">
            <p className="text-sm sm:text-base leading-relaxed text-body">
              <strong className="text-heading">Quanto custa:</strong> os planos do Sistema Danton começam a partir de{' '}
              <strong className="text-heading">R$ 219 por mês</strong> para até 4 profissionais, com implantação assistida, suporte humanizado e recursos de IA disponíveis conforme a necessidade da sua clínica.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
