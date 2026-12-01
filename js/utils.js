import { getExerciseById } from './data/exercises.js';

export function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function daysAgoISO(days) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

export function daysBetweenISO(isoDate) {
  if (!isoDate) return 999;
  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const parts = String(isoDate).split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 999;
  const target = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0, 0);
  return Math.max(0, Math.round((today - target) / 86400000));
}

export function formatRelativeDay(isoDate) {
  const diff = daysBetweenISO(isoDate);
  if (diff === 0) return 'hoje';
  if (diff === 1) return 'ontem';
  if (diff < 999) return `há ${diff} dias`;
  return 'sem registro';
}

export function getInitials(name, fallback = 'FC') {
  if (!name) return fallback;
  const cleaned = String(name).replace(/^Dra?\.\s*/i, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (!parts.length) return fallback;
  return parts.map(n => n[0]).join('').substring(0, 2).toUpperCase();
}

export function getPatientPrescriptions(patient) {
  if (!patient) return [];
  if (Array.isArray(patient.prescriptions) && patient.prescriptions.length > 0) {
    return patient.prescriptions
      .map(item => {
        const ex = getExerciseById(item.exerciseId);
        if (!ex) return null;
        const sets = Number(item.sets) || ex.defaultSets || 3;
        const reps = item.reps || ex.defaultReps || '10 repetições';
        const restSec = Number(item.restSec) || ex.restSec || 45;
        return {
          ...ex,
          prescribedSets: sets,
          prescribedReps: reps,
          setsLabel: `${sets}× ${reps}`,
          restSec,
          prescribedNote: item.note || ''
        };
      })
      .filter(Boolean);
  }
  const ids = Array.isArray(patient.exercises) ? patient.exercises : [];
  return ids
    .map(id => {
      const ex = getExerciseById(id);
      if (!ex) return null;
      return {
        ...ex,
        prescribedSets: ex.defaultSets || 3,
        prescribedReps: ex.defaultReps || '10 repetições',
        setsLabel: ex.sets,
        restSec: ex.restSec || 45,
        prescribedNote: ''
      };
    })
    .filter(Boolean);
}

export function parseMinutes(ex) {
  if (!ex) return 3;
  if (typeof ex.durationMin === 'number') return ex.durationMin;
  const m = String(ex.time || '').match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 3;
}

export function computePatientMetrics(patient) {
  const hist = Array.isArray(patient?.history) ? patient.history : [];
  const target = patient?.targetPerWeek || 3;

  const uniqueDates = new Set(hist.map(h => h.date).filter(Boolean));
  const totalSessions = uniqueDates.size || hist.length;
  const completedCount = hist.length;

  const weekDaySets = [new Set(), new Set(), new Set(), new Set()];
  hist.forEach(h => {
    const diff = daysBetweenISO(h.date);
    if (diff < 28) {
      const weekFromNow = Math.floor(diff / 7);
      const idx = 3 - weekFromNow;
      if (idx >= 0 && idx <= 3) weekDaySets[idx].add(h.date);
    }
  });

  const weekly = weekDaySets.map(set => Math.min(100, Math.round((set.size / target) * 100)));
  const currentWeekAdherence = weekly[3];
  const avgAdherence = Math.round(weekly.reduce((a, b) => a + b, 0) / 4);

  const totalDays28 = weekDaySets.reduce((sum, s) => sum + s.size, 0);
  const avgFreq = totalDays28 > 0 ? Math.max(1, Math.round(totalDays28 / 4)) : 0;
  const freqLabel = avgFreq > 0 ? `${avgFreq}×/sem` : '0×/sem';

  const painEntries = hist.slice(0, 5).map(h => h.pain).filter(v => typeof v === 'number');
  const avgPain = painEntries.length
    ? Number((painEntries.reduce((a, b) => a + b, 0) / painEntries.length).toFixed(1))
    : null;

  const latest = hist[0] || null;
  const daysSinceLast = latest ? daysBetweenISO(latest.date) : 999;
  const lastSessionText = latest
    ? `${formatRelativeDay(latest.date)} · ${latest.label} · ${latest.rating}${typeof latest.pain === 'number' ? ` · dor ${latest.pain}/10` : ''}`
    : 'Nenhuma sessão registrada ainda';

  let summaryText = 'Ainda não há sessões registradas para acompanhar a evolução.';
  if (latest) {
    if (latest.rating === 'Difícil' || (typeof latest.pain === 'number' && latest.pain >= 6)) {
      summaryText = `Na última sessão (${formatRelativeDay(latest.date)}), houve relato de maior esforço${typeof latest.pain === 'number' ? ` e dor ${latest.pain}/10` : ''}. Vale conversar com o fisioterapeuta para ajustar a carga.`;
    } else if (daysSinceLast >= 3) {
      summaryText = `Último treino registrado ${formatRelativeDay(latest.date)}. Retomar aos poucos ajuda a manter o progresso conquistado.`;
    } else if (currentWeekAdherence >= 80) {
      summaryText = `Ótima regularidade nesta semana (${currentWeekAdherence}% da meta), com dor controlada${avgPain !== null ? ` (média ${avgPain}/10)` : ''}.`;
    } else {
      summaryText = `Acompanhamento estável com ${totalSessions} sessões registradas e dor média ${avgPain !== null ? `${avgPain}/10` : 'não informada'}.`;
    }
  }

  return {
    totalSessions,
    completedCount,
    weekly,
    currentWeekAdherence,
    avgAdherence,
    avgPain,
    daysSinceLast,
    freqLabel,
    lastSessionText,
    latest,
    summaryText
  };
}

export function evaluateTriage(patient) {
  const m = computePatientMetrics(patient);
  const reasons = [];
  let severity = 'ok';
  const prescriptions = getPatientPrescriptions(patient);

  if (m.latest && typeof m.latest.pain === 'number' && m.latest.pain >= 6) {
    reasons.push(`Relatou dor ${m.latest.pain}/10 ${formatRelativeDay(m.latest.date)}`);
    severity = 'high';
  }
  if (m.latest && m.latest.rating === 'Difícil') {
    reasons.push('Última sessão avaliada como "Difícil"');
    severity = 'high';
  }
  if (m.latest && m.daysSinceLast >= 3) {
    reasons.push(`${m.daysSinceLast} dias sem treinar`);
    if (severity !== 'high') severity = 'medium';
  }
  if (prescriptions.length > 0 && m.currentWeekAdherence < 50) {
    reasons.push(`Adesão semanal de ${m.currentWeekAdherence}%`);
    if (severity !== 'high') severity = 'medium';
  }

  return {
    needsAttention: reasons.length > 0,
    reasons,
    severity,
    metrics: m
  };
}

export function getTriageBadge(severity) {
  if (severity === 'high') return { label: 'Prioridade alta', cls: 'tag-coral' };
  if (severity === 'medium') return { label: 'Acompanhar', cls: 'tag-amber' };
  return { label: 'Em dia', cls: 'tag-green' };
}

export function splitSetsDisplay(setsCount, repsText) {
  const s = Number(setsCount) || 3;
  const raw = String(repsText || '').trim();
  const numMatch = raw.match(/^(\d+)\s*(s|segundos?|seg)?\s*(.*)$/i);
  if (numMatch) {
    const qty = numMatch[1];
    const unit = numMatch[2] ? 's' : '';
    const rest = (numMatch[3] || '').trim();
    const compact = `${s}×${qty}${unit}`;
    const detail = unit ? (rest || 'por série') : (rest || 'repetições');
    return { compact, detail };
  }
  return { compact: `${s} séries`, detail: raw };
}
