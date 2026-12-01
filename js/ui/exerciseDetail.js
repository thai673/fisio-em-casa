import { store } from '../store.js';
import { getExerciseById } from '../data/exercises.js';
import { show } from '../router.js';
import { escapeHTML, getPatientPrescriptions, splitSetsDisplay } from '../utils.js';
import { mountExerciseStage } from './mediaPreview.js';

export function prepareExerciseState(id, origin = 'dash') {
  const baseEx = getExerciseById(id);
  if (!baseEx) return null;

  const patientPresc = getPatientPrescriptions(store.state.currentPatient).find(e => e.id === id);
  const ex = patientPresc || {
    ...baseEx,
    prescribedSets: baseEx.defaultSets || 3,
    prescribedReps: baseEx.defaultReps || '10 repetições',
    setsLabel: baseEx.sets,
    restSec: baseEx.restSec || 45,
    prescribedNote: ''
  };

  store.state.currentExercise = baseEx;
  store.state.currentPrescription = ex;
  store.state.exerciseOrigin = origin;
  return ex;
}

export function openExercise(id, origin = 'dash') {
  const ex = prepareExerciseState(id, origin);
  if (!ex) return;

  const setTxt = (elId, txt) => {
    const el = document.getElementById(elId);
    if (el) el.textContent = txt;
  };

  const { compact, detail } = splitSetsDisplay(ex.prescribedSets, ex.prescribedReps);

  setTxt('ex-title', ex.name);
  setTxt('ex-sets', compact);
  setTxt('ex-sets-detail', detail);
  setTxt('ex-time', ex.time);
  setTxt('ex-rest', `${ex.restSec} s`);
  setTxt('ex-objective', ex.patientObjective || ex.objective || ex.why);

  const physioNoteCard = document.getElementById('ex-physio-note-card');
  const physioNoteText = document.getElementById('ex-physio-note');
  if (physioNoteCard && physioNoteText) {
    physioNoteCard.hidden = !ex.prescribedNote;
    physioNoteText.textContent = ex.prescribedNote || '';
  }

  const stepsEl = document.getElementById('ex-steps');
  if (stepsEl) {
    stepsEl.innerHTML = ex.steps.map(s => `<li>${escapeHTML(s)}</li>`).join('');
  }

  const precEl = document.getElementById('ex-precautions');
  if (precEl) {
    precEl.innerHTML = (ex.precautions || []).map(p => `<li>${escapeHTML(p)}</li>`).join('');
  }

  setTxt('ex-joints', ex.joints);
  setTxt('ex-planes', ex.planes);
  setTxt('ex-moves', ex.moves);
  setTxt('ex-muscles', ex.muscles);
  setTxt('ex-antagonists-synergists', ex.antagonistsSynergists);
  setTxt('ex-contraction', ex.contraction || '');
  setTxt('ex-lever', ex.lever);
  setTxt('ex-why', ex.why);

  const stage = document.getElementById('ex-media-stage');
  mountExerciseStage(stage, ex);

  const fromPhysio = origin === 'physio';
  const guidedBtn = document.getElementById('ex-start-guided-btn');
  const completeBtn = document.getElementById('ex-complete-btn');
  const backPhysioBtn = document.getElementById('ex-voltar-btn');
  if (guidedBtn) guidedBtn.hidden = fromPhysio;
  if (completeBtn) completeBtn.hidden = fromPhysio;
  if (backPhysioBtn) backPhysioBtn.hidden = !fromPhysio;

  show('s-exercise');
}

export function exerciseBack() {
  const origin = store.state.exerciseOrigin;
  if (origin === 'physio') show('s-physio-patient');
  else if (origin === 'exercicios') show('s-exercicios');
  else if (origin === 'perfil') show('s-perfil');
  else show('s-dash');
}
