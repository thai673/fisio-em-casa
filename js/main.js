import {
  loadInitialTheme,
  loadStorage,
  toggleTheme,
  exportDatabaseJSON,
  resetDemoDatabase
} from './store.js';
import { initMobileNavs, registerScreen, show, getCurrentScreen } from './router.js';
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
import { openCheckin, setCheckinRating, saveCheckin } from './ui/checkin.js';
import { renderEvolution } from './ui/patientEvolution.js';
import { renderProfileScreen } from './ui/patientProfile.js';
import { renderPhysioDashboard } from './ui/physioDash.js';
import {
  renderPatientList,
  openPatient,
  renderPhysioPatientDetail,
  savePhysioObservation,
  physioPatientBack
} from './ui/physioPatients.js';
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
  // Forms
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

  // Global event delegation (zero inline onclick)
  document.addEventListener('click', e => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      show(navBtn.dataset.nav);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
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
      case 'open-checkin':
        openCheckin();
        break;
      case 'set-rating':
        setCheckinRating(actionEl.dataset.rating);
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

  // Keyboard Escape for back navigation
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const current = getCurrentScreen();
    if (current === 's-exercise') exerciseBack();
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
  registerScreen('s-evolucao', renderEvolution);
  registerScreen('s-perfil', renderProfileScreen);
  registerScreen('s-physio-dash', renderPhysioDashboard);
  registerScreen('s-physio-list', renderPatientList);
  registerScreen('s-physio-patient', renderPhysioPatientDetail);
  registerScreen('s-physio-evolucao', renderPhysioEvolution);
  registerScreen('s-physio-perfil', renderPhysioProfile);

  bindEvents();
  renderLoginDemoCards();
}

document.addEventListener('DOMContentLoaded', init);
