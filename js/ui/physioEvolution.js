import { store } from '../store.js';
import { computePatientMetrics, escapeHTML, evaluateTriage } from '../utils.js';

export function renderPhysioEvolution() {
  const all = store.patients.map(p => ({ patient: p, m: computePatientMetrics(p), triage: evaluateTriage(p) }));
  const totalSessions = all.reduce((sum, x) => sum + x.m.totalSessions, 0);
  const avgAdherence = all.length
    ? Math.round(all.reduce((sum, x) => sum + x.m.currentWeekAdherence, 0) / all.length)
    : 0;
  const pains = all.map(x => x.m.avgPain).filter(v => v !== null);
  const avgPain = pains.length ? (pains.reduce((a, b) => a + b, 0) / pains.length).toFixed(1) : '—';

  const setTxt = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };

  setTxt('phev-adherence', `${avgAdherence}%`);
  setTxt('phev-pain', avgPain === '—' ? '—' : `${avgPain}/10`);
  setTxt('phev-sessions', String(totalSessions));

  const weeklyAvg = [0, 1, 2, 3].map(w => {
    if (!all.length) return 0;
    return Math.round(all.reduce((s, x) => s + x.m.weekly[w], 0) / all.length);
  });

  const barsEl = document.getElementById('phev-bars');
  if (barsEl) {
    barsEl.innerHTML = weeklyAvg.map((v, i) => `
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

  const list = document.getElementById('phev-patients');
  if (list) {
    list.innerHTML = all.map(({ patient: p, m, triage }) => {
      const tagClass = triage.severity === 'high' ? 'tag-coral' : (triage.severity === 'medium' ? 'tag-amber' : 'tag-green');
      const tagText = triage.severity === 'high' ? 'Atenção' : (triage.severity === 'medium' ? 'Acompanhar' : 'Estável');
      return `
        <button type="button" class="exrow" data-action="open-patient" data-id="${escapeHTML(p.id)}" data-origin="physio-evolucao">
          <span class="exrow-main">
            <span class="exname">${escapeHTML(p.name)}</span>
            <span class="exsets">${m.totalSessions} sessões · Semana: ${m.currentWeekAdherence}% · Dor média: ${m.avgPain !== null ? `${m.avgPain}/10` : '—'}</span>
          </span>
          <span class="tag ${tagClass}">${tagText}</span>
        </button>
      `;
    }).join('');
  }
}
