import { store, saveStorage } from '../store.js';
import { show } from '../router.js';
import { showToast } from './toast.js';
import { ICONS } from './icons.js';
import { escapeHTML, getInitials, getPatientPrescriptions } from '../utils.js';

export function renderLoginDemoCards() {
  const demoChips = document.getElementById('demo-chips');
  if (!demoChips) return;

  demoChips.innerHTML = store.users.map(u => {
    const pMatch = store.patients.find(p => p.id === u.patientId);
    if (u.role === 'physio') {
      return `
        <button type="button" class="demo-user-card physio-chip" data-action="quick-login" data-email="${escapeHTML(u.email)}">
          <span class="demo-user-name physio-name">${escapeHTML(u.nome)}</span>
          <span class="demo-user-meta">Acesso profissional · Fisioterapeuta</span>
        </button>
      `;
    }
    const count = pMatch ? getPatientPrescriptions(pMatch).length : 0;
    return `
      <button type="button" class="demo-user-card" data-action="quick-login" data-email="${escapeHTML(u.email)}">
        <span class="demo-user-header">
          <span class="demo-user-name">${escapeHTML(pMatch ? pMatch.name : u.email)}</span>
          <span class="tag tag-teal">${count} exercícios</span>
        </span>
        <span class="demo-user-condition">${escapeHTML(pMatch ? pMatch.condition : 'Paciente')}</span>
      </button>
    `;
  }).join('');
}

export function togglePasswordVisibility() {
  const pwdInput = document.getElementById('login-senha');
  const btn = document.getElementById('btn-toggle-password');
  if (!pwdInput || !btn) return;

  const isPassword = pwdInput.type === 'password';
  pwdInput.type = isPassword ? 'text' : 'password';
  btn.setAttribute('aria-pressed', String(isPassword));
  btn.setAttribute('aria-label', isPassword ? 'Ocultar senha' : 'Mostrar senha');
  btn.innerHTML = isPassword ? ICONS.eyeOff : ICONS.eye;
}

export function toggleDemoAccounts() {
  const accordion = document.getElementById('demo-accordion');
  const btn = document.getElementById('btn-demo-toggle');
  if (!accordion || !btn) return;

  const willOpen = accordion.hidden;
  accordion.hidden = !willOpen;
  btn.setAttribute('aria-expanded', String(willOpen));
  btn.classList.toggle('is-open', willOpen);
}

function setFieldError(inputId, errorId, msg) {
  const input = document.getElementById(inputId);
  const err = document.getElementById(errorId);
  if (input) {
    if (msg) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }
  if (err) {
    err.textContent = msg || '';
    err.hidden = !msg;
  }
}

export function setSignupRole(role) {
  store.state.signupRole = role;
  const btnP = document.getElementById('signup-role-patient');
  const btnF = document.getElementById('signup-role-physio');
  if (btnP) {
    btnP.classList.toggle('active', role === 'patient');
    btnP.setAttribute('aria-checked', String(role === 'patient'));
  }
  if (btnF) {
    btnF.classList.toggle('active', role === 'physio');
    btnF.setAttribute('aria-checked', String(role === 'physio'));
  }
}

export function doLogin() {
  const emailEl = document.getElementById('login-email');
  const senhaEl = document.getElementById('login-senha');
  const err = document.getElementById('login-error');

  const email = (emailEl?.value || '').trim().toLowerCase();
  const senha = senhaEl?.value || '';

  setFieldError('login-email', 'err-login-email', '');
  setFieldError('login-senha', 'err-login-senha', '');
  if (err) {
    err.textContent = '';
    err.hidden = true;
  }

  let hasError = false;
  if (!email) {
    setFieldError('login-email', 'err-login-email', 'Digite seu e-mail de acesso.');
    hasError = true;
  }
  if (!senha) {
    setFieldError('login-senha', 'err-login-senha', 'Digite sua senha.');
    hasError = true;
  }
  if (hasError) return;

  const user = store.users.find(u => u.email.toLowerCase() === email);
  if (!user || user.pass !== senha) {
    if (err) {
      err.textContent = 'E-mail ou senha inválidos. Verifique os dados ou use uma conta de demonstração.';
      err.hidden = false;
    }
    return;
  }

  if (user.role === 'physio') {
    goPhysio(user.nome);
  } else {
    goPatient(user.patientId);
  }
  showToast('Bem-vindo(a) ao Fisio em Casa!', 'success');
}

export function quickLogin(email) {
  const user = store.users.find(u => u.email === email);
  if (!user) return;
  const emailEl = document.getElementById('login-email');
  const senhaEl = document.getElementById('login-senha');
  if (emailEl) emailEl.value = user.email;
  if (senhaEl) senhaEl.value = user.pass;
  if (user.role === 'physio') {
    goPhysio(user.nome);
  } else {
    goPatient(user.patientId);
  }
  showToast(`Acesso rápido: ${user.role === 'physio' ? user.nome : 'perfil de demonstração'}.`, 'info');
}

export function doSignup() {
  const nome = (document.getElementById('signup-nome')?.value || '').trim();
  const email = (document.getElementById('signup-email')?.value || '').trim().toLowerCase();
  const senha = document.getElementById('signup-senha')?.value || '';

  setFieldError('signup-nome', 'err-signup-nome', '');
  setFieldError('signup-email', 'err-signup-email', '');
  setFieldError('signup-senha', 'err-signup-senha', '');

  let hasError = false;
  if (nome.length < 2) {
    setFieldError('signup-nome', 'err-signup-nome', 'Informe seu nome completo (mínimo 2 caracteres).');
    hasError = true;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setFieldError('signup-email', 'err-signup-email', 'Digite um endereço de e-mail válido.');
    hasError = true;
  } else if (store.users.some(u => u.email.toLowerCase() === email)) {
    setFieldError('signup-email', 'err-signup-email', 'Este e-mail já está cadastrado.');
    hasError = true;
  }
  if (senha.length < 4) {
    setFieldError('signup-senha', 'err-signup-senha', 'A senha deve ter pelo menos 4 caracteres.');
    hasError = true;
  }

  if (hasError) return;

  if (store.state.signupRole === 'physio') {
    store.users.push({ email, pass: senha, role: 'physio', nome });
    saveStorage();
    renderLoginDemoCards();
    goPhysio(nome);
    showToast('Conta profissional criada com sucesso!', 'success');
    return;
  }

  const id = 'novo-' + Date.now();
  const novo = {
    id,
    name: nome,
    condition: 'Em avaliação inicial',
    conditionCategory: 'joelho',
    objective: 'Aguardando avaliação com o fisioterapeuta.',
    guidelines: 'Aguardando definição da rotina de exercícios pelo fisioterapeuta.',
    exercises: [],
    prescriptions: [],
    targetPerWeek: 3,
    obs: '',
    history: []
  };

  store.patients.push(novo);
  store.users.push({ email, pass: senha, role: 'patient', patientId: id });
  saveStorage();
  renderLoginDemoCards();
  goPatient(id);
  showToast('Cadastro realizado com sucesso!', 'success');
}

export function goPatient(patientId) {
  store.state.role = 'patient';
  store.state.completed = {};
  const p = store.patients.find(pt => pt.id === patientId) || store.patients[0];
  store.state.currentPatient = p;

  const avatarBtn = document.getElementById('dash-avatar-btn');
  if (avatarBtn) avatarBtn.textContent = getInitials(p.name, 'PC');

  show('s-dash');
}

export function goPhysio(nome) {
  store.state.role = 'physio';
  store.state.physioName = nome || 'Dra. Ana Ribeiro';
  store.state.currentPatient = null;
  show('s-physio-dash');
}

export function doLogout() {
  store.state.currentPatient = null;
  store.state.completed = {};
  show('s-login');
  showToast('Sessão encerrada com segurança.', 'info');
}
