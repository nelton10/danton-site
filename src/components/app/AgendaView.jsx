import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  FileCheck,
  Trash2,
  Save,
  MessageCircle,
  FileText,
  Receipt,
  CreditCard,
} from 'lucide-react';
import {
  generateAttendanceCertificatePdf,
  generateReceiptPdf,
} from '../../utils/pdfGenerator';

function toDateStr(year, monthZeroIndexed, day) {
  return `${year}-${String(monthZeroIndexed + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getTodayStr() {
  const d = new Date();
  return toDateStr(d.getFullYear(), d.getMonth(), d.getDate());
}

const STATUS_CONFIG = {
  agendado: { label: 'Agendado', badge: 'bg-blue-100 text-brand-600' },
  compareceu: { label: 'Compareceu', badge: 'bg-emerald-100 text-emerald-700' },
  realizado: { label: 'Realizado', badge: 'bg-teal-100 text-teal-800' },
  faltou: { label: 'Faltou', badge: 'bg-rose-100 text-rose-700' },
};

export default function AgendaView({
  patients,
  appointments,
  professionals = [],
  clinicSettings,
  onSaveAppointment,
  onDeleteAppointment,
}) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(getTodayStr());
  const [selectedAptId, setSelectedAptId] = useState(null);
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [useSoap, setUseSoap] = useState(false);
  const [editConflictMsg, setEditConflictMsg] = useState('');

  const [newApt, setNewApt] = useState({
    patientId: patients[0]?.id || '',
    professionalId: professionals[0]?.id || 'prof-1',
    time: '09:00',
    price: patients[0]?.sessionPrice || 180,
    materials: patients[0]?.materialsPlan || '',
  });

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ];

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const dayAppointments = appointments
    .filter((a) => a.date === selectedDate)
    .sort((a, b) => a.time.localeCompare(b.time));

  const activeApt =
    appointments.find((a) => a.id === selectedAptId) || dayAppointments[0] || null;

  const getPatient = (id) => patients.find((p) => p.id === id);
  const getPatientName = (id) => getPatient(id)?.name || 'Paciente';
  const getProfName = (id) =>
    professionals.find((p) => p.id === id)?.name || 'Profissional';

  const findConflict = (professionalId, date, time, excludeAptId = null) =>
    appointments.find(
      (a) =>
        a.id !== excludeAptId &&
        (a.professionalId || 'prof-1') === professionalId &&
        a.date === date &&
        a.time === time
    );

  const modalConflict = newModalOpen
    ? findConflict(newApt.professionalId, selectedDate, newApt.time)
    : null;

  const openWhatsAppReminder = (apt) => {
    const pat = getPatient(apt.patientId);
    const digits = (pat?.phone || '').replace(/\D/g, '');
    const dateBr = apt.date.split('-').reverse().join('/');
    const msg = encodeURIComponent(
      `Olá${pat?.responsible ? ` ${pat.responsible}` : ''}! Passando para confirmar o atendimento de ${pat?.name || 'paciente'} com ${getProfName(apt.professionalId)} no dia ${dateBr} às ${apt.time}.`
    );
    const url = digits ? `https://wa.me/55${digits}?text=${msg}` : `https://wa.me/?text=${msg}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCreateApt = (e) => {
    e.preventDefault();
    if (!newApt.patientId || !newApt.professionalId) return;
    const conflict = findConflict(newApt.professionalId, selectedDate, newApt.time);
    if (conflict) return;
    const created = {
      id: `apt-${Date.now()}`,
      patientId: newApt.patientId,
      professionalId: newApt.professionalId,
      date: selectedDate,
      time: newApt.time,
      price: Number(newApt.price || 0),
      materials: newApt.materials,
      status: 'agendado',
      evolution: '',
      updatedAt: new Date().toISOString(),
    };
    onSaveAppointment(created);
    setSelectedAptId(created.id);
    setNewModalOpen(false);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[400px_1fr] gap-6">
      {/* Left: Monthly Calendar */}
      <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs h-fit">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-heading">
            {monthNames[viewMonth]} {viewYear}
          </h2>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={prevMonth}
              className="rounded-lg border border-border-muted p-1.5 text-heading hover:bg-brand-50 cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={nextMonth}
              className="rounded-lg border border-border-muted p-1.5 text-heading hover:bg-brand-50 cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-meta">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((d) => (
            <div key={d} className="py-1">{d}</div>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const day = idx + 1;
            const dateStr = toDateStr(viewYear, viewMonth, day);
            const count = appointments.filter((a) => a.date === dateStr).length;
            const isSelected = dateStr === selectedDate;
            const isToday = dateStr === getTodayStr();

            return (
              <button
                key={day}
                type="button"
                onClick={() => {
                  setSelectedDate(dateStr);
                  setSelectedAptId(null);
                }}
                className={`relative flex h-11 flex-col items-center justify-center rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-brand-400 text-white shadow-sm'
                    : isToday
                    ? 'border border-brand-400 bg-brand-25 text-brand-600'
                    : 'text-heading hover:bg-brand-50'
                }`}
              >
                <span>{day}</span>
                {count > 0 && (
                  <span
                    className={`mt-0.5 size-1.5 rounded-full ${
                      isSelected ? 'bg-white' : 'bg-brand-400'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            const firstPat = patients[0];
            setNewApt({
              patientId: firstPat?.id || '',
              professionalId: firstPat?.defaultProfessionalId || professionals[0]?.id || 'prof-1',
              time: '09:00',
              price: firstPat?.sessionPrice || 180,
              materials: firstPat?.materialsPlan || '',
            });
            setNewModalOpen(true);
          }}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-400 py-2.5 text-sm font-semibold text-white hover:bg-brand-500 cursor-pointer"
        >
          <Plus className="size-4" />
          Agendar neste dia
        </button>
      </div>

      {/* Right: Day Schedule + Attendance & Evolution */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
        {/* Day Patients List */}
        <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs h-fit">
          <div className="flex items-center justify-between border-b border-border-muted pb-3">
            <div>
              <p className="text-xs font-semibold uppercase text-meta">Pacientes do dia</p>
              <h3 className="text-base font-bold text-heading">
                {selectedDate.split('-').reverse().join('/')}
              </h3>
            </div>
            <span className="rounded-full bg-surface-brand px-2.5 py-1 text-xs font-bold text-brand-600">
              {dayAppointments.length}
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {dayAppointments.length === 0 ? (
              <p className="py-8 text-center text-xs text-meta">
                Nenhum paciente agendado para este dia.
              </p>
            ) : (
              dayAppointments.map((apt) => {
                const isActive = activeApt?.id === apt.id;
                const st = STATUS_CONFIG[apt.status] || STATUS_CONFIG.agendado;
                return (
                  <button
                    key={apt.id}
                    type="button"
                    onClick={() => setSelectedAptId(apt.id)}
                    className={`w-full rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-brand-400 bg-surface-brand/70 shadow-2xs'
                        : 'border-border-muted bg-white hover:bg-brand-25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-brand-600">
                        {apt.time}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${st.badge}`}>
                        {st.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-heading truncate">
                      {getPatientName(apt.patientId)}
                    </p>
                    <p className="text-[11px] text-meta truncate">
                      {getProfName(apt.professionalId)} • R$ {Number(apt.price || 0).toFixed(2)}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Appointment Detail & Evolution */}
        {activeApt ? (
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-muted pb-4">
              <div>
                <p className="text-xs font-semibold uppercase text-brand-500">
                  Atendimento • {activeApt.date.split('-').reverse().join('/')} às {activeApt.time}
                </p>
                <h3 className="mt-1 text-xl font-bold text-heading">
                  {getPatientName(activeApt.patientId)}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => openWhatsAppReminder(activeApt)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#25d366]/15 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-[#25d366]/25 cursor-pointer"
                  title="Enviar confirmação no WhatsApp"
                >
                  <MessageCircle className="size-3.5" />
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const pat = getPatient(activeApt.patientId);
                    if (pat) generateAttendanceCertificatePdf(pat, activeApt, clinicSettings);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-heading hover:bg-brand-50 cursor-pointer"
                >
                  <FileText className="size-3.5 text-brand-500" />
                  Declaração
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const pat = getPatient(activeApt.patientId);
                    if (pat) generateReceiptPdf(pat, activeApt, clinicSettings);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-heading hover:bg-brand-50 cursor-pointer"
                >
                  <Receipt className="size-3.5 text-brand-500" />
                  Recibo
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteAppointment(activeApt.id);
                    setSelectedAptId(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="size-3.5" />
                  Cancelar
                </button>
              </div>
            </div>

            {/* Presence & Status Buttons */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-heading">
                Presença e Status do Atendimento
              </label>
              <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => onSaveAppointment({ ...activeApt, status: 'compareceu' })}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs font-semibold cursor-pointer ${
                    activeApt.status === 'compareceu'
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-border bg-white text-heading hover:bg-emerald-50'
                  }`}
                >
                  <CheckCircle2 className="size-4" />
                  Compareceu
                </button>
                <button
                  type="button"
                  onClick={() => onSaveAppointment({ ...activeApt, status: 'realizado' })}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs font-semibold cursor-pointer ${
                    activeApt.status === 'realizado'
                      ? 'border-teal-600 bg-teal-600 text-white'
                      : 'border-border bg-white text-heading hover:bg-teal-50'
                  }`}
                >
                  <FileCheck className="size-4" />
                  Realizado
                </button>
                <button
                  type="button"
                  onClick={() => onSaveAppointment({ ...activeApt, status: 'faltou' })}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs font-semibold cursor-pointer ${
                    activeApt.status === 'faltou'
                      ? 'border-rose-500 bg-rose-500 text-white'
                      : 'border-border bg-white text-heading hover:bg-rose-50'
                  }`}
                >
                  <XCircle className="size-4" />
                  Faltou
                </button>
                <button
                  type="button"
                  onClick={() => onSaveAppointment({ ...activeApt, status: 'agendado' })}
                  className={`flex items-center justify-center gap-1.5 rounded-xl border py-2.5 px-3 text-xs font-semibold cursor-pointer ${
                    activeApt.status === 'agendado'
                      ? 'border-brand-400 bg-brand-400 text-white'
                      : 'border-border bg-white text-heading hover:bg-brand-50'
                  }`}
                >
                  <Clock className="size-4" />
                  Agendado
                </button>
              </div>
            </div>

            {/* Absence reason if Faltou */}
            {activeApt.status === 'faltou' && (
              <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-4">
                <label className="block text-xs font-bold text-rose-700">
                  Motivo da Falta / Cancelamento
                </label>
                <input
                  type="text"
                  value={activeApt.absenceReason || ''}
                  onChange={(e) =>
                    onSaveAppointment({ ...activeApt, absenceReason: e.target.value })
                  }
                  placeholder="Ex: Gripe, viagem, imprevisto familiar, não avisou..."
                  className="mt-1.5 w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm text-heading outline-none focus:border-rose-400"
                />
              </div>
            )}

            {/* Price, Professional, Payment & Materials */}
            {editConflictMsg && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                {editConflictMsg}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-semibold text-heading">
                  Profissional Responsável
                </label>
                <select
                  value={activeApt.professionalId || professionals[0]?.id || 'prof-1'}
                  onChange={(e) => {
                    const nextProf = e.target.value;
                    const conflict = findConflict(
                      nextProf,
                      activeApt.date,
                      activeApt.time,
                      activeApt.id
                    );
                    if (conflict) {
                      setEditConflictMsg(
                        `Conflito bloqueado: ${getProfName(nextProf)} já possui atendimento às ${activeApt.time} com ${getPatientName(conflict.patientId)}.`
                      );
                      return;
                    }
                    setEditConflictMsg('');
                    onSaveAppointment({ ...activeApt, professionalId: nextProf });
                  }}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                >
                  {professionals.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {pr.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">Horário</label>
                <input
                  type="time"
                  value={activeApt.time}
                  onChange={(e) => {
                    const nextTime = e.target.value;
                    const profId = activeApt.professionalId || professionals[0]?.id || 'prof-1';
                    const conflict = findConflict(
                      profId,
                      activeApt.date,
                      nextTime,
                      activeApt.id
                    );
                    if (conflict) {
                      setEditConflictMsg(
                        `Conflito bloqueado: ${getProfName(profId)} já possui atendimento às ${nextTime} com ${getPatientName(conflict.patientId)}.`
                      );
                      return;
                    }
                    setEditConflictMsg('');
                    onSaveAppointment({ ...activeApt, time: nextTime });
                  }}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">Valor (R$)</label>
                <input
                  type="number"
                  value={activeApt.price}
                  onChange={(e) =>
                    onSaveAppointment({ ...activeApt, price: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">Pagamento (Pix / Caixa)</label>
                <button
                  type="button"
                  onClick={() =>
                    onSaveAppointment({ ...activeApt, paid: !activeApt.paid })
                  }
                  className={`mt-1 flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold cursor-pointer ${
                    activeApt.paid
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : 'border-amber-300 bg-amber-50 text-amber-700'
                  }`}
                >
                  <CreditCard className="size-4" />
                  {activeApt.paid ? 'Pago / Recebido' : 'Pendente'}
                </button>
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-heading">
                  O que foi usado na sessão
                </label>
                <input
                  type="text"
                  value={activeApt.materials || ''}
                  onChange={(e) =>
                    onSaveAppointment({ ...activeApt, materials: e.target.value })
                  }
                  placeholder="Materiais e recursos utilizados..."
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
            </div>

            {/* Evolution Notes + SOAP Toggle */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-500">
                  Evolução Clínica do Atendimento
                </label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setUseSoap(!useSoap)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      useSoap
                        ? 'bg-brand-400 text-white'
                        : 'bg-surface-brand text-brand-600'
                    }`}
                  >
                    {useSoap ? 'Ocultar Método SOAP' : 'Estruturar em SOAP'}
                  </button>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-600">
                    <Save className="size-3" /> Salvo automaticamente
                  </span>
                </div>
              </div>

              {useSoap && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-border-muted bg-brand-25 p-4">
                  {[
                    { key: 's', label: 'S — Subjetivo (Relato do paciente/responsável)' },
                    { key: 'o', label: 'O — Objetivo (Observações e desempenho)' },
                    { key: 'a', label: 'A — Avaliação (Progresso clínico)' },
                    { key: 'p', label: 'P — Plano (Próximos passos)' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="block text-[11px] font-semibold text-heading">
                        {field.label}
                      </label>
                      <textarea
                        rows={2}
                        value={activeApt.soap?.[field.key] || ''}
                        onChange={(e) =>
                          onSaveAppointment({
                            ...activeApt,
                            soap: {
                              ...(activeApt.soap || {}),
                              [field.key]: e.target.value,
                            },
                            updatedAt: new Date().toISOString(),
                          })
                        }
                        className="mt-1 w-full rounded-lg border border-border bg-white p-2 text-xs text-heading outline-none focus:border-brand-400"
                      />
                    </div>
                  ))}
                </div>
              )}

              <textarea
                rows={5}
                value={activeApt.evolution || ''}
                onChange={(e) =>
                  onSaveAppointment({
                    ...activeApt,
                    evolution: e.target.value,
                    updatedAt: new Date().toISOString(),
                  })
                }
                placeholder="Descreva a evolução do paciente neste atendimento (será incluída no relatório mensal em PDF para o conselho regional)..."
                className="mt-2 w-full rounded-xl border border-border bg-brand-50 p-4 text-sm leading-relaxed text-heading outline-none focus:border-brand-400"
              />
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-12 text-center flex flex-col items-center justify-center">
            <p className="text-base font-medium text-heading">
              Selecione um atendimento do dia para registrar presença e evolução.
            </p>
          </div>
        )}
      </div>

      {/* Modal: Novo Agendamento */}
      {newModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-heading">
              Agendar para {selectedDate.split('-').reverse().join('/')}
            </h3>
            <form onSubmit={handleCreateApt} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-heading">Paciente</label>
                <select
                  value={newApt.patientId}
                  onChange={(e) => {
                    const pat = patients.find((p) => p.id === e.target.value);
                    setNewApt({
                      ...newApt,
                      patientId: e.target.value,
                      professionalId:
                        pat?.defaultProfessionalId || newApt.professionalId || professionals[0]?.id || 'prof-1',
                      price: pat?.sessionPrice || 180,
                      materials: pat?.materialsPlan || '',
                    });
                  }}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                >
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">
                  Profissional Responsável *
                </label>
                <select
                  required
                  value={newApt.professionalId}
                  onChange={(e) =>
                    setNewApt({ ...newApt, professionalId: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                >
                  {professionals.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {pr.name} — {pr.specialty}
                    </option>
                  ))}
                </select>
              </div>
              {modalConflict && (
                <div className="rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                  Agendamento bloqueado: <strong>{getProfName(newApt.professionalId)}</strong> já possui atendimento às <strong>{newApt.time}</strong> neste dia com <strong>{getPatientName(modalConflict.patientId)}</strong>. Escolha outro horário ou profissional.
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-heading">Horário</label>
                  <input
                    type="time"
                    required
                    value={newApt.time}
                    onChange={(e) => setNewApt({ ...newApt, time: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-heading">Valor (R$)</label>
                  <input
                    type="number"
                    required
                    value={newApt.price}
                    onChange={(e) => setNewApt({ ...newApt, price: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">Materiais / Plano</label>
                <input
                  type="text"
                  value={newApt.materials}
                  onChange={(e) => setNewApt({ ...newApt, materials: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="rounded-full px-4 py-2 text-xs font-semibold text-body hover:bg-brand-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={Boolean(modalConflict)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold text-white ${
                    modalConflict
                      ? 'bg-gray-300 cursor-not-allowed'
                      : 'bg-brand-400 hover:bg-brand-500 cursor-pointer'
                  }`}
                >
                  Confirmar Agendamento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
