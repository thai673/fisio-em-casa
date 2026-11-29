import { LEGACY_SVGS } from '../data/legacySvgs.js';
import { escapeHTML } from '../utils.js';

/**
 * Renderizador provisório de mídia (Fase 2).
 * Será substituído na Fase 4 pelo motor paramétrico SVG (js/illustrations/figure.js).
 */
export function renderExerciseThumbMarkup(ex) {
  if (ex.visualType === 'gif' && ex.gif) {
    return `<img class="workout-thumb-img" src="${escapeHTML(ex.gif)}" alt="" loading="lazy">`;
  }
  return `<div class="workout-thumb-svg" aria-hidden="true">${LEGACY_SVGS[ex.svgId] || ''}</div>`;
}

export function mountExerciseStage(container, ex) {
  if (!container || !ex) return;
  if (ex.visualType === 'gif' && ex.gif) {
    container.innerHTML = `<img class="ex-media-img" src="${escapeHTML(ex.gif)}" alt="Demonstração de ${escapeHTML(ex.name)}">`;
  } else {
    container.innerHTML = `<div class="ex-media-svg" role="img" aria-label="Ilustração de ${escapeHTML(ex.name)}">${LEGACY_SVGS[ex.svgId] || '<p class="empty-state-text">Ilustração indisponível.</p>'}</div>`;
  }
}
