const STORAGE_KEY = 'danton_clinica_v1';

function getTodayStr(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function getCurrentMonthStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

const defaultState = {
  clinicSettings: {
    clinicName: 'Clínica Danton — Atendimento Particular',
    professionalName: 'Dra. Isa',
    councilLabel: 'CRP / CREFITO',
    councilNumber: '00/00000',
    phone: '(47) 98824-2151',
    email: 'contato@danton.com.br',
    address: 'Rua Exemplo, 120 — Centro',
    footerNote: 'Documento emitido pelo Sistema Danton • Atendimento Particular',
    signatureDataUrl: '',
    logoDataUrl: '',
  },
  professionals: [
    { id: 'prof-1', name: 'Dra. Isa', specialty: 'Psicologia / Terapia' },
    { id: 'prof-2', name: 'Dr. Danton', specialty: 'Fisioterapia / Reabilitação' },
  ],
  patients: [
    {
      id: 'pat-1',
      name: 'Rafael Mendes',
      birthDate: '2018-05-14',
      responsible: 'Mariana Mendes (Mãe)',
      phone: '(47) 99911-2233',
      email: 'mariana.mendes@email.com',
      sessionPrice: 180,
      weeklyDays: [1, 3],
      defaultTime: '07:00',
      materialsPlan: 'Jogos de atenção compartilhada, prancha PECS e estímulos táteis.',
      anamnese: {
        complaint: 'Dificuldade de comunicação funcional e interação social em ambiente escolar.',
        history: 'Acompanhamento iniciado aos 6 anos. Boa resposta a reforçadores visuais.',
        medications: 'Nenhuma medicação contínua.',
        allergies: 'Nenhuma alergia relatada.',
        observations: 'Preferência por atividades com música e blocos lógicos.',
      },
      attachments: [],
      createdAt: new Date().toISOString(),
    },
    {
      id: 'pat-2',
      name: 'Danton Silva',
      birthDate: '2017-09-22',
      responsible: 'Carlos Silva (Pai)',
      phone: '(47) 99888-4455',
      email: 'carlos.silva@email.com',
      sessionPrice: 200,
      weeklyDays: [2, 4],
      defaultTime: '08:00',
      materialsPlan: 'Circuito psicomotor, pareamento de figuras e treino de autonomia.',
      anamnese: {
        complaint: 'Desenvolvimento motor fino e coordenação visomotora.',
        history: 'Encaminhado pela pediatra para acompanhamento semanal.',
        medications: 'Não faz uso.',
        allergies: 'Intolerância leve à lactose.',
        observations: 'Responde muito bem a sessões estruturadas pela manhã.',
      },
      attachments: [],
      createdAt: new Date().toISOString(),
    },
  ],
  appointments: [
    {
      id: 'apt-1',
      patientId: 'pat-1',
      professionalId: 'prof-1',
      date: getTodayStr(0),
      time: '07:00',
      price: 180,
      materials: 'Jogos de atenção compartilhada e prancha PECS.',
      status: 'realizado',
      evolution:
        'Paciente chegou tranquilo e colaborativo. Realizou 4/5 tentativas com apoio visual mínimo e manteve contato visual durante a atividade de pareamento.',
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'apt-2',
      patientId: 'pat-2',
      professionalId: 'prof-1',
      date: getTodayStr(0),
      time: '08:00',
      price: 200,
      materials: 'Circuito psicomotor e pinça fina.',
      status: 'agendado',
      evolution: '',
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'apt-3',
      patientId: 'pat-1',
      professionalId: 'prof-1',
      date: getTodayStr(-2),
      time: '07:00',
      price: 180,
      materials: 'Estímulos táteis e leitura de figuras.',
      status: 'compareceu',
      evolution:
        'Boa adesão às demandas propostas. Apresentou progresso na nomeação espontânea de objetos.',
      updatedAt: new Date().toISOString(),
    },
  ],
};

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw);
    return {
      clinicSettings: { ...defaultState.clinicSettings, ...(parsed.clinicSettings || {}) },
      professionals:
        Array.isArray(parsed.professionals) && parsed.professionals.length > 0
          ? parsed.professionals
          : defaultState.professionals,
      patients: Array.isArray(parsed.patients) ? parsed.patients : defaultState.patients,
      appointments: Array.isArray(parsed.appointments)
        ? parsed.appointments.map((a) => ({
            ...a,
            professionalId: a.professionalId || 'prof-1',
          }))
        : defaultState.appointments,
    };
  } catch {
    return defaultState;
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Erro ao salvar dados localmente:', err);
  }
}
