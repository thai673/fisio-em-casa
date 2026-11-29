import { buildDefaultPatients } from './data/patients.js';
import { DEFAULT_USERS_DB } from './data/users.js';
import { EXERCISES, getExerciseById } from './data/exercises.js';
import { showToast } from './ui/toast.js';

export const SCHEMA_VERSION = 6;
const STORAGE_KEY_META = 'fisio_em_casa_schema_v6';
const STORAGE_KEY_PATIENTS = 'fisio_em_casa_patients_v6';
const STORAGE_KEY_USERS = 'fisio_em_casa_users_v6';
const STORAGE_KEY_THEME = 'fisio_theme';

export const store = {
  patients: [],
  users: [],
  state: {
    role: 'patient',
    physioName: 'Dra. Ana Ribeiro',
    signupRole: 'patient',
    completed: {},
    currentExercise: EXERCISES[0],
    currentPrescription: null,
    rating: null,
    pain: 0,
    completedAll: 'sim',
    exerciseOrigin: 'dash',
    patientOrigin: 'physio-list',
    currentPatient: null,
    physioSearch: '',
    physioConditionFilter: 'todos'
  }
};

function normalizePatient(p) {
  if (!Array.isArray(p.prescriptions) || p.prescriptions.length === 0) {
    const ids = Array.isArray(p.exercises) ? p.exercises : [];
    p.prescriptions = ids
      .map(id => {
        const ex = getExerciseById(id);
        if (!ex) return null;
        return {
          exerciseId: id,
          sets: ex.defaultSets || 3,
          reps: ex.defaultReps || '10 repetições',
          restSec: ex.restSec || 45,
          note: ''
        };
      })
      .filter(Boolean);
  }
  p.exercises = p.prescriptions.map(pr => pr.exerciseId);
  if (!p.conditionCategory) {
    const c = (p.condition || '').toLowerCase();
    if (c.includes('lombal') || c.includes('coluna')) p.conditionCategory = 'coluna';
    else if (c.includes('ombro') || c.includes('manguito')) p.conditionCategory = 'ombro';
    else if (c.includes('equil') || c.includes('queda')) p.conditionCategory = 'equilibrio';
    else p.conditionCategory = 'joelho';
  }
  if (!Array.isArray(p.history)) p.history = [];
  if (!p.targetPerWeek) p.targetPerWeek = 3;
  return p;
}

export function saveStorage() {
  try {
    localStorage.setItem(STORAGE_KEY_META, String(SCHEMA_VERSION));
    localStorage.setItem(STORAGE_KEY_PATIENTS, JSON.stringify(store.patients));
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(store.users));
  } catch (err) {
    console.warn('Armazenamento local indisponível:', err);
  }
}

export function loadStorage() {
  try {
    const savedPatients = localStorage.getItem(STORAGE_KEY_PATIENTS);
    const savedUsers = localStorage.getItem(STORAGE_KEY_USERS);

    if (savedPatients && savedUsers) {
      store.patients = JSON.parse(savedPatients).map(normalizePatient);
      store.users = JSON.parse(savedUsers);
      return;
    }

    // Migração suave de v5, se existir
    const prevPatients = localStorage.getItem('fisio_em_casa_patients_v5');
    const prevUsers = localStorage.getItem('fisio_em_casa_users_v5');
    if (prevPatients && prevUsers) {
      store.patients = JSON.parse(prevPatients).map(normalizePatient);
      store.users = JSON.parse(prevUsers);
      saveStorage();
      return;
    }

    store.patients = buildDefaultPatients().map(normalizePatient);
    store.users = JSON.parse(JSON.stringify(DEFAULT_USERS_DB));
    saveStorage();
  } catch (err) {
    console.warn('Erro ao carregar armazenamento local:', err);
    store.patients = buildDefaultPatients().map(normalizePatient);
    store.users = JSON.parse(JSON.stringify(DEFAULT_USERS_DB));
  }
}

export function exportDatabaseJSON() {
  const data = {
    app: 'Fisio em Casa',
    schemaVersion: SCHEMA_VERSION,
    academicInfo: 'Projeto A3 - Movimento Humano / USJT',
    exportDate: new Date().toISOString(),
    patients: store.patients,
    users: store.users.map(({ email, role, patientId, nome }) => ({ email, role, patientId, nome }))
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fisio_em_casa_dados.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Backup JSON baixado com sucesso!', 'success');
}

export function resetDemoDatabase() {
  if (confirm('Deseja restaurar os dados de demonstração originais com os 5 pacientes?')) {
    store.patients = buildDefaultPatients().map(normalizePatient);
    store.users = JSON.parse(JSON.stringify(DEFAULT_USERS_DB));
    saveStorage();
    showToast('Dados de demonstração restaurados!', 'success');
    setTimeout(() => location.reload(), 350);
  }
}

export function getTheme() {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr) return attr;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(STORAGE_KEY_THEME, theme);
  } catch (e) {}
  document.querySelectorAll('[data-theme-label]').forEach(el => {
    el.textContent = theme === 'dark' ? 'Tema claro' : 'Tema escuro';
  });
}

export function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_THEME);
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved);
      return;
    }
  } catch (e) {}
  applyTheme(getTheme());
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  showToast(next === 'dark' ? 'Modo escuro ativado.' : 'Modo claro ativado.', 'info');
}
