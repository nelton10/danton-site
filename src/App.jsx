import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Stethoscope,
  FileSpreadsheet,
  Settings,
  Globe,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';
import { loadAppState, saveAppState } from './utils/storage';
import DashboardView from './components/app/DashboardView';
import PatientsView from './components/app/PatientsView';
import ProfessionalsView from './components/app/ProfessionalsView';
import AgendaView from './components/app/AgendaView';
import ReportsView from './components/app/ReportsView';
import SettingsView from './components/app/SettingsView';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ChallengesSection from './components/ChallengesSection';
import SolutionsSection from './components/SolutionsSection';
import PlatformTabsSection from './components/PlatformTabsSection';
import DifferentialsSection from './components/DifferentialsSection';
import SpecialtiesCarousel from './components/SpecialtiesCarousel';
import ClinicStructureSection from './components/ClinicStructureSection';
import ShowcaseSection from './components/ShowcaseSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import FinalCtaAndBlogSection from './components/FinalCtaAndBlogSection';
import Footer from './components/Footer';
import GlobalOverlays from './components/GlobalOverlays';

export default function App() {
  const [appState, setAppState] = useState(() => loadAppState());
  const [activeTab, setActiveTab] = useState('agenda'); // 'dashboard' | 'agenda' | 'patients' | 'professionals' | 'reports' | 'settings' | 'landing'
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const handleSavePatient = (patient) => {
    setAppState((prev) => {
      const exists = prev.patients.some((p) => p.id === patient.id);
      const nextPatients = exists
        ? prev.patients.map((p) => (p.id === patient.id ? patient : p))
        : [patient, ...prev.patients];
      return { ...prev, patients: nextPatients };
    });
  };

  const handleDeletePatient = (patientId) => {
    setAppState((prev) => ({
      ...prev,
      patients: prev.patients.filter((p) => p.id !== patientId),
      appointments: prev.appointments.filter((a) => a.patientId !== patientId),
    }));
  };

  const handleSaveAppointment = (apt) => {
    setAppState((prev) => {
      const exists = prev.appointments.some((a) => a.id === apt.id);
      const nextApts = exists
        ? prev.appointments.map((a) => (a.id === apt.id ? apt : a))
        : [...prev.appointments, apt];
      return { ...prev, appointments: nextApts };
    });
  };

  const handleDeleteAppointment = (aptId) => {
    setAppState((prev) => ({
      ...prev,
      appointments: prev.appointments.filter((a) => a.id !== aptId),
    }));
  };

  const handleGenerateScheduleForPatient = (patient) => {
    const days = patient.weeklyDays || [];
    if (days.length === 0) return;

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const newApts = [];
    const profId =
      patient.defaultProfessionalId || appState.professionals?.[0]?.id || 'prof-1';
    const time = patient.defaultTime || '08:00';

    for (let d = now.getDate(); d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      const weekday = dateObj.getDay();
      if (days.includes(weekday)) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const alreadyExists = appState.appointments.some(
          (a) =>
            (a.patientId === patient.id && a.date === dateStr) ||
            ((a.professionalId || 'prof-1') === profId &&
              a.date === dateStr &&
              a.time === time)
        );
        if (!alreadyExists) {
          newApts.push({
            id: `apt-${Date.now()}-${d}`,
            patientId: patient.id,
            professionalId: profId,
            date: dateStr,
            time,
            price: Number(patient.sessionPrice || 0),
            materials: patient.materialsPlan || '',
            status: 'agendado',
            evolution: '',
            updatedAt: new Date().toISOString(),
          });
        }
      }
    }

    if (newApts.length > 0) {
      setAppState((prev) => ({
        ...prev,
        appointments: [...prev.appointments, ...newApts],
      }));
    }
    setActiveTab('agenda');
  };

  const handleSaveSettings = (settings) => {
    setAppState((prev) => ({ ...prev, clinicSettings: settings }));
  };

  if (activeTab === 'landing') {
    return (
      <div className="min-h-screen bg-white">
        <div className="fixed bottom-6 left-6 z-50">
          <button
            type="button"
            onClick={() => setActiveTab('agenda')}
            className="inline-flex items-center gap-2 rounded-full bg-heading px-5 py-3 text-xs font-bold text-white shadow-xl hover:bg-brand-600 cursor-pointer"
          >
            <CalendarDays className="size-4" />
            Voltar para o Painel
          </button>
        </div>
        <Header onOpenDemo={() => setDemoOpen(true)} />
        <main id="main" className="relative z-10 bg-white">
          <HeroSection onOpenDemo={() => setDemoOpen(true)} />
          <ChallengesSection onOpenDemo={() => setDemoOpen(true)} />
          <SolutionsSection onOpenDemo={() => setDemoOpen(true)} />
          <PlatformTabsSection onOpenDemo={() => setDemoOpen(true)} />
          <DifferentialsSection onOpenDemo={() => setDemoOpen(true)} />
          <SpecialtiesCarousel />
          <ClinicStructureSection />
          <ShowcaseSection onOpenDemo={() => setDemoOpen(true)} />
          <TestimonialsSection />
          <FaqSection onOpenDemo={() => setDemoOpen(true)} />
          <FinalCtaAndBlogSection onOpenDemo={() => setDemoOpen(true)} />
        </main>
        <Footer onOpenDemo={() => setDemoOpen(true)} />
        <GlobalOverlays
          demoOpen={demoOpen}
          onOpenDemo={() => setDemoOpen(true)}
          onCloseDemo={() => setDemoOpen(false)}
        />
      </div>
    );
  }

  const navGroups = [
    {
      title: 'Operação',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          desc: 'Indicadores, caixa e atendimentos de hoje',
          icon: LayoutDashboard,
        },
        {
          id: 'agenda',
          label: 'Agenda Virtual',
          desc: 'Horários, bloqueio de conflitos e evolução',
          icon: CalendarDays,
        },
      ],
    },
    {
      title: 'Cadastros',
      items: [
        {
          id: 'patients',
          label: 'Pacientes',
          desc: 'CPF, anamnese, metas e upload Word/PDF',
          icon: Users,
        },
        {
          id: 'professionals',
          label: 'Profissionais',
          desc: 'Equipe, CPF, conselho e especialidade',
          icon: Stethoscope,
        },
      ],
    },
    {
      title: 'Documentos & Sistema',
      items: [
        {
          id: 'reports',
          label: 'Extratos & Evoluções (PDF)',
          desc: 'Extrato mensal e evoluções para conselho',
          icon: FileSpreadsheet,
        },
        {
          id: 'settings',
          label: 'Papel Timbrado',
          desc: 'Logo, assinatura e cabeçalho dos PDFs',
          icon: Settings,
        },
      ],
    },
  ];

  const allItems = navGroups.flatMap((g) => g.items);
  const currentMeta = allItems.find((i) => i.id === activeTab) || allItems[1];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between">
      <div>
        {/* Brand */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-white/10">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-400 text-white shadow-sm">
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-[2.2]" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <polyline points="12 7 12 12 15.5 14" />
              </svg>
            </div>
            {!sidebarCollapsed && (
              <div className="leading-none truncate">
                <span className="text-[11px] font-semibold text-brand-400 block">
                  Gestão Clínica
                </span>
                <span className="text-lg font-bold text-white">
                  Danton<span className="text-brand-400">.</span>
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="hidden lg:flex size-7 items-center justify-center rounded-lg bg-white/5 text-slate-300 hover:bg-white/10 cursor-pointer"
            title={sidebarCollapsed ? 'Expandir menu' : 'Recolher menu'}
          >
            {sidebarCollapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="mt-4 space-y-5 px-3">
          {navGroups.map((group) => (
            <div key={group.title}>
              {!sidebarCollapsed && (
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  {group.title}
                </p>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      title={sidebarCollapsed ? item.label : undefined}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-brand-400 text-white shadow-sm'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="size-4.5 shrink-0" />
                      {!sidebarCollapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Actions */}
      <div className="border-t border-white/10 p-3 space-y-2">
        <button
          type="button"
          onClick={() => setActiveTab('landing')}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
        >
          <Globe className="size-4 shrink-0 text-brand-400" />
          {!sidebarCollapsed && <span>Site Institucional</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-brand-25 flex">
      {/* Desktop Sidebar (Pulso-inspired dark navy sidebar) */}
      <aside
        className={`hidden lg:block shrink-0 bg-[#0b1324] transition-all duration-300 sticky top-0 h-screen ${
          sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink-950/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 w-64 bg-[#0b1324] h-full">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-300 hover:bg-white/10"
            >
              <X className="size-5" />
            </button>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Right Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Workspace Header */}
        <header className="sticky top-0 z-30 border-b border-[#e8edf4] bg-white/95 backdrop-blur-xs px-5 sm:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden rounded-lg border border-border p-2 text-heading hover:bg-brand-50 cursor-pointer"
                aria-label="Abrir menu"
              >
                <Menu className="size-5" />
              </button>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-heading leading-tight">
                  {currentMeta.label}
                </h1>
                <p className="text-xs text-meta hidden sm:block">
                  {currentMeta.desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="hidden md:inline-flex rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-heading">
                {appState.clinicSettings.clinicName}
              </span>
              <button
                type="button"
                onClick={() => setActiveTab('patients')}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-400 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
              >
                <Plus className="size-3.5" />
                Cadastrar Paciente
              </button>
            </div>
          </div>
        </header>

        {/* Main Workspace Content */}
        <main className="flex-1 p-5 sm:p-8 max-w-[1440px] w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              patients={appState.patients}
              appointments={appState.appointments}
              onOpenAgenda={() => setActiveTab('agenda')}
            />
          )}
          {activeTab === 'agenda' && (
            <AgendaView
              patients={appState.patients}
              appointments={appState.appointments}
              professionals={appState.professionals}
              clinicSettings={appState.clinicSettings}
              onSaveAppointment={handleSaveAppointment}
              onDeleteAppointment={handleDeleteAppointment}
            />
          )}
          {activeTab === 'patients' && (
            <PatientsView
              patients={appState.patients}
              professionals={appState.professionals}
              clinicSettings={appState.clinicSettings}
              onSavePatient={handleSavePatient}
              onDeletePatient={handleDeletePatient}
              onGenerateScheduleForPatient={handleGenerateScheduleForPatient}
            />
          )}
          {activeTab === 'professionals' && (
            <ProfessionalsView
              professionals={appState.professionals}
              onSaveProfessionals={(profs) =>
                setAppState((prev) => ({ ...prev, professionals: profs }))
              }
            />
          )}
          {activeTab === 'reports' && (
            <ReportsView
              patients={appState.patients}
              appointments={appState.appointments}
              clinicSettings={appState.clinicSettings}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsView
              clinicSettings={appState.clinicSettings}
              professionals={appState.professionals}
              onSaveSettings={handleSaveSettings}
              onSaveProfessionals={(profs) =>
                setAppState((prev) => ({ ...prev, professionals: profs }))
              }
            />
          )}
        </main>
      </div>
    </div>
  );
}
