import React from 'react';
import {
  CircleDollarSign,
  CalendarCheck,
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
} from 'lucide-react';
import { getCurrentMonthStr } from '../../utils/storage';

export default function DashboardView({ patients, appointments, onOpenAgenda }) {
  const monthStr = getCurrentMonthStr();
  const todayStr = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();

  const monthApts = appointments.filter((a) => a.date.startsWith(monthStr));
  const realized = monthApts.filter(
    (a) => a.status === 'compareceu' || a.status === 'realizado'
  );
  const missed = monthApts.filter((a) => a.status === 'faltou');
  const paidAmount = realized
    .filter((a) => a.paid)
    .reduce((sum, a) => sum + Number(a.price || 0), 0);
  const pendingAmount = realized
    .filter((a) => !a.paid)
    .reduce((sum, a) => sum + Number(a.price || 0), 0);
  const totalMonthRevenue = paidAmount + pendingAmount;

  const attendanceRate =
    realized.length + missed.length > 0
      ? Math.round((realized.length / (realized.length + missed.length)) * 100)
      : 100;

  const todayApts = appointments
    .filter((a) => a.date === todayStr)
    .sort((a, b) => a.time.localeCompare(b.time));

  const getPatientName = (id) =>
    patients.find((p) => p.id === id)?.name || 'Paciente';

  // Weekly bar chart (Mon-Sat of current week)
  const weekDays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const weekCounts = weekDays.map((label, idx) => {
    const targetDay = idx + 1; // 1..6
    const count = monthApts.filter((a) => {
      const [y, m, d] = a.date.split('-').map(Number);
      return new Date(y, m - 1, d).getDay() === targetDay;
    }).length;
    return { label, count };
  });
  const maxCount = Math.max(...weekCounts.map((w) => w.count), 1);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-meta">Faturamento no Mês</span>
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CircleDollarSign className="size-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">
            {totalMonthRevenue.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </p>
          <p className="mt-1 text-xs text-meta">
            Pago: R$ {paidAmount.toFixed(0)} • A receber: R$ {pendingAmount.toFixed(0)}
          </p>
        </div>

        <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-meta">Sessões Realizadas</span>
            <span className="flex size-9 items-center justify-center rounded-xl bg-surface-brand text-brand-500">
              <CalendarCheck className="size-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">{realized.length}</p>
          <p className="mt-1 text-xs text-meta">
            {missed.length} falta(s) registrada(s) no mês
          </p>
        </div>

        <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-meta">Taxa de Presença</span>
            <span className="flex size-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
              <TrendingUp className="size-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">{attendanceRate}%</p>
          <p className="mt-1 text-xs text-meta">Baseado nos atendimentos do mês</p>
        </div>

        <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-meta">Pacientes Ativos</span>
            <span className="flex size-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Users className="size-5" />
            </span>
          </div>
          <p className="mt-3 text-2xl font-bold text-heading">{patients.length}</p>
          <p className="mt-1 text-xs text-meta">Prontuários e anamneses salvas</p>
        </div>
      </div>

      {/* Main Grid: Weekly Distribution + Today's Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Chart */}
        <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs">
          <h3 className="text-base font-bold text-heading">
            Distribuição de Sessões por Dia da Semana
          </h3>
          <p className="text-xs text-meta">Volume de agendamentos no mês atual</p>

          <div className="mt-8 flex h-44 items-end justify-between gap-4 border-b border-border-muted pb-3">
            {weekCounts.map((item) => (
              <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-bold text-heading">{item.count}</span>
                <div className="w-full max-w-[44px] rounded-t-xl bg-surface-brand flex items-end overflow-hidden h-28">
                  <div
                    className="w-full rounded-t-xl bg-brand-400 transition-all duration-500"
                    style={{ height: `${Math.max((item.count / maxCount) * 100, 8)}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-meta">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Today's Appointments */}
        <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-heading">Atendimentos de Hoje</h3>
              <p className="text-xs text-meta">
                {todayStr.split('-').reverse().join('/')}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAgenda}
              className="rounded-full bg-surface-brand px-4 py-1.5 text-xs font-semibold text-brand-600 hover:bg-brand-100 cursor-pointer"
            >
              Abrir Agenda
            </button>
          </div>

          <div className="mt-5 space-y-2.5">
            {todayApts.length === 0 ? (
              <p className="py-10 text-center text-xs text-meta">
                Nenhum atendimento agendado para hoje.
              </p>
            ) : (
              todayApts.map((apt) => (
                <div
                  key={apt.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border-muted bg-brand-25 px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 items-center justify-center rounded-lg bg-white text-xs font-bold text-brand-600 shadow-2xs">
                      <Clock className="size-4" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-heading">
                        {apt.time} • {getPatientName(apt.patientId)}
                      </p>
                      <p className="text-[11px] text-meta">
                        R$ {Number(apt.price || 0).toFixed(2)} •{' '}
                        {apt.paid ? 'Pago' : 'Pagamento pendente'}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      apt.status === 'compareceu' || apt.status === 'realizado'
                        ? 'bg-emerald-100 text-emerald-700'
                        : apt.status === 'faltou'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-blue-100 text-brand-600'
                    }`}
                  >
                    {apt.status === 'compareceu' || apt.status === 'realizado' ? (
                      <CheckCircle2 className="size-3" />
                    ) : (
                      <AlertCircle className="size-3" />
                    )}
                    {apt.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
