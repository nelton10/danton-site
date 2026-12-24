import React, { useState } from 'react';
import { FileDown, Receipt, ClipboardList } from 'lucide-react';
import { getCurrentMonthStr } from '../../utils/storage';
import {
  generateMonthlyEvolutionPdf,
  generateMonthlyStatementPdf,
} from '../../utils/pdfGenerator';

export default function ReportsView({ patients, appointments, clinicSettings }) {
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [monthStr, setMonthStr] = useState(getCurrentMonthStr());

  const patient = patients.find((p) => p.id === selectedPatientId) || patients[0];

  const monthAppointments = patient
    ? appointments
        .filter((a) => a.patientId === patient.id && a.date.startsWith(monthStr))
        .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    : [];

  const attended = monthAppointments.filter(
    (a) => a.status === 'compareceu' || a.status === 'realizado'
  );
  const missed = monthAppointments.filter((a) => a.status === 'faltou');
  const totalAmount = attended.reduce(
    (sum, a) => sum + Number(a.price || patient?.sessionPrice || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 max-w-2xl">
          <div>
            <label className="block text-xs font-semibold text-heading">
              Selecionar Paciente
            </label>
            <select
              value={patient?.id || ''}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2.5 text-sm font-medium text-heading outline-none focus:border-brand-400"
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
              Mês de Referência
            </label>
            <input
              type="month"
              value={monthStr}
              onChange={(e) => setMonthStr(e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2.5 text-sm font-medium text-heading outline-none focus:border-brand-400"
            />
          </div>
        </div>

        {patient && (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                generateMonthlyStatementPdf(
                  patient,
                  monthStr,
                  appointments,
                  clinicSettings
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-brand-400 px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
            >
              <FileDown className="size-4" />
              Baixar Extrato Mensal (PDF)
            </button>
            <button
              type="button"
              onClick={() =>
                generateMonthlyEvolutionPdf(
                  patient,
                  monthStr,
                  appointments,
                  clinicSettings
                )
              }
              className="inline-flex items-center gap-2 rounded-full bg-heading px-5 py-2.5 text-xs font-semibold text-white hover:bg-brand-600 cursor-pointer"
            >
              <FileDown className="size-4" />
              Baixar Evoluções do Mês (PDF)
            </button>
          </div>
        )}
      </div>

      {patient && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Extrato Mensal Card */}
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-3 border-b border-border-muted pb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-surface-brand text-brand-500">
                <Receipt className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-heading">Extrato Mensal</h3>
                <p className="text-xs text-meta">
                  Resumo financeiro de sessões realizadas no mês
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-brand-25 p-3.5">
                <p className="text-[11px] text-meta">Compareceu</p>
                <p className="mt-1 text-xl font-bold text-emerald-600">
                  {attended.length}x
                </p>
              </div>
              <div className="rounded-xl bg-brand-25 p-3.5">
                <p className="text-[11px] text-meta">Faltas</p>
                <p className="mt-1 text-xl font-bold text-rose-500">
                  {missed.length}x
                </p>
              </div>
              <div className="rounded-xl bg-surface-brand p-3.5">
                <p className="text-[11px] text-brand-600 font-semibold">Total Cobrado</p>
                <p className="mt-1 text-xl font-bold text-heading">
                  {totalAmount.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </p>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-border text-meta">
                    <th className="py-2">Data</th>
                    <th className="py-2">Horário</th>
                    <th className="py-2">Status</th>
                    <th className="py-2 text-right">Valor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-muted">
                  {monthAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-6 text-center text-meta">
                        Nenhum atendimento neste mês.
                      </td>
                    </tr>
                  ) : (
                    monthAppointments.map((apt) => {
                      const billable =
                        apt.status === 'compareceu' || apt.status === 'realizado';
                      return (
                        <tr key={apt.id}>
                          <td className="py-2.5 font-medium text-heading">
                            {apt.date.split('-').reverse().join('/')}
                          </td>
                          <td className="py-2.5 text-body">{apt.time}</td>
                          <td className="py-2.5 capitalize text-body">{apt.status}</td>
                          <td className="py-2.5 text-right font-semibold text-heading">
                            {billable
                              ? `R$ ${Number(apt.price || patient.sessionPrice || 0).toFixed(2)}`
                              : 'R$ 0,00'}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Evoluções do Mês Card */}
          <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs">
            <div className="flex items-center gap-3 border-b border-border-muted pb-4">
              <div className="flex size-10 items-center justify-center rounded-xl bg-surface-brand text-brand-500">
                <ClipboardList className="size-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-heading">
                  Evoluções do Mês (Conselho Regional)
                </h3>
                <p className="text-xs text-meta">
                  Todas as evoluções diárias compiladas para exportação em PDF
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-3 max-h-[420px] overflow-y-auto">
              {monthAppointments.length === 0 ? (
                <p className="py-8 text-center text-xs text-meta">
                  Nenhuma evolução registrada para este mês.
                </p>
              ) : (
                monthAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="rounded-xl border border-border-muted bg-brand-25 p-4"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-heading">
                      <span>
                        {apt.date.split('-').reverse().join('/')} às {apt.time}
                      </span>
                      <span className="capitalize text-brand-600">{apt.status}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-body">
                      {apt.evolution || 'Sem evolução registrada para este atendimento.'}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
