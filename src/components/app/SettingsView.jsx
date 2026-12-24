import React, { useState } from 'react';
import { Save, Upload, CheckCircle2, Trash2, UserPlus } from 'lucide-react';

export default function SettingsView({
  clinicSettings,
  professionals = [],
  onSaveSettings,
  onSaveProfessionals,
}) {
  const [form, setForm] = useState(clinicSettings);
  const [saved, setSaved] = useState(false);
  const [newProfName, setNewProfName] = useState('');
  const [newProfSpec, setNewProfSpec] = useState('');

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, [field]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-6">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#e8edf4] bg-white p-6 sm:p-8 shadow-xs space-y-6"
      >
        <div className="flex items-center justify-between border-b border-border-muted pb-4">
          <div>
            <h2 className="text-xl font-bold text-heading">
              Papel Timbrado & Assinatura
            </h2>
            <p className="text-xs text-meta">
              Personalize o cabeçalho e a assinatura que saem em todos os PDFs
            </p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-brand-400 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
          >
            <Save className="size-4" />
            Salvar
          </button>
        </div>

        {saved && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-medium text-emerald-700">
            <CheckCircle2 className="size-4" />
            Configurações de papel timbrado salvas!
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-heading">Nome da Clínica / Consultório</label>
            <input
              type="text"
              value={form.clinicName || ''}
              onChange={(e) => update('clinicName', e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-heading">Nome do Profissional</label>
            <input
              type="text"
              value={form.professionalName || ''}
              onChange={(e) => update('professionalName', e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-heading">Conselho</label>
              <input
                type="text"
                value={form.councilLabel || ''}
                onChange={(e) => update('councilLabel', e.target.value)}
                placeholder="CRP / CREFITO"
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-heading">Registro</label>
              <input
                type="text"
                value={form.councilNumber || ''}
                onChange={(e) => update('councilNumber', e.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3 py-2 text-sm text-heading outline-none focus:border-brand-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-heading">Telefone</label>
            <input
              type="text"
              value={form.phone || ''}
              onChange={(e) => update('phone', e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-heading">Endereço</label>
            <input
              type="text"
              value={form.address || ''}
              onChange={(e) => update('address', e.target.value)}
              className="mt-1 w-full rounded-xl border border-border bg-brand-50 px-3.5 py-2 text-sm text-heading outline-none focus:border-brand-400"
            />
          </div>

          {/* Logo Upload */}
          <div>
            <label className="block text-xs font-semibold text-heading mb-1.5">
              Logo do Papel Timbrado (PNG/JPG)
            </label>
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-2 rounded-xl bg-surface-brand px-4 py-2 text-xs font-semibold text-brand-600 hover:bg-brand-100 cursor-pointer">
                <Upload className="size-4" />
                Enviar Logo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('logoDataUrl', e)}
                  className="hidden"
                />
              </label>
              {form.logoDataUrl && (
                <button
                  type="button"
                  onClick={() => update('logoDataUrl', '')}
                  className="rounded-lg p-2 text-rose-500 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>
          </div>

          {/* Signature Upload */}
          <div>
            <label className="block text-xs font-semibold text-heading mb-1.5">
              Assinatura Digitalizada (PNG/JPG)
            </label>
            <div className="flex items-center gap-2">
              <label className="inline-flex items-center gap-2 rounded-xl bg-surface-brand px-4 py-2 text-xs font-semibold text-brand-600 hover:bg-brand-100 cursor-pointer">
                <Upload className="size-4" />
                Enviar Assinatura
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('signatureDataUrl', e)}
                  className="hidden"
                />
              </label>
              {form.signatureDataUrl && (
                <button
                  type="button"
                  onClick={() => update('signatureDataUrl', '')}
                  className="rounded-lg p-2 text-rose-500 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="size-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </form>

      {/* Live Letterhead Preview */}
      <div className="rounded-2xl border border-[#e8edf4] bg-white p-6 shadow-xs flex flex-col justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-meta mb-4">
            Prévia do Papel Timbrado (PDF)
          </p>
          <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
            <div className="h-1.5 w-full rounded-full bg-brand-400 mb-4" />
            <div className="flex items-center gap-4 border-b border-border pb-4">
              {form.logoDataUrl && (
                <img
                  src={form.logoDataUrl}
                  alt="Logo"
                  className="size-12 object-contain rounded-lg"
                />
              )}
              <div>
                <p className="text-base font-bold text-heading">{form.clinicName}</p>
                <p className="text-xs text-body">
                  {form.professionalName} • {form.councilLabel} {form.councilNumber}
                </p>
                <p className="text-[11px] text-meta">
                  {form.phone} | {form.address}
                </p>
              </div>
            </div>

            <div className="py-12 text-center text-xs text-meta italic">
              [ Conteúdo da Anamnese, Evoluções Mensais ou Extrato Financeiro ]
            </div>

            <div className="pt-6 text-center">
              {form.signatureDataUrl && (
                <img
                  src={form.signatureDataUrl}
                  alt="Assinatura"
                  className="mx-auto h-12 object-contain mb-1"
                />
              )}
              <div className="mx-auto w-48 border-t border-body pt-1.5">
                <p className="text-xs font-bold text-heading">{form.professionalName}</p>
                <p className="text-[11px] text-meta">
                  {form.councilLabel}: {form.councilNumber}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Profissionais Responsáveis */}
        <div className="mt-6 rounded-xl border border-[#e8edf4] bg-brand-25 p-5">
          <h3 className="text-sm font-bold text-heading">
            Profissionais Responsáveis (para Agenda)
          </h3>
          <p className="text-xs text-meta mt-0.5">
            Cadastre os profissionais da clínica para evitar conflitos de horário.
          </p>

          <div className="mt-3 flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={newProfName}
              onChange={(e) => setNewProfName(e.target.value)}
              placeholder="Nome (ex: Dra. Ana)"
              className="flex-1 rounded-xl border border-border bg-white px-3 py-2 text-xs text-heading outline-none focus:border-brand-400"
            />
            <input
              type="text"
              value={newProfSpec}
              onChange={(e) => setNewProfSpec(e.target.value)}
              placeholder="Especialidade"
              className="flex-1 rounded-xl border border-border bg-white px-3 py-2 text-xs text-heading outline-none focus:border-brand-400"
            />
            <button
              type="button"
              onClick={() => {
                if (!newProfName.trim() || !onSaveProfessionals) return;
                onSaveProfessionals([
                  ...professionals,
                  {
                    id: `prof-${Date.now()}`,
                    name: newProfName.trim(),
                    specialty: newProfSpec.trim() || 'Atendimento Clínico',
                  },
                ]);
                setNewProfName('');
                setNewProfSpec('');
              }}
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-brand-400 px-3.5 py-2 text-xs font-semibold text-white hover:bg-brand-500 cursor-pointer"
            >
              <UserPlus className="size-3.5" />
              Adicionar
            </button>
          </div>

          <div className="mt-3 space-y-1.5">
            {professionals.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-xs border border-border-muted"
              >
                <div>
                  <span className="font-bold text-heading">{p.name}</span>
                  <span className="text-meta ml-2">• {p.specialty}</span>
                </div>
                {professionals.length > 1 && onSaveProfessionals && (
                  <button
                    type="button"
                    onClick={() =>
                      onSaveProfessionals(professionals.filter((item) => item.id !== p.id))
                    }
                    className="text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
