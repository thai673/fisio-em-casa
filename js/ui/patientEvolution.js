import { store } from '../store.js';
import { computePatientMetrics, escapeHTML, formatRelativeDay } from '../utils.js';

export function renderEvolution() {
  const p = store.state.currentPatient || store.patients[0];
  if (!p) return;

  const m = computePatientMetrics(p);

  const setTxt = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };

  setTxt('ev-title', 'Minha evolução');
  setTxt('ev-sessions', String(m.totalSessions));
  setTxt('ev-completed', String(m.completedCount));
  setTxt('ev-freq', m.freqLabel);
  setTxt('ev-insight', m.summaryText);

  const badge = document.getElementById('ev-status-badge');
  if (badge) {
    badge.className = `tag ${m.currentWeekAdherence >= 66 ? 'tag-green' : 'tag-amber'}`;
    badge.textContent = `${m.currentWeekAdherence}% nesta semana`;
  }

  const barsEl = document.getElementById('ev-bars');
  if (barsEl) {
    barsEl.innerHTML = m.weekly.map((v, i) => `
      <div class="barcol">
        <div class="bar-track">
          <div class="bar" data-bar-pct="${Math.max(v, 4)}"></div>
        </div>
        <span class="bar-lbl">Sem ${i + 1} · ${v}%</span>
      </div>
    `).join('');
    barsEl.querySelectorAll('.bar[data-bar-pct]').forEach(bar => {
      bar.style.height = `${bar.dataset.barPct}%`;
    });
  }

  const histEl = document.getElementById('ev-history');
  if (histEl) {
    histEl.innerHTML = p.history && p.history.length
      ? p.history.map(h => {
          const tagClass = h.rating === 'Difícil' ? 'tag-coral' : (h.rating === 'Moderado' ? 'tag-amber' : 'tag-green');
          const painPart = typeof h.pain === 'number' ? ` · dor ${h.pain}/10` : '';
          const compPart = h.completedAll === 'parcial' ? ' · parcial' : (h.completedAll === 'nao' ? ' · interrompido' : '');
          const meta = `${formatRelativeDay(h.date)}${painPart}${compPart}`;
          const noteHtml = h.note ? `<p class="history-note">"${escapeHTML(h.note)}"</p>` : '';
          return `
            <div class="history-row">
              <div class="history-row-main">
                <div class="exname">${escapeHTML(h.label)}</div>
                <div class="history-meta">${escapeHTML(meta)}</div>
                ${noteHtml}
              </div>
              <span class="tag ${tagClass}">${escapeHTML(h.rating)}</span>
            </div>
          `;
        }).join('')
      : '<div class="empty-state-box"><p class="empty-state-title">Sem sessões registradas</p><p class="empty-state-text">Conclua seu primeiro exercício para acompanhar o progresso por aqui.</p></div>';
  }
}
