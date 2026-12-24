import React, { useState } from 'react';
import { MessageCircle, X, CheckCircle2 } from 'lucide-react';

export default function GlobalOverlays({ demoOpen, onCloseDemo, onOpenDemo }) {
  const [cookieAccepted, setCookieAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onCloseDemo();
    }, 2000);
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <button
        type="button"
        onClick={onOpenDemo}
        aria-label="Falar no WhatsApp"
        className="animate-c2p-shake fixed bottom-6 right-6 z-40 flex size-[60px] items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-transform hover:scale-110 cursor-pointer"
      >
        <MessageCircle className="size-7 fill-current" />
      </button>

      {/* Demo / Lead Modal */}
      {demoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Solicitar Demonstração"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-[420px] rounded-2xl bg-white p-7 shadow-2xl">
            <button
              type="button"
              onClick={onCloseDemo}
              aria-label="Fechar"
              className="absolute right-4 top-4 rounded-full p-1.5 text-meta hover:bg-brand-50 hover:text-heading cursor-pointer"
            >
              <X className="size-5" />
            </button>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto size-12 text-emerald-500" />
                <h3 className="mt-4 text-xl font-bold text-heading">
                  Solicitação enviada!
                </h3>
                <p className="mt-2 text-sm text-body">
                  Em instantes nossa equipe entrará em contato para agendar sua demonstração.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-bold text-heading">
                  Solicitar Demonstração
                </h3>
                <p className="mt-1.5 text-sm text-body">
                  Preencha seus dados para conhecer o Sistema Danton na prática.
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-heading">
                      Nome completo
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Seu nome"
                      className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-4 py-2.5 text-sm text-heading outline-none focus:border-brand-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-heading">
                      WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(00) 00000-0000"
                      className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-4 py-2.5 text-sm text-heading outline-none focus:border-brand-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-heading">
                      Nome da clínica
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Clínica Saúde Integrada"
                      className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-4 py-2.5 text-sm text-heading outline-none focus:border-brand-400"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-sm">
                    Agendar Demonstração Gratuita
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Cookie Consent Bar */}
      {!cookieAccepted && (
        <div className="fixed bottom-4 left-4 right-24 sm:right-auto sm:max-w-lg z-40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-border bg-white p-4 shadow-xl">
          <p className="text-xs leading-relaxed text-body">
            Utilizamos cookies para melhorar sua experiência de navegação e personalizar conteúdos.
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCookieAccepted(true)}
              className="rounded-lg bg-[#dedfe0] px-3 py-1.5 text-xs font-semibold text-[#047cff] cursor-pointer"
            >
              Configurações
            </button>
            <button
              type="button"
              onClick={() => setCookieAccepted(true)}
              className="rounded-lg bg-[#047cff] px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
            >
              Aceitar Todos
            </button>
          </div>
        </div>
      )}
    </>
  );
}
