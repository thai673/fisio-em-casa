import {
  renderThumbnailHTML,
  mountIllustrationPlayer,
  destroyIllustration,
  setIllustrationPaused
} from '../illustrations/player.js';

export function renderExerciseThumbMarkup(ex) {
  return renderThumbnailHTML(ex);
}

export function mountExerciseStage(container, ex, options = {}) {
  mountIllustrationPlayer(container, ex, options);
}

export function unmountExerciseStage(container) {
  destroyIllustration(container);
}

export function setExerciseStagePaused(container, paused) {
  setIllustrationPaused(container, paused);
}
