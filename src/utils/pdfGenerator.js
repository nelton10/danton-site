import { jsPDF } from 'jspdf';

function formatDateBr(dateStr) {
  if (!dateStr) return '-';
  const [y, m, d] = dateStr.split('-');
  if (!y || !m || !d) return dateStr;
  return `${d}/${m}/${y}`;
}

function formatCurrency(val) {
  return Number(val || 0).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function formatMonthBr(monthStr) {
  if (!monthStr) return '';
  const [y, m] = monthStr.split('-');
  const names = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ];
  return `${names[Number(m) - 1] || m} / ${y}`;
}

function drawLetterhead(doc, settings, docTitle) {
  const pageWidth = doc.internal.pageSize.getWidth();
  let startX = 18;

  // Top accent bar
  doc.setFillColor(41, 137, 250);
  doc.rect(0, 0, pageWidth, 4, 'F');

  // Optional logo
  if (settings.logoDataUrl) {
    try {
      doc.addImage(settings.logoDataUrl, 'PNG', 18, 10, 18, 18);
      startX = 40;
    } catch {
      startX = 18;
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(3, 41, 82);
  doc.text(settings.clinicName || 'Clínica Danton', startX, 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(71, 85, 105);
  const profLine = `${settings.professionalName || ''} • ${settings.councilLabel || ''} ${settings.councilNumber || ''}`;
  doc.text(profLine, startX, 22);
  doc.text(`${settings.phone || ''}  |  ${settings.address || ''}`, startX, 27);

  // Divider
  doc.setDrawColor(203, 214, 226);
  doc.setLineWidth(0.4);
  doc.line(18, 32, pageWidth - 18, 32);

  // Document Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(23, 105, 232);
  doc.text(docTitle, 18, 42);

  return 50;
}

function drawSignature(doc, settings, yPos) {
  const pageHeight = doc.internal.pageSize.getHeight();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = yPos;
  if (y > pageHeight - 52) {
    doc.addPage();
    y = 30;
  }

  y = Math.max(y + 14, pageHeight - 48);

  if (settings.signatureDataUrl) {
    try {
      doc.addImage(settings.signatureDataUrl, 'PNG', pageWidth / 2 - 22, y - 16, 44, 15);
    } catch {
      // ignore invalid image
    }
  }

  doc.setDrawColor(71, 85, 105);
  doc.setLineWidth(0.4);
  doc.line(pageWidth / 2 - 42, y, pageWidth / 2 + 42, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(3, 41, 82);
  doc.text(settings.professionalName || 'Profissional Responsável', pageWidth / 2, y + 6, {
    align: 'center',
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `${settings.councilLabel || 'Registro'}: ${settings.councilNumber || ''}`,
    pageWidth / 2,
    y + 11,
    { align: 'center' }
  );

  doc.setFontSize(7.5);
  doc.text(
    settings.footerNote || 'Documento emitido pelo Sistema Danton',
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  );
}

function addWrappedText(doc, label, text, y, pageWidth) {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y > pageHeight - 35) {
    doc.addPage();
    y = 24;
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(3, 41, 82);
  doc.text(label, 18, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const lines = doc.splitTextToSize(text || 'Não informado.', pageWidth - 36);
  lines.forEach((line) => {
    if (y > pageHeight - 28) {
      doc.addPage();
      y = 24;
    }
    doc.text(line, 18, y);
    y += 5;
  });
  return y + 4;
}

export function generatePatientAnamnesePdf(patient, settings) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = drawLetterhead(doc, settings, 'FICHA CADASTRAL E ANAMNESE');

  // Patient box
  doc.setFillColor(247, 250, 255);
  doc.roundedRect(18, y, pageWidth - 36, 30, 3, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(3, 41, 82);
  doc.text(`Paciente: ${patient.name}${patient.cpf ? `  |  CPF: ${patient.cpf}` : ''}`, 22, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Nascimento: ${formatDateBr(patient.birthDate)}`, 22, y + 15);
  doc.text(`Responsável: ${patient.responsible || '-'}`, 95, y + 15);
  doc.text(`Telefone: ${patient.phone || '-'}`, 22, y + 22);
  doc.text(`Valor da sessão: ${formatCurrency(patient.sessionPrice)}`, 95, y + 22);

  y += 38;
  y = addWrappedText(doc, 'Plano / Materiais Utilizados:', patient.materialsPlan, y, pageWidth);
  y = addWrappedText(doc, 'Queixa Principal / Motivo do Atendimento:', patient.anamnese?.complaint, y, pageWidth);
  y = addWrappedText(doc, 'Histórico Clínico e Desenvolvimento:', patient.anamnese?.history, y, pageWidth);
  y = addWrappedText(doc, 'Medicações em Uso:', patient.anamnese?.medications, y, pageWidth);
  y = addWrappedText(doc, 'Alergias / Restrições:', patient.anamnese?.allergies, y, pageWidth);
  y = addWrappedText(doc, 'Observações Iniciais:', patient.anamnese?.observations, y, pageWidth);

  drawSignature(doc, settings, y);
  doc.save(`Anamnese_${patient.name.replace(/\s+/g, '_')}.pdf`);
}

export function generateMonthlyEvolutionPdf(patient, monthStr, appointments, settings) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let y = drawLetterhead(
    doc,
    settings,
    `RELATÓRIO MENSAL DE EVOLUÇÕES — ${formatMonthBr(monthStr).toUpperCase()}`
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(3, 41, 82);
  doc.text(`Paciente: ${patient.name}`, 18, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Nascimento: ${formatDateBr(patient.birthDate)}   |   Responsável: ${patient.responsible || '-'}`, 18, y + 6);
  y += 15;

  const filtered = appointments
    .filter((a) => a.patientId === patient.id && a.date.startsWith(monthStr))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  if (filtered.length === 0) {
    doc.text('Nenhum atendimento registrado neste mês.', 18, y);
    y += 12;
  } else {
    filtered.forEach((apt, idx) => {
      if (y > pageHeight - 45) {
        doc.addPage();
        y = 24;
      }

      const statusLabel =
        apt.status === 'realizado'
          ? 'Atendimento Realizado'
          : apt.status === 'compareceu'
          ? 'Compareceu'
          : apt.status === 'faltou'
          ? 'Faltou'
          : 'Agendado';

      doc.setFillColor(242, 245, 252);
      doc.roundedRect(18, y, pageWidth - 36, 8, 2, 2, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(3, 41, 82);
      doc.text(`${idx + 1}. Data: ${formatDateBr(apt.date)} às ${apt.time}  —  ${statusLabel}`, 21, y + 5.5);
      y += 12;

      if (apt.materials) {
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 116, 139);
        const matLines = doc.splitTextToSize(`Recursos: ${apt.materials}`, pageWidth - 36);
        matLines.forEach((l) => {
          doc.text(l, 18, y);
          y += 4.5;
        });
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(51, 65, 85);
      const soapText = apt.soap
        ? [
            apt.soap.s ? `S (Subjetivo): ${apt.soap.s}` : '',
            apt.soap.o ? `O (Objetivo): ${apt.soap.o}` : '',
            apt.soap.a ? `A (Avaliação): ${apt.soap.a}` : '',
            apt.soap.p ? `P (Plano): ${apt.soap.p}` : '',
          ]
            .filter(Boolean)
            .join('\n')
        : '';
      const combinedText = [apt.evolution, soapText].filter(Boolean).join('\n\n');
      const evoLines = doc.splitTextToSize(
        combinedText || 'Sem evolução registrada para este atendimento.',
        pageWidth - 36
      );
      evoLines.forEach((l) => {
        if (y > pageHeight - 30) {
          doc.addPage();
          y = 24;
        }
        doc.text(l, 18, y);
        y += 5;
      });
      y += 6;
    });
  }

  drawSignature(doc, settings, y);
  doc.save(`Evolucoes_${patient.name.replace(/\s+/g, '_')}_${monthStr}.pdf`);
}

export function generateMonthlyStatementPdf(patient, monthStr, appointments, settings) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let y = drawLetterhead(
    doc,
    settings,
    `EXTRATO MENSAL DE ATENDIMENTOS — ${formatMonthBr(monthStr).toUpperCase()}`
  );

  const filtered = appointments
    .filter((a) => a.patientId === patient.id && a.date.startsWith(monthStr))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  const billable = filtered.filter((a) => a.status === 'compareceu' || a.status === 'realizado');
  const missed = filtered.filter((a) => a.status === 'faltou');
  const totalAmount = billable.reduce((sum, a) => sum + Number(a.price || patient.sessionPrice || 0), 0);

  // Summary card
  doc.setFillColor(247, 250, 255);
  doc.roundedRect(18, y, pageWidth - 36, 32, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(3, 41, 82);
  doc.text(`Paciente: ${patient.name}${patient.cpf ? `  |  CPF: ${patient.cpf}` : ''}`, 22, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`Mês de referência: ${formatMonthBr(monthStr)}`, 22, y + 15);
  doc.text(`Sessões realizadas/compareceu: ${billable.length}   |   Faltas: ${missed.length}`, 22, y + 21);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(23, 105, 232);
  doc.text(`Valor total cobrado no mês: ${formatCurrency(totalAmount)}`, 22, y + 28);

  y += 42;

  // Table header
  doc.setFillColor(3, 41, 82);
  doc.rect(18, y, pageWidth - 36, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('Data', 22, y + 5.5);
  doc.text('Horário', 55, y + 5.5);
  doc.text('Status', 90, y + 5.5);
  doc.text('Valor', pageWidth - 24, y + 5.5, { align: 'right' });
  y += 12;

  if (filtered.length === 0) {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text('Nenhum atendimento registrado neste período.', 22, y);
    y += 10;
  } else {
    filtered.forEach((apt) => {
      if (y > pageHeight - 35) {
        doc.addPage();
        y = 24;
      }
      const isPaid = apt.status === 'compareceu' || apt.status === 'realizado';
      const statusText =
        apt.status === 'realizado'
          ? 'Atendimento Realizado'
          : apt.status === 'compareceu'
          ? 'Compareceu'
          : apt.status === 'faltou'
          ? 'Faltou'
          : 'Agendado';

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(formatDateBr(apt.date), 22, y);
      doc.text(apt.time, 55, y);
      doc.text(statusText, 90, y);
      doc.text(
        isPaid ? formatCurrency(apt.price || patient.sessionPrice) : 'R$ 0,00',
        pageWidth - 24,
        y,
        { align: 'right' }
      );

      doc.setDrawColor(235, 240, 247);
      doc.line(18, y + 2.5, pageWidth - 18, y + 2.5);
      y += 7.5;
    });
  }

  drawSignature(doc, settings, y);
  doc.save(`Extrato_${patient.name.replace(/\s+/g, '_')}_${monthStr}.pdf`);
}

export function generateAttendanceCertificatePdf(patient, apt, settings) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = drawLetterhead(doc, settings, 'DECLARAÇÃO DE COMPARECIMENTO');

  y += 10;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);

  const bodyText = `Declaro, para os devidos fins, que o(a) paciente ${patient.name}${
    patient.responsible ? ` (acompanhado(a) por ${patient.responsible})` : ''
  } compareceu a atendimento clínico nesta data (${formatDateBr(
    apt.date
  )}), no horário das ${apt.time}.`;

  const lines = doc.splitTextToSize(bodyText, pageWidth - 36);
  lines.forEach((line) => {
    doc.text(line, 18, y);
    y += 7;
  });

  y += 12;
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(`Emitido em ${new Date().toLocaleDateString('pt-BR')}.`, 18, y);

  drawSignature(doc, settings, y + 20);
  doc.save(`Declaracao_${patient.name.replace(/\s+/g, '_')}_${apt.date}.pdf`);
}

export function generateReceiptPdf(patient, apt, settings) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = drawLetterhead(doc, settings, 'RECIBO DE ATENDIMENTO PARTICULAR');

  const amount = Number(apt.price || patient.sessionPrice || 0);

  doc.setFillColor(247, 250, 255);
  doc.roundedRect(18, y, pageWidth - 36, 22, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(23, 105, 232);
  doc.text(`Valor: ${formatCurrency(amount)}`, 24, y + 14);

  y += 34;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(30, 41, 59);

  const bodyText = `Recebi de ${
    patient.responsible || patient.name
  } a importância de ${formatCurrency(
    amount
  )}, referente ao atendimento clínico realizado para o(a) paciente ${
    patient.name
  } em ${formatDateBr(apt.date)} às ${apt.time}.`;

  const lines = doc.splitTextToSize(bodyText, pageWidth - 36);
  lines.forEach((line) => {
    doc.text(line, 18, y);
    y += 7;
  });

  y += 10;
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Forma / Status: ${apt.paid ? 'Pago (Pix / Particular)' : 'A receber'}`,
    18,
    y
  );

  drawSignature(doc, settings, y + 20);
  doc.save(`Recibo_${patient.name.replace(/\s+/g, '_')}_${apt.date}.pdf`);
}
