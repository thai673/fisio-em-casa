import { store, saveStorage } from '../store.js';
import { EXERCISES, REGION_LABELS, getExerciseById } from '../data/exercises.js';
import { show } from '../router.js';
import { showToast } from './toast.js';
import { escapeHTML } from '../utils.js';
import { ICONS } from './icons.js';
import { renderExerciseThumbMarkup } from './mediaPreview.js';

let draftPrescriptions = [];
let regionFilter = 'todos';
let librarySearch = '';

export function openPrescribeEditor() {
  const p = store.state.currentPatient;
  if (!p) return;

  draftPrescriptions = (p.prescriptions || []).map(item => ({ ...item }));
  regionFilter = 'todos';
  librarySearch = '';

  const searchEl = document.getElementById('presc-search');
  if (searchEl) searchEl.value = '';

  show('s-physio-prescribe');
  renderPrescribeScreen();
}

export function setPrescribeRegion(region) {
  regionFilter = region || 'todos';
  renderPrescribeScreen();
}

export function setPrescribeSearch(query) {
  librarySearch = (query || '').trim().toLowerCase();
  renderPrescribeLibrary();
}

export function addExerciseToDraft(exerciseId) {
  if (draftPrescriptions.some(item => item.exerciseId === exerciseId)) {
    showToast('Este exercício já está na prescrição.', 'info');
    return;
  }
  const ex = getExerciseById(exerciseId);
  if (!ex) return;
  draftPrescriptions.push({
    exerciseId: ex.id,
    sets: ex.defaultSets || 3,
    reps: ex.defaultReps || '10 repetições',
    restSec: ex.restSec || 45,
    note: ''
  });
  renderPrescribeScreen();
  showToast(`"${ex.name}" adicionado.`, 'success');
}

export function removeExerciseFromDraft(exerciseId) {
  draftPrescriptions = draftPrescriptions.filter(item => item.exerciseId !== exerciseId);
  renderPrescribeScreen();
}

export function updateDraftField(exerciseId, field, value) {
  const item = draftPrescriptions.find(pr => pr.exerciseId === exerciseId);
  if (!item) return;
  if (field === 'sets') {
    item.sets = Math.max(1, Math.min(8, Number(value) || 3));
  } else if (field === 'restSec') {
    item.restSec = Math.max(10, Math.min(180, Number(value) || 45));
  } else if (field === 'reps') {
    item.reps = String(value || '').trim() || '10 repetições';
  } else if (field === 'note') {
    item.note = String(value || '').trim();
  }
}

export function savePrescriptions() {
  const p = store.state.currentPatient;
  if (!p) return;

  p.prescriptions = draftPrescriptions.map(item => ({ ...item }));
  p.exercises = p.prescriptions.map(item => item.exerciseId);
  saveStorage();
  showToast(`Prescrição de ${p.name} salva (${p.prescriptions.length} exercícios)!`, 'success');
  show('s-physio-patient');
}

export function renderPrescribeScreen() {
  const p = store.state.currentPatient;
  if (!p) return;

  const titleEl = document.getElementById('presc-patient-name');
  if (titleEl) titleEl.textContent = p.name;

  const countEl = document.getElementById('presc-count-badge');
  if (countEl) countEl.textContent = `${draftPrescriptions.length} ${draftPrescriptions.length === 1 ? 'exercício' : 'exercícios'}`;

  // Region filter pills
  const filterRow = document.getElementById('presc-region-filters');
  if (filterRow) {
    filterRow.innerHTML = Object.entries(REGION_LABELS).map(([key, label]) => `
      <button type="button" class="filter-pill ${regionFilter === key ? 'active' : ''}" data-action="presc-region" data-region="${key}" aria-pressed="${regionFilter === key}">
        ${escapeHTML(label)}
      </button>
    `).join('');
  }

  // Current prescription items
  const activeBox = document.getElementById('presc-active-list');
  if (activeBox) {
    if (draftPrescriptions.length === 0) {
      activeBox.innerHTML = `
        <div class="empty-state-box">
          <p class="empty-state-title">Prescrição vazia</p>
          <p class="empty-state-text">Adicione exercícios da biblioteca abaixo para montar a rotina do paciente.</p>
        </div>
      `;
    } else {
      activeBox.innerHTML = draftPrescriptions.map(item => {
        const ex = getExerciseById(item.exerciseId);
        if (!ex) return '';
        return `
          <div class="presc-item-card" data-presc-id="${escapeHTML(ex.id)}">
            <div class="presc-item-head">
              <div class="presc-item-identity">
                <div class="presc-thumb" aria-hidden="true">${renderExerciseThumbMarkup(ex)}</div>
                <div>
                  <div class="exname">${escapeHTML(ex.name)}</div>
                  <span class="tag tag-neutral">${escapeHTML(REGION_LABELS[ex.region] || ex.region)}</span>
                </div>
              </div>
              <button type="button" class="icon-danger-btn" data-action="presc-remove" data-id="${escapeHTML(ex.id)}" aria-label="Remover ${escapeHTML(ex.name)}">
                ${ICONS.trash}
              </button>
            </div>
            <div class="presc-fields-grid">
              <div class="field field-compact">
                <label for="psets-${escapeHTML(ex.id)}">Séries</label>
                <input type="number" id="psets-${escapeHTML(ex.id)}" min="1" max="8" value="${Number(item.sets) || 3}" data-presc-field="sets" data-id="${escapeHTML(ex.id)}">
              </div>
              <div class="field field-compact">
                <label for="preps-${escapeHTML(ex.id)}">Repetições / tempo</label>
                <input type="text" id="preps-${escapeHTML(ex.id)}" value="${escapeHTML(item.reps)}" data-presc-field="reps" data-id="${escapeHTML(ex.id)}">
              </div>
              <div class="field field-compact">
                <label for="prest-${escapeHTML(ex.id)}">Descanso (s)</label>
                <input type="number" id="prest-${escapeHTML(ex.id)}" min="10" max="180" step="5" value="${Number(item.restSec) || 45}" data-presc-field="restSec" data-id="${escapeHTML(ex.id)}">
              </div>
            </div>
            <div class="field field-last field-compact">
              <label for="pnote-${escapeHTML(ex.id)}">Observação para o paciente (opcional)</label>
              <input type="text" id="pnote-${escapeHTML(ex.id)}" value="${escapeHTML(item.note || '')}" placeholder="Ex.: usar cadeira firme, amplitude confortável..." data-presc-field="note" data-id="${escapeHTML(ex.id)}">
            </div>
          </div>
        `;
      }).join('');
    }
  }

  renderPrescribeLibrary();
}

function renderPrescribeLibrary() {
  const libBox = document.getElementById('presc-library-list');
  if (!libBox) return;

  const addedIds = new Set(draftPrescriptions.map(pr => pr.exerciseId));
  const filtered = EXERCISES.filter(ex => {
    const matchRegion = regionFilter === 'todos' || ex.region === regionFilter;
    const matchQuery = !librarySearch ||
      ex.name.toLowerCase().includes(librarySearch) ||
      (ex.patientObjective || '').toLowerCase().includes(librarySearch);
    return matchRegion && matchQuery;
  });

  if (filtered.length === 0) {
    libBox.innerHTML = '<div class="empty-state-box"><p class="empty-state-text">Nenhum exercício encontrado para esse filtro.</p></div>';
    return;
  }

  libBox.innerHTML = filtered.map(ex => {
    const isAdded = addedIds.has(ex.id);
    return `
      <div class="presc-lib-row">
        <div class="presc-thumb" aria-hidden="true">${renderExerciseThumbMarkup(ex)}</div>
        <div class="exrow-main">
          <div class="exname">${escapeHTML(ex.name)}</div>
          <div class="exsets">${escapeHTML(REGION_LABELS[ex.region] || ex.region)} · Padrão: ${escapeHTML(ex.sets)}</div>
        </div>
        ${isAdded
          ? '<span class="tag tag-green">Na rotina</span>'
          : `<button type="button" class="btn btn-secondary btn-sm btn-auto" data-action="presc-add" data-id="${escapeHTML(ex.id)}"><span class="icon-sm">${ICONS.plus}</span><span>Adicionar</span></button>`}
      </div>
    `;
  }).join('');
}
