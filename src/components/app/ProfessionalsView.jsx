import React, { useState } from 'react';
import {
  UserPlus,
  Search,
  Save,
  Trash2,
  CheckCircle2,
  Stethoscope,
} from 'lucide-react';

export default function ProfessionalsView({
  professionals = [],
  onSaveProfessionals,
}) {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(professionals[0]?.id || null);
  const [savedBanner, setSavedBanner] = useState(false);

  const selectedProf = professionals.find((p) => p.id === selectedId) || null;
  const [form, setForm] = useState(selectedProf);

  const selectProf = (p) => {
    setSelectedId(p.id);
    setForm({ ...p });
  };

  const handleNewProfessional = () => {
    const newProf = {
      id: `prof-${Date.now()}`,
      name: 'Novo Profissional',
      cpf: '',
      phone: '',
      email: '',
      specialty: '',
      councilLabel: 'CRP / CREFITO',
      councilNumber: '',
      defaultPrice: 180,
    };
    const next = [newProf, ...professionals];
    onSaveProfessionals(next);
    setSelectedId(newProf.id);
    setForm(newProf);
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form) return;
    const exists = professionals.some((p) => p.id === form.id);
    const next = exists
      ? professionals.map((p) => (p.id === form.id ? form : p))
      : [form, ...professionals];
    onSaveProfessionals(next);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 2500);
  };

  const handleDelete = (id) => {
    if (professionals.length <= 1) return;
    const remaining = professionals.filter((p) => p.id !== id);
    onSaveProfessionals(remaining);
    if (remaining[0]) selectProf(remaining[0]);
    else {
      setSelectedId(null);
      setForm(null);
    }
  };

  const filtered = professionals.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-6">
      {/* Left Sidebar: Professionals List */}
      <div className="rounded-2xl border border-[#e8edf4] bg-white p-5 shadow-xs h-fit">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-heading">Profissionais</h2>
          <button
            type="button"
            onClick={handleNewProfessional}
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
            placeholder="Buscar profissional..."
            className="w-full rounded-xl border border-border bg-brand-50 pl-9 pr-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
          />
        </div>

        <div className="mt-4 space-y-2 max-h-[540px] overflow-y-auto">
          {filtered.map((p) => {
            const active = p.id === selectedId;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => selectProf(p)}
                className={`w-full rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-brand-400 bg-surface-brand/70 shadow-2xs'
                    : 'border-border-muted bg-white hover:bg-brand-25'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Stethoscope className="size-4 text-brand-500 shrink-0" />
                  <p className="text-sm font-bold text-heading truncate">{p.name}</p>
                </div>
                <p className="mt-0.5 text-xs text-meta truncate">
                  {p.specialty || 'Atendimento Clínico'}
                  {p.phone ? ` • ${p.phone}` : ''}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Detail Form */}
      {form ? (
        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#e8edf4] bg-white p-6 sm:p-8 shadow-xs space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border-muted pb-5">
            <div>
              <h2 className="text-xl font-bold text-heading">
                {form.name || 'Profissional'}
              </h2>
              <p className="text-xs text-meta">
                Cadastro completo do profissional responsável pelos atendimentos
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-400 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer self-start sm:self-auto"
            >
              <Save className="size-4" />
              Salvar Profissional
            </button>
          </div>

          {savedBanner && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="size-4" />
              Dados do profissional salvos com sucesso!
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-heading">
                Nome Completo *
              </label>
              <input
                type="text"
                required
                value={form.name || ''}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Ex: Dra. Maria Clara"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-heading">CPF *</label>
              <input
                type="text"
                required
                value={form.cpf || ''}
                onChange={(e) => updateField('cpf', e.target.value)}
                placeholder="000.000.000-00"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-heading">
                Telefone / WhatsApp *
              </label>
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
                placeholder="profissional@clinica.com.br"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-heading">
                Especialidade *
              </label>
              <input
                type="text"
                required
                value={form.specialty || ''}
                onChange={(e) => updateField('specialty', e.target.value)}
                placeholder="Ex: Psicologia / Fonoaudiologia"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-heading">
                Conselho Regional
              </label>
              <input
                type="text"
                value={form.councilLabel || ''}
                onChange={(e) => updateField('councilLabel', e.target.value)}
                placeholder="CRP / CREFITO / CRFa"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-heading">
                Número do Registro
              </label>
              <input
                type="text"
                value={form.councilNumber || ''}
                onChange={(e) => updateField('councilNumber', e.target.value)}
                placeholder="00/00000"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-heading">
                Valor Padrão da Sessão (R$)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.defaultPrice ?? 180}
                onChange={(e) => updateField('defaultPrice', Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>
          </div>

          {professionals.length > 1 && (
            <div className="flex justify-end border-t border-border-muted pt-4">
              <button
                type="button"
                onClick={() => handleDelete(form.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-500 hover:text-rose-700 cursor-pointer"
              >
                <Trash2 className="size-3.5" />
                Excluir profissional
              </button>
            </div>
          )}
        </form>
      ) : (
        <div className="rounded-2xl border border-[#e8edf4] bg-white p-12 text-center">
          <p className="text-base font-medium text-heading">
            Selecione ou cadastre um profissional.
          </p>
        </div>
      )}
    </div>
  );
}
