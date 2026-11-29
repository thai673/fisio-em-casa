import { store } from '../store.js';
import { escapeHTML, getInitials, getPatientPrescriptions } from '../utils.js';

export function renderProfileScreen() {
  const p = store.state.currentPatient;
  if (!p) return;

  const setTxt = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.textContent = v;
  };

  setTxt('perfil-nome', p.name);
  setTxt('perfil-tipo', `Paciente · ${p.condition}`);
  setTxt('perfil-avatar', getInitials(p.name, 'PC'));
  setTxt('perfil-objetivo', p.objective || 'Fortalecimento e mobilidade articular orientada.');
  setTxt('perfil-orientacoes', p.guidelines || 'Seguir as orientações de frequência e postura do fisioterapeuta.');

  const exListEl = document.getElementById('perfil-exlist');
  if (exListEl) {
    const mine = getPatientPrescriptions(p);
    exListEl.innerHTML = mine.length
      ? mine.map(ex => `
          <button type="button" class="exrow" data-action="open-exercise" data-id="${escapeHTML(ex.id)}" data-origin="perfil">
            <span class="exrow-main">
              <span class="exname">${escapeHTML(ex.name)}</span>
              <span class="exsets">${escapeHTML(ex.setsLabel)} · ${escapeHTML(ex.time)}</span>
            </span>
            <span class="tag tag-teal">Abrir →</span>
          </button>
        `).join('')
      : '<div class="empty-state-box"><p class="empty-state-text">Nenhum exercício prescrito ainda.</p></div>';
  }

  const chipsEl = document.getElementById('perfil-patient-chips');
  if (chipsEl) {
    chipsEl.innerHTML = store.patients.map(pt => `
      <button type="button" class="btn btn-sm ${pt.id === p.id ? 'btn-primary' : 'btn-secondary'} chip-auto" data-action="switch-patient" data-id="${escapeHTML(pt.id)}">
        ${escapeHTML(pt.name)} (${escapeHTML(pt.condition.split('(')[0].trim())})
      </button>
    `).join('');
  }
}
