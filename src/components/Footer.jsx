import React from 'react';
import { ArrowUp, Smartphone, UserCircle } from 'lucide-react';

export default function Footer({ onOpenDemo }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      className="lg:sticky lg:bottom-0 z-0 rounded-t-[30px] bg-ink-950 px-6 sm:px-8 py-12 text-brand-100"
    >
      <div className="container-site">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-border-muted/10 pb-7">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex size-10 items-center justify-center rounded-xl bg-brand-400 text-white">
              <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">
              Danton<span className="text-brand-400">.</span>
            </span>
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-3 text-sm font-medium text-brand-100 hover:text-white cursor-pointer"
          >
            Voltar para o topo
            <span className="flex size-8 items-center justify-center rounded-full bg-white text-ink-950 transition-transform hover:-translate-y-0.5">
              <ArrowUp className="size-4" />
            </span>
          </button>
        </div>

        {/* 5-Column Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-sm">
          {/* 1. Informações */}
          <div>
            <h3 className="text-base font-semibold text-white">Informações</h3>
            <ul className="mt-4 space-y-2.5 text-brand-100/80">
              <li>(47) 98824-2151</li>
              <li>contato@danton.com.br</li>
              <li>Joinville / SC — Brasil</li>
            </ul>
          </div>

          {/* 2. Institucional */}
          <div>
            <h3 className="text-base font-semibold text-white">Institucional</h3>
            <ul className="mt-4 space-y-2.5 text-brand-100/80">
              <li><a href="#top" className="hover:text-white">Home</a></li>
              <li><a href="#funcionalidades" className="hover:text-white">Sobre nós</a></li>
              <li><button type="button" onClick={onOpenDemo} className="hover:text-white cursor-pointer">Contato</button></li>
              <li><a href="#plataforma" className="hover:text-white">Blog</a></li>
            </ul>
          </div>

          {/* 3. Soluções */}
          <div>
            <h3 className="text-base font-semibold text-white">Soluções</h3>
            <ul className="mt-4 space-y-2.5 text-brand-100/80">
              <li><a href="#funcionalidades" className="hover:text-white">Sistema Danton</a></li>
              <li><a href="#especialidades" className="hover:text-white">Módulo ABA</a></li>
              <li><a href="#plataforma" className="hover:text-white">IA para Clínicas</a></li>
              <li><a href="#especialidades" className="hover:text-white">Fisioterapia & Psicologia</a></li>
            </ul>
          </div>

          {/* 4. Suporte */}
          <div>
            <h3 className="text-base font-semibold text-white">Suporte</h3>
            <ul className="mt-4 space-y-2.5 text-brand-100/80">
              <li><button type="button" onClick={onOpenDemo} className="hover:text-white cursor-pointer">Suporte</button></li>
              <li><button type="button" onClick={onOpenDemo} className="hover:text-white cursor-pointer">Fale com o comercial</button></li>
            </ul>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-white">
              Acessar sistema
            </p>
            <a
              href="#top"
              className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-white"
            >
              <UserCircle className="size-4" />
              Fazer login
            </a>
          </div>

          {/* 5. Baixe o App */}
          <div>
            <h3 className="text-base font-semibold text-white">Baixe o Danton</h3>
            <div className="mt-4 space-y-3">
              <button
                type="button"
                onClick={onOpenDemo}
                className="flex w-full items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 text-ink-950 transition-colors hover:bg-white cursor-pointer"
              >
                <Smartphone className="size-5 text-ink-950" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] text-meta">Disponível na</span>
                  <span className="text-xs font-bold">App Store</span>
                </div>
              </button>
              <button
                type="button"
                onClick={onOpenDemo}
                className="flex w-full items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 text-ink-950 transition-colors hover:bg-white cursor-pointer"
              >
                <Smartphone className="size-5 text-brand-500" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] text-meta">Disponível no</span>
                  <span className="text-xs font-bold">Google Play</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-border-muted/10 pt-6 text-xs text-brand-100/70">
          <div className="flex flex-wrap items-center gap-4">
            <a href="#top" className="hover:text-white">Termos de Uso</a>
            <a href="#top" className="hover:text-white">Aviso de Privacidade</a>
            <span>© {new Date().getFullYear()} Sistema Danton. Todos os direitos reservados.</span>
          </div>

          <div className="flex items-center gap-2.5">
            {['IG', 'FB', 'IN', 'YT'].map((social) => (
              <a
                key={social}
                href="#top"
                aria-label={social}
                className="flex size-8 items-center justify-center rounded-full bg-white/10 text-[11px] font-bold text-white transition-colors hover:bg-brand-400"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
