import { store } from '../store.js';
import { show, getCurrentScreen } from '../router.js';
import { ICONS } from './icons.js';
import { mountExerciseStage, unmountExerciseStage, setExerciseStagePaused } from './mediaPreview.js';
import { openCheckin } from './checkin.js';
import { showToast, clearToast } from './toast.js';

const RING_CIRCUMFERENCE = 2 * Math.PI * 45; // r = 45 -> ~282.74

const guided = {
  exercise: null,
  currentSet: 1,
  totalSets: 3,
  stepIndex: 0,
  isResting: false,
  isPaused: false,
  restTotal: 45,
  restLeft: 45,
  soundEnabled: true,
  timerId: null,
  startedAt: 0,
  returnScreen: 's-exercise'
};

function playChime(freq = 660, durationMs = 180) {
  if (!guided.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000 + 0.02);
    setTimeout(() => ctx.close().catch(() => {}), durationMs + 100);
  } catch (e) {}
}

function vibrateSafe(pattern) {
  try {
    if (navigator.vibrate) navigator.vibrate(pattern);
  } catch (e) {}
}

export function stopGuidedTimers() {
  if (guided.timerId) {
    clearInterval(guided.timerId);
    guided.timerId = null;
  }
  guided.isResting = false;
}

export function cleanupGuidedOnLeave() {
  stopGuidedTimers();
  clearToast();
  const stage = document.getElementById('guided-media-stage');
  if (stage) {
    unmountExerciseStage(stage);
    delete stage.dataset.exId;
  }
}

export function startGuidedWorkout(returnScreen = 's-exercise') {
  const ex = store.state.currentPrescription || store.state.currentExercise;
  if (!ex) return;

  stopGuidedTimers();
  clearToast();

  guided.exercise = ex;
  guided.currentSet = 1;
  guided.totalSets = Number(ex.prescribedSets) || Number(ex.defaultSets) || 3;
  guided.stepIndex = 0;
  guided.isResting = false;
  guided.isPaused = false;
  guided.restTotal = Number(ex.restSec) || 45;
  guided.restLeft = guided.restTotal;
  guided.startedAt = Date.now();
  guided.returnScreen = returnScreen || 's-exercise';

  const stage = document.getElementById('guided-media-stage');
  if (stage) delete stage.dataset.exId;

  show('s-guided');
  renderGuidedScreen();
}

export function renderGuidedScreen() {
  const ex = guided.exercise;
  if (!ex) return;

  const setTxt = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };

  setTxt('guided-title', ex.name);
  setTxt('guided-set-counter', `Série ${guided.currentSet} de ${guided.totalSets}`);
  setTxt('guided-reps-label', ex.prescribedReps || ex.defaultReps || ex.sets);

  const stage = document.getElementById('guided-media-stage');
  if (stage && stage.dataset.exId !== ex.id) {
    stage.dataset.exId = ex.id;
    mountExerciseStage(stage, ex, { showPause: false });
  }
  if (stage) {
    setExerciseStagePaused(stage, guided.isPaused || guided.isResting);
  }

  const steps = Array.isArray(ex.steps) && ex.steps.length ? ex.steps : ['Execute o movimento com calma e controle.'];
  guided.stepIndex = Math.max(0, Math.min(guided.stepIndex, steps.length - 1));
  setTxt('guided-step-badge', `Passo ${guided.stepIndex + 1} de ${steps.length}`);
  setTxt('guided-step-text', steps[guided.stepIndex]);

  const prevBtn = document.getElementById('guided-prev-step');
  const nextBtn = document.getElementById('guided-next-step');
  if (prevBtn) prevBtn.disabled = guided.stepIndex === 0;
  if (nextBtn) nextBtn.disabled = guided.stepIndex >= steps.length - 1;

  const soundBtn = document.getElementById('guided-sound-btn');
  if (soundBtn) {
    soundBtn.innerHTML = guided.soundEnabled ? ICONS.volume : ICONS.volumeOff;
    soundBtn.setAttribute('aria-pressed', String(guided.soundEnabled));
    soundBtn.setAttribute('aria-label', guided.soundEnabled ? 'Desativar som do descanso' : 'Ativar som do descanso');
  }

  const activePanel = document.getElementById('guided-active-panel');
  const restPanel = document.getElementById('guided-rest-panel');
  if (activePanel) activePanel.hidden = guided.isResting;
  if (restPanel) restPanel.hidden = !guided.isResting;

  const doneBtn = document.getElementById('guided-done-btn');
  if (doneBtn) {
    doneBtn.textContent = guided.currentSet >= guided.totalSets
      ? 'Finalizar última série →'
      : `Concluí a série ${guided.currentSet}`;
  }

  const pauseBtn = document.getElementById('guided-pause-btn');
  if (pauseBtn) {
    pauseBtn.innerHTML = `<span class="icon-sm">${guided.isPaused ? ICONS.play : ICONS.pause}</span><span>${guided.isPaused ? 'Retomar' : 'Pausar'}</span>`;
    pauseBtn.setAttribute('aria-pressed', String(guided.isPaused));
  }

  const pausedBanner = document.getElementById('guided-paused-banner');
  if (pausedBanner) pausedBanner.hidden = !guided.isPaused;

  updateRestRingUI();
}

function updateRestRingUI() {
  const secEl = document.getElementById('guided-rest-seconds');
  if (secEl) secEl.textContent = `${guided.restLeft} s`;

  const ring = document.getElementById('guided-rest-ring');
  if (ring) {
    const ratio = guided.restTotal > 0 ? guided.restLeft / guided.restTotal : 0;
    ring.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
    ring.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - ratio)}`;
  }

  const nextSetTxt = document.getElementById('guided-next-set-hint');
  if (nextSetTxt) {
    nextSetTxt.textContent = `Prepare-se para a série ${guided.currentSet + 1} de ${guided.totalSets}`;
  }
}

export function guidedStepNav(delta) {
  guided.stepIndex += delta;
  renderGuidedScreen();
}

export function guidedToggleSound() {
  guided.soundEnabled = !guided.soundEnabled;
  if (guided.soundEnabled) playChime(580, 120);
  renderGuidedScreen();
}

export function guidedTogglePause() {
  guided.isPaused = !guided.isPaused;
  const stage = document.getElementById('guided-media-stage');
  if (stage) setExerciseStagePaused(stage, guided.isPaused || guided.isResting);
  renderGuidedScreen();
}

export function guidedCompleteSet() {
  if (guided.isPaused) {
    guided.isPaused = false;
  }
  stopGuidedTimers();
  playChime(660, 150);
  vibrateSafe(80);

  if (guided.currentSet >= guided.totalSets) {
    clearToast();
    const elapsedMin = Math.max(1, Math.round((Date.now() - guided.startedAt) / 60000));
    store.state.lastGuidedMinutes = elapsedMin;
    playChime(880, 260);
    vibrateSafe([100, 60, 120]);
    openCheckin();
    return;
  }

  guided.isResting = true;
  guided.restTotal = Number(guided.exercise?.restSec) || 45;
  guided.restLeft = guided.restTotal;
  renderGuidedScreen();

  guided.timerId = setInterval(() => {
    if (getCurrentScreen() !== 's-guided' || !guided.isResting) {
      stopGuidedTimers();
      return;
    }
    if (guided.isPaused) return;
    guided.restLeft -= 1;
    updateRestRingUI();

    if (guided.restLeft <= 0) {
      finishRest();
    } else if (guided.restLeft <= 3) {
      playChime(520, 90);
    }
  }, 1000);
}

function finishRest() {
  const wasActive = guided.isResting && getCurrentScreen() === 's-guided';
  stopGuidedTimers();
  if (!wasActive) return;

  guided.currentSet += 1;
  playChime(780, 220);
  vibrateSafe([120, 60, 120]);
  showToast(`Hora da série ${guided.currentSet}!`, 'info');
  renderGuidedScreen();
}

export function guidedSkipRest() {
  finishRest();
}

export function guidedAddRest(seconds = 15) {
  guided.restLeft += seconds;
  guided.restTotal = Math.max(guided.restTotal, guided.restLeft);
  updateRestRingUI();
}

export function exitGuidedWorkout() {
  const dest = guided.returnScreen || 's-exercise';
  cleanupGuidedOnLeave();
  show(dest);
}
