import { store } from './store.js';
import { ICONS } from './ui/icons.js';
import { getInitials } from './utils.js';

const screenHandlers = {};
const leaveHandlers = {};
let currentScreenId = 's-login';

export function registerScreen(id, renderFn) {
  screenHandlers[id] = renderFn;
}

export function registerLeaveHandler(id, leaveFn) {
  leaveHandlers[id] = leaveFn;
}

export function getCurrentScreen() {
  return currentScreenId;
}

export function getActiveTabId(screenId) {
  const { role, exerciseOrigin, patientOrigin } = store.state;
  if (role === 'patient') {
    if (screenId === 's-exercise' || screenId === 's-guided' || screenId === 's-checkin') {
      if (exerciseOrigin === 'exercicios') return 's-exercicios';
      if (exerciseOrigin === 'perfil') return 's-perfil';
      return 's-dash';
    }
    if (screenId === 's-sobre') return 's-perfil';
    return screenId;
  }

  if (screenId === 's-physio-patient' || screenId === 's-physio-prescribe' || screenId === 's-exercise') {
    if (patientOrigin === 'physio-dash') return 's-physio-dash';
    if (patientOrigin === 'physio-evolucao') return 's-physio-evolucao';
    return 's-physio-list';
  }
  if (screenId === 's-sobre') return 's-physio-perfil';
  return screenId;
}

export function initMobileNavs() {
  const navPatient = document.getElementById('nav-patient');
  const navPhysio = document.getElementById('nav-physio');

  if (navPatient) {
    navPatient.innerHTML = [
      ['s-dash', 'home', 'Início'],
      ['s-exercicios', 'list', 'Exercícios'],
      ['s-evolucao', 'chart', 'Evolução'],
      ['s-perfil', 'person', 'Perfil']
    ].map(([id, ic, label]) =>
      `<button type="button" class="navitem" data-nav="${id}"><span class="ic">${ICONS[ic]}</span><span>${label}</span></button>`
    ).join('');
  }

  if (navPhysio) {
    navPhysio.innerHTML = [
      ['s-physio-dash', 'home', 'Painel'],
      ['s-physio-list', 'users', 'Pacientes'],
      ['s-physio-evolucao', 'chart', 'Evolução'],
      ['s-physio-perfil', 'person', 'Perfil']
    ].map(([id, ic, label]) =>
      `<button type="button" class="navitem" data-nav="${id}"><span class="ic">${ICONS[ic]}</span><span>${label}</span></button>`
    ).join('');
  }
}

export function syncNav(id) {
  const isAuthScreen = id === 's-login' || id === 's-signup';
  const isGuidedScreen = id === 's-guided';
  const sidebar = document.getElementById('app-sidebar');
  const navPatient = document.getElementById('nav-patient');
  const navPhysio = document.getElementById('nav-physio');

  if (sidebar) {
    sidebar.classList.toggle('show-sidebar', !isAuthScreen && !isGuidedScreen);
  }

  if (isAuthScreen || isGuidedScreen) {
    if (navPatient) navPatient.hidden = true;
    if (navPhysio) navPhysio.hidden = true;
    return;
  }

  const isPatient = store.state.role === 'patient';
  if (navPatient) navPatient.hidden = !isPatient;
  if (navPhysio) navPhysio.hidden = isPatient;

  const activeTabId = getActiveTabId(id);

  const sidebarNav = document.getElementById('sidebar-nav');
  if (sidebarNav) {
    const navItems = isPatient
      ? [
          { id: 's-dash', icon: 'home', label: 'Início' },
          { id: 's-exercicios', icon: 'list', label: 'Meus exercícios' },
          { id: 's-evolucao', icon: 'chart', label: 'Minha evolução' },
          { id: 's-perfil', icon: 'person', label: 'Meu perfil' }
        ]
      : [
          { id: 's-physio-dash', icon: 'home', label: 'Painel clínico' },
          { id: 's-physio-list', icon: 'users', label: 'Pacientes' },
          { id: 's-physio-evolucao', icon: 'chart', label: 'Evolução geral' },
          { id: 's-physio-perfil', icon: 'person', label: 'Perfil profissional' }
        ];

    sidebarNav.innerHTML = navItems.map(item => `
      <button type="button" class="sidebar-nav-item ${item.id === activeTabId ? 'active' : ''}" data-nav="${item.id}" aria-current="${item.id === activeTabId ? 'page' : 'false'}">
        ${ICONS[item.icon]}
        <span>${item.label}</span>
      </button>
    `).join('');
  }

  const sbAvatar = document.getElementById('sidebar-user-avatar');
  const sbName = document.getElementById('sidebar-user-name');
  const sbRole = document.getElementById('sidebar-user-role');

  if (isPatient && store.state.currentPatient) {
    const p = store.state.currentPatient;
    if (sbAvatar) sbAvatar.textContent = getInitials(p.name, 'PC');
    if (sbName) sbName.textContent = p.name;
    if (sbRole) sbRole.textContent = p.condition;
  } else if (!isPatient) {
    if (sbAvatar) sbAvatar.textContent = getInitials(store.state.physioName, 'AR');
    if (sbName) sbName.textContent = store.state.physioName;
    if (sbRole) sbRole.textContent = 'Fisioterapeuta';
  }

  const activeBar = isPatient ? navPatient : navPhysio;
  if (activeBar && !activeBar.hidden) {
    activeBar.querySelectorAll('.navitem').forEach(btn => {
      const match = btn.dataset.nav === activeTabId;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-current', match ? 'page' : 'false');
    });
  }
}

export function show(id) {
  if (currentScreenId && currentScreenId !== id && typeof leaveHandlers[currentScreenId] === 'function') {
    leaveHandlers[currentScreenId]();
  }
  currentScreenId = id;
  document.querySelectorAll('.screen').forEach(s => {
    const isTarget = s.id === id;
    s.classList.toggle('active', isTarget);
    if (isTarget) s.scrollTop = 0;
  });

  if (typeof screenHandlers[id] === 'function') {
    screenHandlers[id]();
  }
  syncNav(id);

  // Move keyboard focus safely to the active screen's main heading when navigating
  const activeScreen = document.getElementById(id);
  const heading = activeScreen?.querySelector('h1, h2');
  if (heading && !activeScreen.contains(document.activeElement)) {
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }
}
