import {
  loadInitialTheme,
  loadStorage,
  toggleTheme,
  exportDatabaseJSON,
  resetDemoDatabase
} from './store.js';
import { initMobileNavs, registerScreen, registerLeaveHandler, show, getCurrentScreen } from './router.js';
import { BRAND_LOGO_SVG, ICONS } from './ui/icons.js';
import {
  renderLoginDemoCards,
  togglePasswordVisibility,
  toggleDemoAccounts,
  setSignupRole,
  doLogin,
  quickLogin,
  doSignup,
  goPatient,
  doLogout
} from './ui/auth.js';
import { renderPatientDashboard, beginTraining } from './ui/patientDash.js';
import { renderExerciciosScreen } from './ui/patientExercises.js';
import { openExercise, exerciseBack } from './ui/exerciseDetail.js';
import {
  startGuidedWorkout,
  renderGuidedScreen,
  guidedStepNav,
  guidedToggleSound,
  guidedTogglePause,
  guidedCompleteSet,
  guidedSkipRest,
  guidedAddRest,
  exitGuidedWorkout,
  stopGuidedTimers,
  cleanupGuidedOnLeave
} from './ui/guidedWorkout.js';
import {
  openCheckin,
  setCheckinRating,
  setCheckinPain,
  setCheckinCompletedAll,
  saveCheckin
} from './ui/checkin.js';
import { renderEvolution } from './ui/patientEvolution.js';
import { renderProfileScreen } from './ui/patientProfile.js';
import { renderPhysioDashboard } from './ui/physioDash.js';
import {
  renderPatientList,
  openPatient,
  renderPhysioPatientDetail,
  savePhysioObservation,
  physioPatientBack,
  setPhysioSearch,
  setPhysioConditionFilter
} from './ui/physioPatients.js';
import {
  openPrescribeEditor,
  renderPrescribeScreen,
  setPrescribeRegion,
  setPrescribeSearch,
  addExerciseToDraft,
  removeExerciseFromDraft,
  updateDraftField,
  savePrescriptions
} from './ui/physioPrescribe.js';
import { renderPhysioEvolution } from './ui/physioEvolution.js';
import { renderPhysioProfile } from './ui/physioProfile.js';
import { sobreBack } from './ui/about.js';

function hydrateStaticIcons() {
  document.querySelectorAll('[data-brand-logo]').forEach(el => {
    el.innerHTML = BRAND_LOGO_SVG;
  });
  document.querySelectorAll('[data-icon]').forEach(el => {
    const key = el.dataset.icon;
    if (ICONS[key]) el.innerHTML = ICONS[key];
  });
}

function bindEvents() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      doLogin();
    });
  }

  const signupForm = document.getElementById('signup-form');
  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      doSignup();
    });
  }

  // Live search inputs
  const physioSearch = document.getElementById('physio-search');
  if (physioSearch) {
    physioSearch.addEventListener('input', e => setPhysioSearch(e.target.value));
  }

  const prescSearch = document.getElementById('presc-search');
  if (prescSearch) {
    prescSearch.addEventListener('input', e => setPrescribeSearch(e.target.value));
  }

  // Prescription inline field edits
  document.addEventListener('input', e => {
    const el = e.target.closest('[data-presc-field]');
    if (!el) return;
    updateDraftField(el.dataset.id, el.dataset.prescField, el.value);
  });

  // Global click delegation
  document.addEventListener('click', e => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      stopGuidedTimers();
      show(navBtn.dataset.nav);
      return;
    }

    let actionEl = e.target.closest('[data-action]');
    if (!actionEl) {
      const card = e.target.closest('.workout-card');
      if (card) actionEl = card.querySelector('[data-action="open-exercise"]');
    }
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    switch (action) {
      case 'toggle-password':
        togglePasswordVisibility();
        break;
      case 'toggle-demo':
        toggleDemoAccounts();
        break;
      case 'quick-login':
        quickLogin(actionEl.dataset.email);
        break;
      case 'signup-role':
        setSignupRole(actionEl.dataset.role);
        break;
      case 'toggle-theme':
        toggleTheme();
        break;
      case 'logout':
        stopGuidedTimers();
        doLogout();
        break;
      case 'begin-training':
        beginTraining();
        break;
      case 'open-exercise':
        openExercise(actionEl.dataset.id, actionEl.dataset.origin || 'dash');
        break;
      case 'exercise-back':
        exerciseBack();
        break;
      case 'start-guided':
        startGuidedWorkout();
        break;
      case 'guided-prev':
        guidedStepNav(-1);
        break;
      case 'guided-next':
        guidedStepNav(1);
        break;
      case 'guided-sound':
        guidedToggleSound();
        break;
      case 'guided-pause':
        guidedTogglePause();
        break;
      case 'guided-complete-set':
        guidedCompleteSet();
        break;
      case 'guided-skip-rest':
        guidedSkipRest();
        break;
      case 'guided-add-rest':
        guidedAddRest(15);
        break;
      case 'guided-exit':
        exitGuidedWorkout();
        break;
      case 'open-checkin':
        openCheckin();
        break;
      case 'set-rating':
        setCheckinRating(actionEl.dataset.rating);
        break;
      case 'set-pain':
        setCheckinPain(actionEl.dataset.pain);
        break;
      case 'set-completed-all':
        setCheckinCompletedAll(actionEl.dataset.completedAll);
        break;
      case 'save-checkin':
        saveCheckin(actionEl.dataset.dest || 'auto');
        break;
      case 'open-patient':
        openPatient(actionEl.dataset.id, actionEl.dataset.origin || 'physio-list');
        break;
      case 'physio-patient-back':
        physioPatientBack();
        break;
      case 'save-physio-obs':
        savePhysioObservation();
        break;
      case 'physio-filter':
        setPhysioConditionFilter(actionEl.dataset.filter);
        break;
      case 'open-prescribe':
        openPrescribeEditor();
        break;
      case 'presc-region':
        setPrescribeRegion(actionEl.dataset.region);
        break;
      case 'presc-add':
        addExerciseToDraft(actionEl.dataset.id);
        break;
      case 'presc-remove':
        removeExerciseFromDraft(actionEl.dataset.id);
        break;
      case 'presc-save':
        savePrescriptions();
        break;
      case 'switch-patient':
        goPatient(actionEl.dataset.id);
        break;
      case 'export-json':
        exportDatabaseJSON();
        break;
      case 'reset-demo':
        resetDemoDatabase();
        break;
      case 'sobre-back':
        sobreBack();
        break;
    }
  });

  // Escape keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const current = getCurrentScreen();
    if (current === 's-guided') exitGuidedWorkout();
    else if (current === 's-physio-prescribe') show('s-physio-patient');
    else if (current === 's-exercise') exerciseBack();
    else if (current === 's-physio-patient') physioPatientBack();
    else if (current === 's-sobre') sobreBack();
    else if (current === 's-signup') show('s-login');
  });
}

function init() {
  loadInitialTheme();
  loadStorage();
  hydrateStaticIcons();
  initMobileNavs();

  registerScreen('s-login', renderLoginDemoCards);
  registerScreen('s-dash', renderPatientDashboard);
  registerScreen('s-exercicios', renderExerciciosScreen);
  registerScreen('s-guided', renderGuidedScreen);
  registerLeaveHandler('s-guided', cleanupGuidedOnLeave);
  registerScreen('s-evolucao', renderEvolution);
  registerScreen('s-perfil', renderProfileScreen);
  registerScreen('s-physio-dash', renderPhysioDashboard);
  registerScreen('s-physio-list', renderPatientList);
  registerScreen('s-physio-patient', renderPhysioPatientDetail);
  registerScreen('s-physio-prescribe', renderPrescribeScreen);
  registerScreen('s-physio-evolucao', renderPhysioEvolution);
  registerScreen('s-physio-perfil', renderPhysioProfile);

  bindEvents();
  renderLoginDemoCards();
}

document.addEventListener('DOMContentLoaded', init);
