import React, { useState, useEffect, useRef } from 'react';
import { UserCircle, Menu, X } from 'lucide-react';

export default function Header({ onOpenDemo }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 24);
      if (currentY > 140 && currentY > lastScrollY.current) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Funcionalidades', href: '#funcionalidades' },
    { label: 'IA para Clínicas', href: '#plataforma' },
    { label: 'Módulo ABA', href: '#especialidades' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isHidden && !mobileOpen ? '-translate-y-[105%]' : 'translate-y-0'
      } ${
        isScrolled || mobileOpen
          ? 'bg-white shadow-[0_4px_24px_#0f172a0f]'
          : 'bg-transparent'
      }`}
    >
      <div
        className={`container-site flex items-center justify-between transition-all duration-300 ${
          isScrolled ? 'py-4' : 'py-6'
        }`}
      >
        {/* Brand Logo */}
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="flex size-10 items-center justify-center rounded-xl bg-brand-400 text-white shadow-sm transition-transform group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
              <path d="M18.5 5.5L21 3m0 0h-3m3 0v3" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xs font-semibold tracking-wide text-brand-400">
              Sistema
            </span>
            <span className="text-xl font-bold tracking-tight text-heading">
              Danton<span className="text-brand-400">.</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Menu Principal" className="hidden xl:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-base font-medium text-ink-700 transition-colors hover:text-brand-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden xl:flex items-center gap-6">
          <div className="h-7 w-px bg-gray-200" />
          <a
            href="#footer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-900 transition-colors hover:text-brand-400"
          >
            <UserCircle className="size-5 text-brand-400" />
            Fazer login
          </a>
          <button
            type="button"
            onClick={onOpenDemo}
            className="rounded-full bg-brand-400 px-7 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-500 hover:shadow-[0_10px_24px_rgba(41,137,250,0.3)] cursor-pointer"
          >
            Solicitar Demonstração
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menu"
          className="xl:hidden rounded-lg p-2 text-heading hover:bg-brand-50 cursor-pointer"
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border-muted bg-white px-6 py-6 shadow-lg">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-ink-700 hover:text-brand-400"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-border-muted my-2" />
            <a
              href="#footer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-900"
            >
              <UserCircle className="size-5 text-brand-400" />
              Fazer login
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemo();
              }}
              className="btn-primary w-full justify-center text-sm"
            >
              Solicitar Demonstração
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
