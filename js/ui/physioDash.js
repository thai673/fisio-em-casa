import { store } from '../store.js';
import { computePatientMetrics, escapeHTML, evaluateTriage, getInitials } from '../utils.js';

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
  if (box) {
    if (flagged.length === 0) {
      box.innerHTML = `
        <div class="empty-state-box">
          <p class="empty-state-title">Nenhum alerta pendente</p>
          <p class="empty-state-text">Todos os pacientes estão acompanhando a rotina com conforto.</p>
        </div>
      `;
    } else {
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
  }

  // Resumo rápido por paciente no painel do fisioterapeuta
  const overview = document.getElementById('physio-overview-grid');
  if (overview) {
    overview.innerHTML = store.patients.map(p => {
      const triage = evaluateTriage(p);
      const m = triage.metrics;
      const statusClass = triage.severity === 'high' ? 'tag-coral' : (triage.severity === 'medium' ? 'tag-amber' : 'tag-green');
      const statusText = triage.severity === 'high' ? 'Atenção' : (triage.severity === 'medium' ? 'Acompanhar' : 'Em dia');
      return `
        <button type="button" class="physio-mini-card" data-action="open-patient" data-id="${escapeHTML(p.id)}" data-origin="physio-dash">
          <span class="physio-mini-top">
            <span class="avatar-circle">${escapeHTML(getInitials(p.name, 'PC'))}</span>
            <span class="physio-mini-head">
              <span class="exname">${escapeHTML(p.name)}</span>
              <span class="exsets">${escapeHTML(p.condition)}</span>
            </span>
            <span class="tag ${statusClass}">${statusText}</span>
          </span>
          <span class="physio-mini-metrics">
            <span>Semana: <strong>${m.currentWeekAdherence}%</strong></span>
            <span>Dor média: <strong>${m.avgPain !== null ? `${m.avgPain}/10` : '—'}</strong></span>
          </span>
          <span class="mini-progress mini-progress-full" aria-hidden="true">
            <span class="mini-progress-fill" data-width="${m.currentWeekAdherence}"></span>
          </span>
          <span class="patient-list-meta">Último treino: ${escapeHTML(m.lastSessionText)}</span>
        </button>
      `;
    }).join('');

    overview.querySelectorAll('.mini-progress-fill[data-width]').forEach(el => {
      el.style.width = `${el.dataset.width}%`;
    });
  }
}
