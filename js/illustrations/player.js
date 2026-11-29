import { easeInOutCubic, renderSceneInner, renderStaticSVG, renderReducedMotionPair } from './figure.js';
import { ICONS } from '../ui/icons.js';
import { escapeHTML } from '../utils.js';

const activePlayers = new WeakMap();
let forceReducedPreview = false;

export function setForceReducedPreview(enabled) {
  forceReducedPreview = Boolean(enabled);
}

function prefersReducedMotion() {
  if (forceReducedPreview) return true;
  return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

/**
 * Calcula (progress, effort, phaseText) para o tempo decorrido (em ms).
 * Dinâmicos: loop exato de 3,0 s (1,2 s ida, 0,3 s pausa, 1,2 s volta, 0,3 s pausa).
 * Isometrias: 1,0 s subida, 2,0 s segurando (com texto "Segure Xs"), 0,6 s relaxa.
 */
function sampleTimeline(illus, elapsedMs) {
  const labels = illus.phaseLabels || ['Execute devagar', 'Mantenha', 'Volte devagar'];

  if (illus.isometricHold) {
    const cycle = 3600;
    const t = elapsedMs % cycle;
    if (t < 1000) {
      const p = easeInOutCubic(t / 1000);
      return { progress: p, effort: p, phaseText: labels[0] || 'Contraia suavemente' };
    }
    if (t < 3000) {
      const pulse = 0.8 + 0.2 * Math.sin(((t - 1000) / 2000) * Math.PI * 3);
      return { progress: 1, effort: pulse, phaseText: `${illus.isometricHold} · ${labels[1] || 'Mantenha firme'}` };
    }
    const p = 1 - easeInOutCubic((t - 3000) / 600);
    return { progress: p, effort: p * 0.5, phaseText: labels[2] || 'Relaxe devagar' };
  }

  const cycle = 3000;
  const t = elapsedMs % cycle;
  if (t < 1200) {
    const p = easeInOutCubic(t / 1200);
    return { progress: p, effort: p, phaseText: labels[0] || 'Suba devagar' };
  }
  if (t < 1500) {
    return { progress: 1, effort: 1, phaseText: labels[1] || 'Segure no topo' };
  }
  if (t < 2700) {
    const p = 1 - easeInOutCubic((t - 1500) / 1200);
    return { progress: p, effort: p * 0.75, phaseText: labels[2] || 'Desça devagar' };
  }
  return { progress: 0, effort: 0.1, phaseText: labels[3] || 'Respire e prepare' };
}

export function destroyIllustration(container) {
  const prev = activePlayers.get(container);
  if (prev) {
    prev.destroy();
    activePlayers.delete(container);
  }
}

/**
 * Miniatura estática (pose do meio, sem animar, para economizar CPU nos cards)
 */
export function renderThumbnailHTML(ex) {
  return `<div class="param-thumb-wrap">${renderStaticSVG(ex, 0.78, 0.65)}</div>`;
}

/**
 * Monta o player completo (SVG + controles idênticos: Pausar, 0,5×/1× e fase em texto HTML)
 * Usa IntersectionObserver para animar apenas o que está visível na tela.
 */
export function mountIllustrationPlayer(container, ex) {
  if (!container || !ex || !ex.illustration) return;
  destroyIllustration(container);

  const illus = ex.illustration;

  if (prefersReducedMotion()) {
    container.innerHTML = `
      <div class="illus-player illus-player-reduced">
        ${renderReducedMotionPair(ex)}
        <p class="illus-phase-label">Animação pausada (preferência de movimento reduzido)</p>
      </div>
    `;
    return;
  }

  const ariaLabel = ex.ariaDescription || `Demonstração animada do exercício ${ex.name}`;

  container.innerHTML = `
    <div class="illus-player">
      <div class="illus-canvas">
        <svg class="param-figure-svg" viewBox="0 0 320 240" role="img" aria-label="${escapeHTML(ariaLabel)}"></svg>
      </div>
      <div class="illus-controls">
        <button type="button" class="illus-ctrl-btn" data-illus-toggle aria-label="Pausar demonstração" aria-pressed="false">
          <span class="icon-sm">${ICONS.pause}</span>
          <span data-illus-toggle-lbl>Pausar</span>
        </button>
        <span class="illus-phase-label" data-illus-phase>${escapeHTML((illus.phaseLabels && illus.phaseLabels[0]) || 'Execute devagar')}</span>
        <button type="button" class="illus-ctrl-btn" data-illus-speed aria-label="Alternar velocidade para 0,5x">1×</button>
      </div>
    </div>
  `;

  const svgEl = container.querySelector('svg');
  const toggleBtn = container.querySelector('[data-illus-toggle]');
  const toggleLbl = container.querySelector('[data-illus-toggle-lbl]');
  const speedBtn = container.querySelector('[data-illus-speed]');
  const phaseEl = container.querySelector('[data-illus-phase]');

  let isPaused = false;
  let isVisible = true;
  let speed = 1;
  let elapsed = 0;
  let lastTs = null;
  let rafId = null;
  let lastPhase = '';

  function drawFrame() {
    const sample = sampleTimeline(illus, elapsed);
    svgEl.innerHTML = renderSceneInner(illus, sample.progress, sample.effort);
    if (sample.phaseText !== lastPhase && phaseEl) {
      phaseEl.textContent = sample.phaseText;
      lastPhase = sample.phaseText;
    }
  }

  function tick(ts) {
    if (lastTs === null) lastTs = ts;
    const dt = Math.min(80, ts - lastTs);
    lastTs = ts;

    if (!isPaused && isVisible) {
      elapsed += dt * speed;
      drawFrame();
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
      lastTs = null;
    }
  }

  function ensureRunning() {
    if (!isPaused && isVisible && !rafId) {
      lastTs = null;
      rafId = requestAnimationFrame(tick);
    }
  }

  toggleBtn.addEventListener('click', () => {
    isPaused = !isPaused;
    toggleBtn.setAttribute('aria-pressed', String(isPaused));
    toggleBtn.setAttribute('aria-label', isPaused ? 'Reproduzir demonstração' : 'Pausar demonstração');
    const iconSpan = toggleBtn.querySelector('.icon-sm');
    if (iconSpan) iconSpan.innerHTML = isPaused ? ICONS.play : ICONS.pause;
    if (toggleLbl) toggleLbl.textContent = isPaused ? 'Reproduzir' : 'Pausar';
    if (!isPaused) ensureRunning();
  });

  speedBtn.addEventListener('click', () => {
    speed = speed === 1 ? 0.5 : 1;
    speedBtn.textContent = speed === 1 ? '1×' : '0,5×';
    speedBtn.setAttribute('aria-label', speed === 1 ? 'Diminuir velocidade para 0,5x' : 'Restaurar velocidade normal 1x');
  });

  let observer = null;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      const entry = entries[0];
      isVisible = Boolean(entry && entry.isIntersecting);
      if (isVisible) ensureRunning();
    }, { threshold: 0.1 });
    observer.observe(container);
  }

  drawFrame();
  ensureRunning();

  activePlayers.set(container, {
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    }
  });
}
