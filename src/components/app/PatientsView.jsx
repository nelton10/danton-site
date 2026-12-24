import React, { useState } from 'react';
import {
  UserPlus,
  Search,
  FileText,
  Upload,
  Download,
  Trash2,
  Save,
  CalendarPlus,
  Paperclip,
  CheckCircle2,
} from 'lucide-react';
import { generatePatientAnamnesePdf } from '../../utils/pdfGenerator';

const WEEKDAYS = [
  { id: 1, label: 'Seg' },
  { id: 2, label: 'Ter' },
  { id: 3, label: 'Qua' },
  { id: 4, label: 'Qui' },
  { id: 5, label: 'Sex' },
  { id: 6, label: 'Sáb' },
];

export default function PatientsView({
  patients,
  professionals = [],
  clinicSettings,
  onSavePatient,
  onDeletePatient,
  onGenerateScheduleForPatient,
}) {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(patients[0]?.id || null);
  const [savedBanner, setSavedBanner] = useState(false);
  const [newGoalText, setNewGoalText] = useState('');

  const selectedPatient = patients.find((p) => p.id === selectedId) || null;
  const [form, setForm] = useState(selectedPatient);

  const selectPatient = (p) => {
    setSelectedId(p.id);
    setForm(JSON.parse(JSON.stringify(p)));
  };

  const handleNewPatient = () => {
    const newPat = {
      id: `pat-${Date.now()}`,
      name: 'Novo Paciente',
      cpf: '',
      birthDate: '',
      responsible: '',
      phone: '',
      email: '',
      address: '',
      sessionPrice: 180,
      weeklyDays: [1, 3],
      defaultTime: '09:00',
      materialsPlan: '',
      anamnese: {
        complaint: '',
        history: '',
        medications: '',
        allergies: '',
        observations: '',
      },
      attachments: [],
      createdAt: new Date().toISOString(),
    };
    onSavePatient(newPat);
    setSelectedId(newPat.id);
    setForm(newPat);
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateAnamnese = (field, value) => {
    setForm((prev) => ({
      ...prev,
      anamnese: { ...(prev.anamnese || {}), [field]: value },
    }));
  };

  const toggleWeekday = (dayId) => {
    setForm((prev) => {
      const exists = (prev.weeklyDays || []).includes(dayId);
      const next = exists
        ? prev.weeklyDays.filter((d) => d !== dayId)
        : [...(prev.weeklyDays || []), dayId].sort();
      return { ...prev, weeklyDays: next };
    });
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form) return;
    onSavePatient(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !form) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const attachment = {
          id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: file.name,
          type: file.type || 'application/octet-stream',
          size: file.size,
          uploadedAt: new Date().toLocaleDateString('pt-BR'),
          dataUrl: reader.result,
        };
        setForm((prev) => {
          const updated = {
            ...prev,
            attachments: [...(prev.attachments || []), attachment],
          };
          onSavePatient(updated);
          return updated;
        });
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removeAttachment = (attId) => {
    setForm((prev) => {
      const updated = {
        ...prev,
        attachments: (prev.attachments || []).filter((a) => a.id !== attId),
      };
      onSavePatient(updated);
      return updated;
    });
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
      {/* Left Sidebar: Patient List */}
      <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs h-fit">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-heading">Pacientes</h2>
          <button
            type="button"
            onClick={handleNewPatient}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-400 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
          >
            <UserPlus className="size-3.5" />
            Novo
          </button>
        </div>

        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-meta" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar paciente..."
            className="w-full rounded-xl border border-border bg-brand-50 pl-9 pr-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
          />
        </div>

        <div className="mt-4 space-y-2 max-h-[540px] overflow-y-auto">
          {filteredPatients.map((p) => {
            const active = p.id === selectedId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectPatient(p)}
                className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-brand-400 bg-surface-brand/70 shadow-2xs'
                    : 'border-border-muted bg-white hover:bg-brand-25'
                }`}
              >
                <p className="text-sm font-bold text-heading truncate">{p.name}</p>
                <p className="mt-0.5 text-xs text-meta truncate">
                  {p.responsible || 'Particular'} • R$ {Number(p.sessionPrice || 0).toFixed(2)}
                </p>
              </button>
            );
          })}
          {filteredPatients.length === 0 && (
            <p className="py-6 text-center text-xs text-meta">
              Nenhum paciente encontrado.
            </p>
          )}
        </div>
      </div>

      {/* Right Detail Form */}
      {form ? (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#e8edf4] bg-white p-6 sm:p-8 shadow-xs space-y-8"
        >
          {/* Top Action Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-muted pb-5">
            <div>
              <h2 className="text-xl font-bold text-heading">{form.name || 'Paciente'}</h2>
              <p className="text-xs text-meta">
                Cadastro, anamnese, plano semanal e documentos anexados
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => generatePatientAnamnesePdf(form, clinicSettings)}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-400 bg-white px-4 py-2 text-xs font-semibold text-brand-500 hover:bg-surface-brand cursor-pointer"
              >
                <FileText className="size-4" />
                Gerar PDF Anamnese
              </button>

              <button
                type="button"
                onClick={() => onGenerateScheduleForPatient(form)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 cursor-pointer"
              >
                <CalendarPlus className="size-4" />
                Gerar Agenda do Mês
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-400 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
              >
                <Save className="size-4" />
                Salvar Ficha
              </button>
            </div>
          </div>

          {savedBanner && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="size-4" />
              Ficha do paciente salva com sucesso!
            </div>
          )}

          {/* 1. Dados Pessoais & Plano de Atendimento */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-500">
              1. Dados Pessoais e Plano Semanal
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-heading">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">CPF *</label>
                <input
                  type="text"
                  value={form.cpf || ''}
                  onChange={(e) => updateField('cpf', e.target.value)}
                  placeholder="000.000.000-00"
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">Data de Nascimento</label>
                <input
                  type="date"
                  value={form.birthDate || ''}
                  onChange={(e) => updateField('birthDate', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">Responsável</label>
                <input
                  type="text"
                  value={form.responsible || ''}
                  onChange={(e) => updateField('responsible', e.target.value)}
                  placeholder="Nome do pai/mãe ou próprio"
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">WhatsApp / Telefone *</label>
                <input
                  type="tel"
                  required
                  value={form.phone || ''}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="(00) 00000-0000"
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">E-mail</label>
                <input
                  type="email"
                  value={form.email || ''}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="contato@email.com"
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-heading">Endereço</label>
                <input
                  type="text"
                  value={form.address || ''}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="Rua, número, bairro, cidade"
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">Valor por Sessão (R$)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.sessionPrice ?? 0}
                  onChange={(e) => updateField('sessionPrice', Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-heading">
                  Dias da semana que o paciente vai
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {WEEKDAYS.map((d) => {
                    const active = (form.weeklyDays || []).includes(d.id);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggleWeekday(d.id)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-brand-400 text-white'
                            : 'bg-brand-50 text-body hover:bg-surface-brand'
                        }`}
                      >
                        {d.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">Horário Padrão</label>
                <input
                  type="time"
                  value={form.defaultTime || '08:00'}
                  onChange={(e) => updateField('defaultTime', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-heading">
                  Profissional Responsável Padrão
                </label>
                <select
                  value={form.defaultProfessionalId || professionals[0]?.id || 'prof-1'}
                  onChange={(e) => updateField('defaultProfessionalId', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                >
                  {professionals.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {pr.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-heading">
                  O que será usado com o paciente (Materiais / Recursos terapêuticos)
                </label>
                <textarea
                  rows={2}
                  value={form.materialsPlan || ''}
                  onChange={(e) => updateField('materialsPlan', e.target.value)}
                  placeholder="Ex: Jogos pedagógicos, circuito motor, prancha PECS..."
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
            </div>
          </div>

          {/* 2. Anamnese */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-500">
              2. Anamnese e Informações Iniciais
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-heading">
                  Queixa Principal / Motivo do Atendimento
                </label>
                <textarea
                  rows={2}
                  value={form.anamnese?.complaint || ''}
                  onChange={(e) => updateAnamnese('complaint', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-heading">
                  Histórico Clínico e Desenvolvimento
                </label>
                <textarea
                  rows={2}
                  value={form.anamnese?.history || ''}
                  onChange={(e) => updateAnamnese('history', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">Medicações em Uso</label>
                <input
                  type="text"
                  value={form.anamnese?.medications || ''}
                  onChange={(e) => updateAnamnese('medications', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-heading">Alergias / Restrições</label>
                <input
                  type="text"
                  value={form.anamnese?.allergies || ''}
                  onChange={(e) => updateAnamnese('allergies', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-heading">Observações Iniciais</label>
                <textarea
                  rows={2}
                  value={form.anamnese?.observations || ''}
                  onChange={(e) => updateAnamnese('observations', e.target.value)}
                  className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
                />
              </div>
            </div>
          </div>

          {/* 3. Metas Terapêuticas */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-500">
              3. Metas Terapêuticas e Progresso
            </h3>
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={newGoalText}
                onChange={(e) => setNewGoalText(e.target.value)}
                placeholder="Ex: Manter contato visual por 5 segundos..."
                className="flex-1 rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
              <button
                type="button"
                onClick={() => {
                  if (!newGoalText.trim()) return;
                  const goal = {
                    id: `goal-${Date.now()}`,
                    title: newGoalText.trim(),
                    done: false,
                  };
                  setForm((prev) => ({
                    ...prev,
                    goals: [...(prev.goals || []), goal],
                  }));
                  setNewGoalText('');
                }}
                className="rounded-xl bg-brand-400 px-4 py-2 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
              >
                Adicionar Meta
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {(form.goals || []).map((g) => (
                <div
                  key={g.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border-muted bg-brand-25 px-4 py-2.5"
                >
                  <label className="flex items-center gap-2.5 text-sm text-heading cursor-pointer">
                    <input
                      type="checkbox"
                      checked={g.done}
                      onChange={() =>
                        setForm((prev) => ({
                          ...prev,
                          goals: (prev.goals || []).map((item) =>
                            item.id === g.id ? { ...item, done: !item.done } : item
                          ),
                        }))
                      }
                      className="size-4 accent-brand-400"
                    />
                    <span className={g.done ? 'line-through text-meta' : 'font-medium'}>
                      {g.title}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        goals: (prev.goals || []).filter((item) => item.id !== g.id),
                      }))
                    }
                    className="text-xs text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    Remover
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Upload de Word / PDF */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-500">
                  4. Documentos Anexados (Word ou PDF)
                </h3>
                <p className="text-xs text-meta">
                  Faça upload de laudos, avaliações ou contratos em .pdf, .doc ou .docx
                </p>
              </div>
              <label className="inline-flex items-center gap-2 rounded-full bg-surface-brand px-4 py-2 text-xs font-semibold text-brand-600 hover:bg-brand-100 cursor-pointer">
                <Upload className="size-4" />
                Anexar Word / PDF
                <input
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="mt-4 space-y-2">
              {(form.attachments || []).length === 0 ? (
                <div className="rounded-xl border border-dashed border-border-soft bg-brand-25 p-5 text-center text-xs text-meta">
                  Nenhum documento anexado para este paciente ainda.
                </div>
              ) : (
                form.attachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border-muted bg-brand-25 px-4 py-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Paperclip className="size-4 text-brand-500 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-heading truncate">{att.name}</p>
                        <p className="text-[11px] text-meta">
                          Enviado em {att.uploadedAt} • {(att.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={att.dataUrl}
                        download={att.name}
                        className="rounded-lg bg-white p-2 text-brand-500 border border-border-muted hover:bg-surface-brand"
                        title="Baixar arquivo"
                      >
                        <Download className="size-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => removeAttachment(att.id)}
                        className="rounded-lg bg-white p-2 text-rose-500 border border-border-muted hover:bg-rose-50 cursor-pointer"
                        title="Remover"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Delete Patient */}
          <div className="flex justify-end border-t border-border-muted pt-4">
            <button
              type="button"
              onClick={() => {
                onDeletePatient(form.id);
                const remaining = patients.filter((p) => p.id !== form.id);
                if (remaining[0]) selectPatient(remaining[0]);
                else {
                  setSelectedId(null);
                  setForm(null);
                }
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500 hover:text-rose-700 cursor-pointer"
            >
              <Trash2 className="size-3.5" />
              Excluir paciente
            </button>
          </div>
        </form>
      ) : (
        <div className="rounded-2xl border border-[#e8edf4] bg-white p-12 text-center">
          <p className="text-base font-medium text-heading">
            Selecione ou cadastre um paciente para visualizar a ficha.
          </p>
        </div>
      )}
    </div>
  );
}
