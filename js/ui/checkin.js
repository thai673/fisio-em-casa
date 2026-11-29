import { store, saveStorage } from '../store.js';
import { show } from '../router.js';
import { showToast } from './toast.js';
import { daysAgoISO, getPatientPrescriptions, parseMinutes } from '../utils.js';
import { openExercise } from './exerciseDetail.js';

export function openCheckin() {
  const ex = store.state.currentPrescription || store.state.currentExercise;
  if (!ex) return;

  const nameEl = document.getElementById('check-exname');
  if (nameEl) nameEl.textContent = ex.name;

  const setsEl = document.getElementById('check-exsets');
  if (setsEl) setsEl.textContent = ex.setsLabel || ex.sets;

  const noteEl = document.getElementById('check-note');
  if (noteEl) noteEl.value = '';

  store.state.rating = 'facil';
  document.querySelectorAll('#s-checkin [data-rating]').forEach(btn => {
    const active = btn.dataset.rating === 'facil';
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  show('s-checkin');
}

export function setCheckinRating(val) {
  store.state.rating = val;
  document.querySelectorAll('#s-checkin [data-rating]').forEach(btn => {
    const active = btn.dataset.rating === val;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

export function saveCheckin(dest = 'auto') {
  const ex = store.state.currentPrescription || store.state.currentExercise;
  if (!ex) return;

  store.state.completed[ex.id] = true;

  const p = store.state.currentPatient;
  if (p) {
    const ratingMap = { facil: 'Tranquilo', medio: 'Moderado', dificil: 'Difícil' };
    const ratingLabel = ratingMap[store.state.rating] || 'Tranquilo';
    const note = (document.getElementById('check-note')?.value || '').trim();

    if (!Array.isArray(p.history)) p.history = [];
    p.history.unshift({
      date: daysAgoISO(0),
      exerciseId: ex.id,
      label: ex.name,
      rating: ratingLabel,
      pain: store.state.rating === 'dificil' ? 6 : (store.state.rating === 'medio' ? 3 : 1),
      completedAll: 'sim',
      durationMin: parseMinutes(ex),
      note
    });
    saveStorage();
  }

  showToast('Exercício salvo no seu histórico!', 'success');

  if (dest === 'evolucao') {
    show('s-evolucao');
    return;
  }

  const origin = store.state.exerciseOrigin;
  if (origin === 'exercicios') {
    show('s-exercicios');
    return;
  }
  if (origin === 'perfil') {
    show('s-perfil');
    return;
  }

  const next = getPatientPrescriptions(p).find(item => !store.state.completed[item.id]);
  if (next) {
    openExercise(next.id, 'dash');
  } else {
    show('s-evolucao');
  }
}
