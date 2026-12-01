import { store } from '../store.js';
import { show } from '../router.js';
import { escapeHTML, getInitials, getPatientPrescriptions, parseMinutes } from '../utils.js';
import { renderExerciseThumbMarkup } from './mediaPreview.js';
import { prepareExerciseState } from './exerciseDetail.js';
import { startGuidedWorkout } from './guidedWorkout.js';

export function renderPatientDashboard() {
  const p = store.state.currentPatient;
  if (!p) return;

  const mine = getPatientPrescriptions(p);
  const list = document.getElementById('dash-exlist');
  const startBtn = document.getElementById('dash-start-btn');

  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Bom dia' : (hour < 18 ? 'Boa tarde' : 'Boa noite');

  const timeEl = document.getElementById('dash-greeting-time');
  if (timeEl) timeEl.textContent = timeGreeting;

  const greetEl = document.getElementById('dash-greeting');
  if (greetEl) greetEl.textContent = `Olá, ${p.name.split(' ')[0]}`;

  const condEl = document.getElementById('dash-condition');
  if (condEl) condEl.textContent = p.condition;

  const avEl = document.getElementById('dash-avatar-btn');
  if (avEl) avEl.textContent = getInitials(p.name, 'PC');

  const goalEl = document.getElementById('dash-goal');
  if (goalEl) goalEl.textContent = p.objective || 'Melhorar a mobilidade e fortalecer a musculatura com segurança.';

  const totalMin = mine.reduce((sum, ex) => sum + parseMinutes(ex), 0);
  const totalTimeEl = document.getElementById('dash-total-time');
  if (totalTimeEl) totalTimeEl.textContent = `≈ ${totalMin} min no total`;

  const fillEl = document.getElementById('dash-progress-fill');
  const txtEl = document.getElementById('dash-progress-txt');
  const pctEl = document.getElementById('dash-progress-pct');

  if (!list) return;

  if (mine.length === 0) {
    list.innerHTML = `
      <div class="empty-state-box">
        <p class="empty-state-title">Nenhum exercício prescrito ainda</p>
        <p class="empty-state-text">Assim que o fisioterapeuta montar sua rotina, seus exercícios aparecerão aqui.</p>
      </div>
    `;
    if (startBtn) startBtn.hidden = true;
    if (fillEl) fillEl.style.width = '0%';
    if (txtEl) txtEl.textContent = '0 de 0 concluídos';
    if (pctEl) pctEl.textContent = '0%';
    return;
  }

  if (startBtn) startBtn.hidden = false;

  const doneCount = mine.filter(ex => store.state.completed[ex.id]).length;
  const pctValue = Math.round((doneCount / mine.length) * 100);
  if (fillEl) fillEl.style.width = `${pctValue}%`;
  if (txtEl) txtEl.textContent = `${doneCount} de ${mine.length} concluídos`;
  if (pctEl) pctEl.textContent = `${pctValue}%`;

  const nextEx = mine.find(ex => !store.state.completed[ex.id]);
  const nextLabel = document.getElementById('dash-next-label');
  if (nextLabel) {
    nextLabel.textContent = nextEx
      ? `Próximo: ${nextEx.name} · ${nextEx.setsLabel}`
      : 'Todos os exercícios de hoje foram concluídos!';
  }

  if (startBtn) {
    startBtn.textContent = doneCount === 0
      ? 'Começar treino de hoje →'
      : (doneCount < mine.length ? 'Continuar treino →' : 'Ver minha evolução →');
  }

  list.innerHTML = `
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
            <button type="button" class="btn btn-secondary btn-sm workout-card-btn" data-action="open-exercise" data-id="${escapeHTML(ex.id)}" data-origin="dash">
              ${done ? 'Ver exercício novamente' : 'Iniciar exercício →'}
            </button>
          </article>
        `;
      }).join('')}
    </div>
  `;
}

export function beginTraining() {
  const p = store.state.currentPatient;
  if (!p) return;
  const mine = getPatientPrescriptions(p);
  const next = mine.find(ex => !store.state.completed[ex.id]);
  if (next) {
    prepareExerciseState(next.id, 'dash');
    startGuidedWorkout('s-dash');
  } else {
    show('s-evolucao');
  }
}
