import { store } from '../store.js';
import { computePatientMetrics, escapeHTML, evaluateTriage } from '../utils.js';

export function renderPhysioDashboard() {
  const greetEl = document.getElementById('physio-greeting');
  if (greetEl) greetEl.textContent = `Olá, ${store.state.physioName}`;

  const countEl = document.getElementById('physio-patient-count');
  if (countEl) countEl.textContent = String(store.patients.length);

  const totalSessions = store.patients.reduce((sum, p) => sum + computePatientMetrics(p).totalSessions, 0);
  const sessEl = document.getElementById('physio-session-count');
  if (sessEl) sessEl.textContent = String(totalSessions);

  const allBtn = document.getElementById('physio-view-all-btn');
  if (allBtn) allBtn.textContent = `Ver todos os ${store.patients.length} pacientes cadastrados →`;

  const flagged = store.patients
    .map(p => ({ patient: p, triage: evaluateTriage(p) }))
    .filter(item => item.triage.needsAttention)
    .sort((a, b) => (a.triage.severity === 'high' ? -1 : 1));

  const triageBadge = document.getElementById('physio-triage-count');
  if (triageBadge) {
    triageBadge.textContent = flagged.length
      ? `${flagged.length} ${flagged.length === 1 ? 'alerta ativo' : 'alertas ativos'}`
      : 'Sem alertas';
    triageBadge.className = `tag ${flagged.length ? 'tag-coral' : 'tag-green'}`;
  }

  const box = document.getElementById('physio-attention');
  if (!box) return;

  if (flagged.length === 0) {
    box.innerHTML = `
      <div class="empty-state-box">
        <p class="empty-state-title">Nenhum alerta pendente</p>
        <p class="empty-state-text">Todos os pacientes estão acompanhando a rotina com conforto.</p>
      </div>
    `;
    return;
  }

  box.innerHTML = flagged.map(({ patient: p, triage }) => {
    const tagClass = triage.severity === 'high' ? 'tag-coral' : 'tag-amber';
    const tagText = triage.severity === 'high' ? 'Prioridade alta' : 'Acompanhar';
    return `
      <button type="button" class="exrow exrow-triage" data-action="open-patient" data-id="${escapeHTML(p.id)}" data-origin="physio-dash">
        <span class="exrow-main">
          <span class="exname">${escapeHTML(p.name)}</span>
          <span class="exsets">${escapeHTML(p.condition)}</span>
          <span class="triage-reason">${escapeHTML(triage.reasons.join(' · '))}</span>
        </span>
        <span class="tag ${tagClass}">${tagText}</span>
      </button>
    `;
  }).join('');
}
