import { renderThumbnailHTML, mountIllustrationPlayer, destroyIllustration } from '../illustrations/player.js';

export function renderExerciseThumbMarkup(ex) {
  return renderThumbnailHTML(ex);
}

export function mountExerciseStage(container, ex) {
  mountIllustrationPlayer(container, ex);
}

export function unmountExerciseStage(container) {
  destroyIllustration(container);
}
