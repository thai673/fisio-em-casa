import { store, saveStorage } from '../store.js';
import { show } from '../router.js';
import { showToast } from './toast.js';
import {
  computePatientMetrics,
  escapeHTML,
  evaluateTriage,
  getInitials,
  getPatientPrescriptions
} from '../utils.js';

const CONDITION_FILTERS = [
  ['todos', 'Todos'],
  ['joelho', 'Joelho'],
  ['coluna', 'Coluna'],
  ['ombro', 'Ombro'],
  ['equilibrio', 'Equilíbrio']
];

export function setPhysioSearch(q) {
  store.state.physioSearch = q || '';
  renderPatientList();
}

export function setPhysioConditionFilter(cat) {
  store.state.physioConditionFilter = cat || 'todos';
  renderPatientList();
}

export function renderPatientList() {
  const filterRow = document.getElementById('physio-filter-row');
  if (filterRow) {
    filterRow.innerHTML = CONDITION_FILTERS.map(([key, label]) => `
      <button type="button" class="filter-pill ${store.state.physioConditionFilter === key ? 'active' : ''}" data-action="physio-filter" data-filter="${key}" aria-pressed="${store.state.physioConditionFilter === key}">
        ${label}
      </button>
    `).join('');
  }

  const list = document.getElementById('physio-list');
  if (!list) return;

  const query = (store.state.physioSearch || '').trim().toLowerCase();
  const filter = store.state.physioConditionFilter || 'todos';

  const filtered = store.patients.filter(p => {
    const matchesQuery = !query ||
      p.name.toLowerCase().includes(query) ||
      (p.condition || '').toLowerCase().includes(query);
    const matchesCat = filter === 'todos' || p.conditionCategory === filter;
    return matchesQuery && matchesCat;
  });

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="empty-state-box">
        <p class="empty-state-title">Nenhum paciente encontrado</p>
        <p class="empty-state-text">Tente limpar a busca ou escolher outro filtro de condição.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(p => {
    const initials = getInitials(p.name, 'PC');
    const triage = evaluateTriage(p);
    const m = triage.metrics;
    const count = getPatientPrescriptions(p).length;

    const badge = triage.severity === 'high'
      ? '<span class="tag tag-coral">Requer atenção</span>'
      : (triage.severity === 'medium'
        ? '<span class="tag tag-amber">Baixa adesão</span>'
        : `<span class="tag tag-green">${m.currentWeekAdherence}% semana</span>`);

    return `
      <button type="button" class="patient-list-card" data-action="open-patient" data-id="${escapeHTML(p.id)}" data-origin="physio-list">
        <span class="patient-list-left">
          <span class="avatar-circle">${escapeHTML(initials)}</span>
          <span class="patient-list-info">
            <span class="exname">${escapeHTML(p.name)}</span>
            <span class="exsets">${escapeHTML(p.condition)} · ${count} exercícios · Dor média: ${m.avgPain !== null ? `${m.avgPain}/10` : '—'}</span>
            <span class="patient-list-meta">Último treino: ${escapeHTML(m.lastSessionText)}</span>
          </span>
        </span>
        <span class="patient-list-right">
          ${badge}
          <span class="mini-progress" aria-label="Adesão semanal ${m.currentWeekAdherence}%">
            <span class="mini-progress-fill" data-width="${m.currentWeekAdherence}"></span>
          </span>
        </span>
      </button>
    `;
  }).join('');

  list.querySelectorAll('.mini-progress-fill[data-width]').forEach(el => {
    el.style.width = `${el.dataset.width}%`;
  });
}

export function openPatient(id, origin = 'physio-list') {
  const p = store.patients.find(pt => pt.id === id);
  if (!p) return;

  store.state.currentPatient = p;
  store.state.patientOrigin = origin;
  renderPhysioPatientDetail();
  show('s-physio-patient');
}

export function renderPhysioPatientDetail() {
  const p = store.state.currentPatient;
  if (!p) return;

  const m = computePatientMetrics(p);
  const prescriptions = getPatientPrescriptions(p);

  const setTxt = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };

  setTxt('pp-name', p.name);
  setTxt('pp-condition', p.condition);
  setTxt('pp-sessions', String(m.totalSessions));
  setTxt('pp-completed', String(m.completedCount));
  setTxt('pp-evolution', `${m.currentWeekAdherence}%`);
  setTxt('pp-lastsession', m.lastSessionText);
  setTxt('pp-insight', m.summaryText);

  const obsEl = document.getElementById('pp-obs');
  if (obsEl) obsEl.value = p.obs || '';

  const ppExList = document.getElementById('pp-exlist');
  if (ppExList) {
    ppExList.innerHTML = prescriptions.length
      ? prescriptions.map(ex => `
          <button type="button" class="exrow" data-action="open-exercise" data-id="${escapeHTML(ex.id)}" data-origin="physio">
            <span class="exrow-main">
              <span class="exname">${escapeHTML(ex.name)}</span>
              <span class="exsets">${escapeHTML(ex.patientObjective || ex.objective)}</span>
              ${ex.prescribedNote ? `<span class="ex-presc-note">Obs.: ${escapeHTML(ex.prescribedNote)}</span>` : ''}
            </span>
            <span class="tag tag-teal">${escapeHTML(ex.setsLabel)}</span>
          </button>
        `).join('')
      : '<div class="empty-state-box"><p class="empty-state-text">Nenhum exercício prescrito ainda. Clique em "Editar prescrição" para montar a rotina.</p></div>';
  }
}

export function savePhysioObservation() {
  const p = store.state.currentPatient;
  if (!p) return;
  const obsEl = document.getElementById('pp-obs');
  p.obs = (obsEl?.value || '').trim();
  saveStorage();
  showToast('Observação clínica salva com sucesso!', 'success');
}

export function physioPatientBack() {
  const origin = store.state.patientOrigin;
  if (origin === 'physio-dash') show('s-physio-dash');
  else if (origin === 'physio-evolucao') show('s-physio-evolucao');
  else show('s-physio-list');
}
