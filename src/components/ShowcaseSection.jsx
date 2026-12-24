import React from 'react';
import { Sparkles, Check, Smartphone, Monitor } from 'lucide-react';

export default function ShowcaseSection({ onOpenDemo }) {
  return (
    <section
      className="relative py-24 rounded-b-3xl overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #ffffff 9%, #eaf3ff 9%)',
      }}
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Copy */}
          <div>
            <span className="pill-badge">
              <Sparkles className="size-4 text-accent-orange" />
              Demonstrativo
            </span>

            <h2 className="mt-5 text-3xl sm:text-[40px] font-medium leading-[1.2] tracking-tight text-heading">
              Sua clínica merece uma gestão mais inteligente
            </h2>

            <p className="mt-4 text-base sm:text-lg leading-relaxed text-body">
              Acesse sua clínica de qualquer lugar pelo computador ou aplicativo e tenha controle total da operação.
            </p>

            <div className="my-6 h-1 w-12 rounded-full bg-brand-400" />

            <ul className="space-y-3.5">
              {[
                'Migração de dados e Implantação assistida',
                'Treinamento e Suporte contínuo para toda a equipe',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-medium text-heading">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-accent-green/20 text-[#129b72]">
                    <Check className="size-4 stroke-[2.5]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            {/* Store Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenDemo}
                className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 shadow-sm border border-border-muted transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Smartphone className="size-6 text-heading" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] font-medium text-meta">Baixe na</span>
                  <span className="text-sm font-bold text-heading">App Store</span>
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenDemo}
                className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 shadow-sm border border-border-muted transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Smartphone className="size-6 text-brand-500" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] font-medium text-meta">Disponível no</span>
                  <span className="text-sm font-bold text-heading">Google Play</span>
                </div>
              </button>
            </div>
          </div>

          {/* Right Laptop Mockup */}
          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative rounded-2xl border-8 border-ink-950 bg-white p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-border-muted pb-3">
                <div className="flex items-center gap-2">
                  <Monitor className="size-4 text-brand-500" />
                  <span className="text-xs font-bold text-heading">
                    Danton Web • Painel Executivo
                  </span>
                </div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  Online
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-brand-25 p-3">
                  <p className="text-[11px] text-meta">Atendimentos/mês</p>
                  <p className="mt-1 text-lg font-bold text-heading">1.284</p>
                </div>
                <div className="rounded-xl bg-emerald-50/70 p-3">
                  <p className="text-[11px] text-meta">Confirmação IA</p>
                  <p className="mt-1 text-lg font-bold text-emerald-700">94,2%</p>
                </div>
                <div className="rounded-xl bg-purple-50/70 p-3">
                  <p className="text-[11px] text-meta">Guias TISS</p>
                  <p className="mt-1 text-lg font-bold text-purple-700">100%</p>
                </div>
              </div>

              <div className="mt-4 h-28 rounded-xl bg-gradient-to-r from-brand-400/15 via-brand-500/25 to-brand-400/10 p-4 flex items-end justify-between gap-2">
                {[42, 65, 58, 78, 86, 94, 88].map((h, i) => (
                  <div
                    key={i}
                    className="w-full rounded-t-md bg-brand-400"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Floating Callout */}
            <button
              type="button"
              onClick={onOpenDemo}
              className="animate-plataforma-float mt-4 sm:mt-0 sm:absolute sm:-left-6 sm:bottom-8 inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-3 text-xs font-bold text-heading shadow-xl border border-border-muted cursor-pointer hover:text-brand-500"
            >
              <span className="size-2.5 rounded-full bg-accent-green" />
              Demonstração gratuita
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
