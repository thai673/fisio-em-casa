import { store } from '../store.js';
import { escapeHTML, getPatientPrescriptions } from '../utils.js';
import { renderExerciseThumbMarkup } from './mediaPreview.js';

export function renderExerciciosScreen() {
  const p = store.state.currentPatient;
  const box = document.getElementById('exlist-full');
  if (!box) return;

  const mine = getPatientPrescriptions(p);
  if (mine.length === 0) {
    box.innerHTML = `
      <div class="empty-state-box">
        <p class="empty-state-title">Nenhum exercício na sua lista</p>
        <p class="empty-state-text">Converse com seu fisioterapeuta para montar sua prescrição personalizada.</p>
      </div>
    `;
    return;
  }

  box.innerHTML = `
    <div class="workout-grid">
      ${mine.map(ex => {
        const done = Boolean(store.state.completed[ex.id]);
        const tagClass = done ? 'tag-green' : 'tag-neutral';
        const tagText = done ? 'Concluído' : 'Pendente';
        const desc = ex.patientObjective || ex.objective || '';

        return `
          <article class="workout-card">
            <div class="workout-thumb">
              ${renderExerciseThumbMarkup(ex)}
              <span class="workout-badge tag ${tagClass}">${tagText}</span>
            </div>
            <div class="workout-info">
              <h3 class="workout-title">${escapeHTML(ex.name)}</h3>
              <p class="workout-desc">${escapeHTML(desc)}</p>
              <div class="workout-meta">
                <span>${escapeHTML(ex.setsLabel)}</span>
                <span>${escapeHTML(ex.time)}</span>
              </div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm workout-card-btn" data-action="open-exercise" data-id="${escapeHTML(ex.id)}" data-origin="exercicios">
              ${done ? 'Ver instruções' : 'Abrir exercício →'}
            </button>
          </article>
        `;
      }).join('')}
    </div>
  `;
}
