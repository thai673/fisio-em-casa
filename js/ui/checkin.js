import { store, saveStorage } from '../store.js';
import { show } from '../router.js';
import { showToast, clearToast } from './toast.js';
import { daysAgoISO, getPatientPrescriptions, parseMinutes } from '../utils.js';
import { openExercise } from './exerciseDetail.js';

const PAIN_FACES = [
  {
    min: 0, max: 0, label: 'Sem dor',
    tone: 'pain-none',
    svg: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle cx="13" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="15" r="1.4" fill="currentColor" stroke="none"/><path d="M12.5 22c1.5 2.4 3.5 3.4 5.5 3.4s4-1 5.5-3.4"/></svg>'
  },
  {
    min: 1, max: 3, label: 'Dor leve',
    tone: 'pain-mild',
    svg: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle cx="13" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="15" r="1.4" fill="currentColor" stroke="none"/><path d="M13.5 22.5c1.5 1 3 1.4 4.5 1.4s3-.4 4.5-1.4"/></svg>'
  },
  {
    min: 4, max: 6, label: 'Dor moderada',
    tone: 'pain-mod',
    svg: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle cx="13" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="15" r="1.4" fill="currentColor" stroke="none"/><line x1="13" y1="23" x2="23" y2="23"/></svg>'
  },
  {
    min: 7, max: 8, label: 'Dor forte',
    tone: 'pain-strong',
    svg: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle cx="13" cy="15" r="1.4" fill="currentColor" stroke="none"/><circle cx="23" cy="15" r="1.4" fill="currentColor" stroke="none"/><path d="M13 24.5c1.6-1.8 3.2-2.6 5-2.6s3.4.8 5 2.6"/></svg>'
  },
  {
    min: 9, max: 10, label: 'Dor intensa',
    tone: 'pain-severe',
    svg: '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="18" cy="18" r="15"/><path d="M11 13.5 15 16M15 13.5 11 16M21 13.5 25 16M25 13.5 21 16"/><path d="M12.5 25.5c1.6-2.8 3.5-4 5.5-4s3.9 1.2 5.5 4"/></svg>'
  }
];

function getPainBand(val) {
  return PAIN_FACES.find(b => val >= b.min && val <= b.max) || PAIN_FACES[0];
}

function updateSaveAvailability() {
  const canSave = store.state.rating !== null && store.state.pain !== null;
  const btnNext = document.getElementById('check-save-next-btn');
  const btnEv = document.getElementById('check-save-ev-btn');
  const hint = document.getElementById('check-validation-hint');
  if (btnNext) btnNext.disabled = !canSave;
  if (btnEv) btnEv.disabled = !canSave;
  if (hint) hint.hidden = canSave;
}

function renderPainScale() {
  const scaleEl = document.getElementById('eva-numbers');
  const current = store.state.pain;
  const activeBand = current !== null ? getPainBand(current) : null;

  if (scaleEl) {
    scaleEl.innerHTML = Array.from({ length: 11 }, (_, n) => {
      const band = getPainBand(n);
      const isAct = current === n;
      return `
        <div class="eva-cell">
          <span class="eva-face-slot ${isAct ? `is-selected ${band.tone}` : ''}" aria-hidden="true">
            ${isAct ? band.svg : ''}
          </span>
          <button type="button" class="eva-num-btn ${band.tone} ${isAct ? 'active' : ''}" role="radio" aria-checked="${isAct}" aria-label="Dor ${n} de 10 — ${band.label}" data-action="set-pain" data-pain="${n}">
            ${n}
          </button>
        </div>
      `;
    }).join('');
  }

  const readout = document.getElementById('eva-readout');
  if (readout) {
    if (activeBand) {
      readout.textContent = `Dor: ${current}/10 — ${activeBand.label}`;
      readout.className = `eva-readout ${activeBand.tone}`;
    } else {
      readout.textContent = 'Selecione de 0 a 10';
      readout.className = 'eva-readout eva-readout-empty';
    }
  }
}

export function openCheckin() {
  const ex = store.state.currentPrescription || store.state.currentExercise;
  if (!ex) return;

  clearToast();

  const nameEl = document.getElementById('check-exname');
  if (nameEl) nameEl.textContent = ex.name;

  const setsEl = document.getElementById('check-exsets');
  if (setsEl) setsEl.textContent = ex.setsLabel || ex.sets;

  const noteEl = document.getElementById('check-note');
  if (noteEl) noteEl.value = '';

  // Nada pré-marcado: exige resposta consciente do paciente
  store.state.rating = null;
  store.state.pain = null;
  store.state.completedAll = null;

  document.querySelectorAll('#s-checkin [data-rating]').forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  });
  document.querySelectorAll('#s-checkin [data-completed-all]').forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-pressed', 'false');
  });

  renderPainScale();
  updateSaveAvailability();

  const p = store.state.currentPatient;
  const remaining = getPatientPrescriptions(p).filter(item => item.id !== ex.id && !store.state.completed[item.id]);
  const saveNextBtn = document.getElementById('check-save-next-btn');
  if (saveNextBtn) {
    saveNextBtn.textContent = remaining.length > 0
      ? `Salvar e ir para próximo exercício (${remaining[0].name}) →`
      : 'Salvar e concluir treino de hoje →';
  }

  show('s-checkin');
}

export function setCheckinRating(val) {
  store.state.rating = val;
  document.querySelectorAll('#s-checkin [data-rating]').forEach(btn => {
    const active = btn.dataset.rating === val;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  updateSaveAvailability();
}

export function setCheckinPain(val) {
  const num = Math.max(0, Math.min(10, Number(val)));
  if (Number.isNaN(num)) return;
  store.state.pain = num;
  renderPainScale();
  updateSaveAvailability();
}

export function setCheckinCompletedAll(val) {
  store.state.completedAll = val;
  document.querySelectorAll('#s-checkin [data-completed-all]').forEach(btn => {
    const active = btn.dataset.completedAll === val;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

export function saveCheckin(dest = 'auto') {
  if (store.state.rating === null || store.state.pain === null) {
    updateSaveAvailability();
    return;
  }

  const ex = store.state.currentPrescription || store.state.currentExercise;
  if (!ex) return;

  store.state.completed[ex.id] = true;

  const p = store.state.currentPatient;
  if (p) {
    const ratingMap = { facil: 'Tranquilo', medio: 'Moderado', dificil: 'Difícil' };
    const ratingLabel = ratingMap[store.state.rating] || 'Tranquilo';
    const note = (document.getElementById('check-note')?.value || '').trim();
    const pain = Number(store.state.pain);
    const completedAll = store.state.completedAll || 'sim';

    if (!Array.isArray(p.history)) p.history = [];
    p.history.unshift({
      date: daysAgoISO(0),
      exerciseId: ex.id,
      label: ex.name,
      rating: ratingLabel,
      pain,
      completedAll,
      durationMin: store.state.lastGuidedMinutes || parseMinutes(ex),
      note
    });
    store.state.lastGuidedMinutes = null;
    saveStorage();
  }

  showToast('Autoavaliação salva no seu histórico!', 'success');

  if (dest === 'evolucao') {
    show('s-evolucao');
    return;
  }

  const next = getPatientPrescriptions(p).find(item => !store.state.completed[item.id]);
  if (next) {
    openExercise(next.id, store.state.exerciseOrigin || 'dash');
  } else {
    show('s-evolucao');
  }
}
