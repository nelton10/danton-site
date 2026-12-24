import React, { useState } from 'react';
import { Sparkles, Mail, Calendar, MessageCircle, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    num: '01',
    q: 'O Sistema Danton funciona para clínicas multidisciplinares?',
    a: 'Sim! O Danton foi projetado para atender clínicas com múltiplas especialidades (fisioterapia, psicologia, fonoaudiologia, terapia ocupacional, nutrição, estética, medicina e outras), com prontuários e agendas adaptáveis.',
  },
  {
    num: '02',
    q: 'Como funciona a Secretária Inteligente com IA no WhatsApp?',
    a: 'Nossa IA Lia responde pacientes em segundos, tira dúvidas sobre horários e convênios, realiza agendamentos, envia confirmações automáticas e ajuda a reativar pacientes inativos.',
  },
  {
    num: '03',
    q: 'O sistema faz faturamento TISS para convênios?',
    a: 'Sim. Você gera guias de consulta e SP/SADT, exporta lotes XML no padrão ANS atualizado e conta com validação inteligente para reduzir glosas.',
  },
  {
    num: '04',
    q: 'Consigo migrar os dados da minha clínica atual?',
    a: 'Sim, nossa equipe realiza a migração assistida de cadastros de pacientes, profissionais e históricos compatíveis durante a implantação, sem interromper sua operação.',
  },
  {
    num: '05',
    q: 'O prontuário eletrônico atende às normas da LGPD?',
    a: 'Sim. Todos os dados são criptografados em nuvem com backups automáticos, controle de permissões por perfil de acesso e registro de auditoria.',
  },
  {
    num: '06',
    q: 'Existe fidelidade ou taxa de cancelamento?',
    a: 'Não exigimos fidelidade longa nos planos padrão. Você pode ajustar a quantidade de profissionais conforme o crescimento da sua clínica.',
  },
  {
    num: '07',
    q: 'Como posso ver o sistema funcionando na prática?',
    a: 'Basta solicitar uma demonstração gratuita clicando em qualquer botão da página. Um especialista apresenta o sistema focado nas necessidades da sua clínica.',
  },
];

export default function FaqSection({ onOpenDemo }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-brand-25">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-24 items-start">
          {/* Left Column */}
          <div>
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Dúvidas
            </span>
            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Perguntas frequentes sobre sistema para clínicas
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body">
              Tire suas principais dúvidas sobre implantação, inteligência artificial, planos e suporte.
            </p>

            <div className="mt-10 space-y-4">
              <a
                href="mailto:contato@danton.com.br"
                className="flex items-center gap-4 rounded-xl border border-border-muted bg-white p-4 transition-colors hover:border-brand-400"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-surface-brand text-brand-500">
                  <Mail className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">Dúvidas?</p>
                  <p className="text-xs text-meta">contato@danton.com.br</p>
                </div>
              </a>

              <button
                type="button"
                onClick={onOpenDemo}
                className="flex w-full items-center gap-4 rounded-xl border border-border-muted bg-white p-4 text-left transition-colors hover:border-brand-400 cursor-pointer"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-surface-brand text-brand-500">
                  <Calendar className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">Faça parte</p>
                  <p className="text-xs text-meta">Agende uma demonstração gratuita</p>
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenDemo}
                className="flex w-full items-center gap-4 rounded-xl border border-border-muted bg-white p-4 text-left transition-colors hover:border-brand-400 cursor-pointer"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <MessageCircle className="size-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-heading">Chama no zap</p>
                  <p className="text-xs text-meta">Fale direto com um consultor</p>
                </div>
              </button>
            </div>
          </div>

          {/* Right Accordion */}
          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.num}
                  className="rounded-sm border-b border-border-soft/50 bg-white px-6 py-5 shadow-2xs"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xl sm:text-2xl font-medium text-brand-400">
                        {item.num}
                      </span>
                      <span className="text-base sm:text-lg font-medium text-heading">
                        {item.q}
                      </span>
                    </div>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-25 text-brand-500">
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-4 pl-10 text-sm sm:text-base leading-relaxed text-body">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
