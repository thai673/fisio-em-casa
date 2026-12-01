/**
 * Motor de Ilustração Paramétrica em SVG — Fisio em Casa
 * Personagem articulado único (flat, sem contorno preto, cores por tokens CSS).
 * viewBox fixo: 0 0 320 240 · Linha do chão fixa: y = 210.
 */

const DEG = Math.PI / 180;

// Dimensões fixas do personagem (mesma escala em todos os 20 exercícios)
const DIM = {
  groundY: 210,
  headR: 17,
  neckLen: 12,
  torsoLen: 54,
  torsoW: 26,
  limbW: 16,
  armW: 14,
  thighLen: 42,
  shinLen: 40,
  upperArmLen: 30,
  forearmLen: 26,
  footLen: 16
};

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function lerpAngle(a, b, t) {
  let diff = ((b - a + 540) % 360) - 180;
  return a + diff * t;
}

function pt(x, y, len, deg) {
  const rad = deg * DEG;
  return { x: x + Math.cos(rad) * len, y: y + Math.sin(rad) * len };
}

function f(n) {
  return Number(n).toFixed(1);
}

/**
 * Interpola poses (suporta 2 ou mais keyframes)
 */
export function interpolatePose(keyframes, t) {
  if (!keyframes || keyframes.length === 0) return {};
  if (keyframes.length === 1) return { ...keyframes[0] };

  const clamped = Math.max(0, Math.min(1, t));
  const segCount = keyframes.length - 1;
  const scaled = clamped * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;

  const a = keyframes[idx];
  const b = keyframes[idx + 1];
  const out = {};

  const angleKeys = new Set([
    'torso', 'headTilt',
    'hipL', 'kneeL', 'footL', 'hipR', 'kneeR', 'footR',
    'armL', 'elbowL', 'armR', 'elbowR'
  ]);

  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) {
    const va = a[k] ?? b[k];
    const vb = b[k] ?? a[k];
    if (typeof va === 'number' && typeof vb === 'number') {
      out[k] = angleKeys.has(k) ? lerpAngle(va, vb, localT) : lerp(va, vb, localT);
    } else {
      out[k] = localT < 0.5 ? va : vb;
    }
  }
  return out;
}

/**
 * Equipamentos domésticos (apenas objetos comuns de casa, estilo flat neutro)
 */
function renderBackgroundProps(props, pose, joints) {
  if (!Array.isArray(props) || props.length === 0) return '';
  const parts = [];

  if (props.includes('mat')) {
    parts.push(`<rect x="44" y="203" width="232" height="7" rx="3.5" fill="var(--fig-prop)"/>`);
  }

  if (props.includes('chair')) {
    // Cadeira simples de jantar voltada para a direita (assento y=164)
    parts.push(`
      <g class="illus-prop">
        <rect x="96" y="100" width="10" height="110" rx="5" fill="var(--fig-prop-dark)"/>
        <rect x="96" y="162" width="60" height="10" rx="5" fill="var(--fig-prop)"/>
        <rect x="144" y="168" width="9" height="42" rx="4.5" fill="var(--fig-prop-dark)"/>
        <line x1="104" y1="190" x2="146" y2="190" stroke="var(--fig-prop-dark)" stroke-width="5" stroke-linecap="round"/>
      </g>
    `);
  }

  if (props.includes('chair_support_right')) {
    // Mesma cadeira doméstica dos exercícios 3 e 5 posicionada à frente para apoio (encosto x=200)
    parts.push(`
      <g class="illus-prop">
        <rect x="200" y="100" width="10" height="110" rx="5" fill="var(--fig-prop-dark)"/>
        <rect x="200" y="162" width="60" height="10" rx="5" fill="var(--fig-prop)"/>
        <rect x="248" y="168" width="9" height="42" rx="4.5" fill="var(--fig-prop-dark)"/>
        <line x1="208" y1="190" x2="250" y2="190" stroke="var(--fig-prop-dark)" stroke-width="5" stroke-linecap="round"/>
      </g>
    `);
  }

  if (props.includes('table')) {
    // Mesa doméstica à direita (tampo y=140) para Codman com tronco inclinado ~70°
    parts.push(`
      <g class="illus-prop">
        <rect x="198" y="140" width="76" height="10" rx="5" fill="var(--fig-prop)"/>
        <rect x="206" y="148" width="9" height="62" rx="4.5" fill="var(--fig-prop-dark)"/>
        <rect x="260" y="148" width="9" height="62" rx="4.5" fill="var(--fig-prop-dark)"/>
      </g>
    `);
  }

  if (props.includes('pendulum_arc') && joints.shoulder) {
    // Arco discreto indicando oscilação pendular ±15° sob a mão livre
    const r = 68;
    const a1 = pt(joints.shoulder.x, joints.shoulder.y, r, 108);
    const a2 = pt(joints.shoulder.x, joints.shoulder.y, r, 72);
    parts.push(`
      <g class="illus-prop" opacity="0.65">
        <path d="M ${f(a1.x)} ${f(a1.y)} A ${r} ${r} 0 0 0 ${f(a2.x)} ${f(a2.y)}" fill="none" stroke="var(--fig-muscle)" stroke-width="2" stroke-dasharray="4 3" stroke-linecap="round"/>
        <polyline points="${f(a1.x + 5)},${f(a1.y - 3)} ${f(a1.x)},${f(a1.y)} ${f(a1.x + 4)},${f(a1.y + 4)}" fill="none" stroke="var(--fig-muscle)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <polyline points="${f(a2.x - 5)},${f(a2.y - 3)} ${f(a2.x)},${f(a2.y)} ${f(a2.x - 4)},${f(a2.y + 4)}" fill="none" stroke="var(--fig-muscle)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    `);
  }

  if (props.includes('step')) {
    // Degrau baixo de escada doméstica (~10-12 cm, y=192..210)
    parts.push(`
      <g class="illus-prop">
        <rect x="166" y="192" width="76" height="18" rx="5" fill="var(--fig-prop)"/>
        <rect x="166" y="192" width="76" height="6" rx="3" fill="var(--fig-prop-dark)"/>
      </g>
    `);
  }

  if (props.includes('door_band')) {
    // Batente e maçaneta da porta doméstica à esquerda (x=54)
    parts.push(`
      <g class="illus-prop">
        <rect x="44" y="42" width="12" height="168" rx="4" fill="var(--fig-prop)"/>
        <circle cx="58" cy="112" r="5" fill="var(--fig-prop-dark)"/>
      </g>
    `);
  }

  return parts.join('');
}

function renderForegroundProps(props, pose, joints) {
  if (!Array.isArray(props) || props.length === 0) return '';
  const parts = [];

  if (props.includes('towel_knee')) {
    const press = pose.towelPress || 0;
    const rx = 12 + press * 0.6;
    const ry = 7 - press * 0.7;
    parts.push(`<ellipse cx="198" cy="${f(202 - ry + 2)}" rx="${f(rx)}" ry="${f(ry)}" fill="var(--fig-prop-dark)"/>`);
  }

  if (props.includes('towel_elbow') && joints.elbowR) {
    parts.push(`<rect x="${f(joints.elbowR.x - 11)}" y="${f(joints.elbowR.y - 16)}" width="11" height="17" rx="5.5" fill="var(--bg-surface)" stroke="var(--fig-prop-dark)" stroke-width="1.5"/>`);
  }

  if (props.includes('door_band') && joints.handR) {
    parts.push(`
      <line x1="58" y1="112" x2="${f(joints.handR.x)}" y2="${f(joints.handR.y)}" stroke="var(--fig-muscle)" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
    `);
  }

  if (props.includes('stick') && joints.handR) {
    parts.push(`
      <line x1="${f(joints.handR.x - 22)}" y1="${f(joints.handR.y - 10)}" x2="${f(joints.handR.x + 22)}" y2="${f(joints.handR.y + 10)}" stroke="var(--fig-prop-dark)" stroke-width="5.5" stroke-linecap="round"/>
    `);
  }

  return parts.join('');
}

/**
 * Destaque pulsante do músculo-alvo (cor coral --fig-muscle) sincronizado com esforço
 */
function renderMuscleHighlightSide(targetMuscle, joints, effort) {
  if (!targetMuscle || effort <= 0.05) return '';
  const op = (0.2 + effort * 0.62).toFixed(2);
  const { hip, shoulder, kneeR, ankleR, elbowR } = joints;

  const segGlow = (a, b, w = 10, offset = 0) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * offset;
    const ny = (dx / len) * offset;
    const p1x = lerp(a.x, b.x, 0.2) + nx;
    const p1y = lerp(a.y, b.y, 0.2) + ny;
    const p2x = lerp(a.x, b.x, 0.78) + nx;
    const p2y = lerp(a.y, b.y, 0.78) + ny;
    return `<line x1="${f(p1x)}" y1="${f(p1y)}" x2="${f(p2x)}" y2="${f(p2y)}" stroke="var(--fig-muscle)" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  };

  switch (targetMuscle) {
    case 'quadriceps':
      return segGlow(hip, kneeR, 9, -4);
    case 'hamstrings_knee':
      return segGlow(hip, kneeR, 8, 4) + `<circle cx="${f(kneeR.x)}" cy="${f(kneeR.y)}" r="7" fill="var(--fig-muscle)" opacity="${op}"/>`;
    case 'glutes':
      return `<circle cx="${f(hip.x - 2)}" cy="${f(hip.y + 2)}" r="12" fill="var(--fig-muscle)" opacity="${op}"/>`;
    case 'core': {
      const mx = lerp(hip.x, shoulder.x, 0.42);
      const my = lerp(hip.y, shoulder.y, 0.42);
      return `<ellipse cx="${f(mx)}" cy="${f(my)}" rx="14" ry="8" fill="var(--fig-muscle)" opacity="${op}"/>`;
    }
    case 'spine':
      return segGlow(hip, shoulder, 9, -6);
    case 'calves':
      return segGlow(kneeR, ankleR, 8, 4);
    case 'rotator_cuff':
    case 'shoulder':
      return `<circle cx="${f(shoulder.x)}" cy="${f(shoulder.y)}" r="11" fill="var(--fig-muscle)" opacity="${op}"/>` + segGlow(shoulder, elbowR, 7, -3);
    case 'back_lats':
      return segGlow(shoulder, hip, 10, 5);
    default:
      return '';
  }
}

/**
 * VISTA LATERAL (padrão biomecânico para plano sagital)
 */
function renderSideFigure(pose, props, targetMuscle, effort) {
  const px = pose.px ?? 160;
  const py = pose.py ?? 120;
  const torsoAngle = pose.torso ?? -90;
  const spineCurve = pose.spineCurve ?? 0;
  const headTilt = pose.headTilt ?? 0;

  const hip = { x: px, y: py };
  const shoulder = pt(px, py, DIM.torsoLen, torsoAngle);

  // Cabeça alinhada ao eixo do tronco + inclinação opcional
  const neckAng = torsoAngle + headTilt;
  const head = pt(shoulder.x, shoulder.y, DIM.neckLen + DIM.headR - 2, neckAng);

  // Lado distante (L) e lado próximo (R)
  const kneeL = pt(px, py, DIM.thighLen, pose.hipL ?? 90);
  const ankleL = pt(kneeL.x, kneeL.y, DIM.shinLen, pose.kneeL ?? 90);
  const footL = pt(ankleL.x, ankleL.y, DIM.footLen, pose.footL ?? 0);

  const kneeR = pt(px, py, DIM.thighLen, pose.hipR ?? 90);
  const ankleR = pt(kneeR.x, kneeR.y, DIM.shinLen, pose.kneeR ?? 90);
  const footR = pt(ankleR.x, ankleR.y, DIM.footLen, pose.footR ?? 0);

  const elbowL = pt(shoulder.x, shoulder.y, DIM.upperArmLen, pose.armL ?? 90);
  const handL = pt(elbowL.x, elbowL.y, DIM.forearmLen, pose.elbowL ?? 90);

  const elbowR = pt(shoulder.x, shoulder.y, DIM.upperArmLen, pose.armR ?? 90);
  const handR = pt(elbowR.x, elbowR.y, DIM.forearmLen, pose.elbowR ?? 90);

  const joints = { hip, shoulder, head, kneeL, ankleL, footL, kneeR, ankleR, footR, elbowL, handL, elbowR, handR };

  // Curva do tronco (reta ou suavemente curvada para gato-vaca / mobilidade pélvica)
  const midX = (hip.x + shoulder.x) / 2;
  const midY = (hip.y + shoulder.y) / 2;
  const dx = shoulder.x - hip.x;
  const dy = shoulder.y - hip.y;
  const len = Math.hypot(dx, dy) || 1;
  const ctrlX = midX + (-dy / len) * spineCurve;
  const ctrlY = midY + (dx / len) * spineCurve;

  const torsoPath = `M ${f(hip.x)} ${f(hip.y)} Q ${f(ctrlX)} ${f(ctrlY)} ${f(shoulder.x)} ${f(shoulder.y)}`;
  const bgProps = renderBackgroundProps(props, pose, joints);
  const fgProps = renderForegroundProps(props, pose, joints);
  const muscle = renderMuscleHighlightSide(targetMuscle, joints, effort);

  const farShoeOpacity = pose.solidFarLeg ? '1' : '0.65';

  return `
    ${bgProps}
    <!-- Lado distante (tom mais claro para profundidade) -->
    <g class="fig-far">
      <line x1="${f(hip.x)}" y1="${f(hip.y)}" x2="${f(kneeL.x)}" y2="${f(kneeL.y)}" stroke="var(--fig-pants-far)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <line x1="${f(kneeL.x)}" y1="${f(kneeL.y)}" x2="${f(ankleL.x)}" y2="${f(ankleL.y)}" stroke="var(--fig-pants-far)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <line x1="${f(ankleL.x)}" y1="${f(ankleL.y)}" x2="${f(footL.x)}" y2="${f(footL.y)}" stroke="var(--fig-shoe)" stroke-width="11" stroke-linecap="round" opacity="${farShoeOpacity}"/>
      <line x1="${f(shoulder.x)}" y1="${f(shoulder.y)}" x2="${f(elbowL.x)}" y2="${f(elbowL.y)}" stroke="var(--fig-shirt-far)" stroke-width="${DIM.armW}" stroke-linecap="round"/>
      <line x1="${f(elbowL.x)}" y1="${f(elbowL.y)}" x2="${f(handL.x)}" y2="${f(handL.y)}" stroke="var(--fig-skin)" stroke-width="${DIM.armW - 2}" stroke-linecap="round" opacity="0.85"/>
    </g>

    <!-- Tronco e cabeça -->
    <g class="fig-core">
      <path d="${torsoPath}" fill="none" stroke="var(--fig-shirt)" stroke-width="${DIM.torsoW}" stroke-linecap="round"/>
      <circle cx="${f(hip.x)}" cy="${f(hip.y)}" r="12" fill="var(--fig-pants)"/>
      <circle cx="${f(head.x)}" cy="${f(head.y)}" r="${DIM.headR}" fill="var(--fig-skin)"/>
      <path d="M ${f(head.x - 13)} ${f(head.y - 6)} A 16 16 0 0 1 ${f(head.x + 13)} ${f(head.y - 7)} Q ${f(head.x)} ${f(head.y - 16)} ${f(head.x - 13)} ${f(head.y - 6)} Z" fill="var(--fig-hair)"/>
    </g>

    <!-- Lado próximo -->
    <g class="fig-near">
      <line x1="${f(hip.x)}" y1="${f(hip.y)}" x2="${f(kneeR.x)}" y2="${f(kneeR.y)}" stroke="var(--fig-pants)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <line x1="${f(kneeR.x)}" y1="${f(kneeR.y)}" x2="${f(ankleR.x)}" y2="${f(ankleR.y)}" stroke="var(--fig-pants)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <line x1="${f(ankleR.x)}" y1="${f(ankleR.y)}" x2="${f(footR.x)}" y2="${f(footR.y)}" stroke="var(--fig-shoe)" stroke-width="11" stroke-linecap="round"/>
      ${muscle}
      <line x1="${f(shoulder.x)}" y1="${f(shoulder.y)}" x2="${f(elbowR.x)}" y2="${f(elbowR.y)}" stroke="var(--fig-shirt)" stroke-width="${DIM.armW}" stroke-linecap="round"/>
      <line x1="${f(elbowR.x)}" y1="${f(elbowR.y)}" x2="${f(handR.x)}" y2="${f(handR.y)}" stroke="var(--fig-skin)" stroke-width="${DIM.armW - 2}" stroke-linecap="round"/>
    </g>
    ${fgProps}
  `;
}

/**
 * VISTA FRONTAL (caminhada lateral) e POSTERIOR (retração escapular)
 */
function renderFrontalOrBackFigure(view, pose, props, targetMuscle, effort) {
  const isBack = view === 'back';
  const px = pose.px ?? 160;
  const py = pose.py ?? 123;
  const shoulderY = py - DIM.torsoLen;
  const headY = shoulderY - 26;

  // Em vista posterior (retração escapular), ombros se aproximam ~6px do centro
  const squeeze = isBack ? (pose.scapulaSqueeze ?? 0) : 0;
  const shPull = squeeze * 6;
  const shHalfW = (isBack ? 19 : 16) - shPull;

  const hipL = { x: px - 10, y: py };
  const hipR = { x: px + 10, y: py };
  const shL = { x: px - shHalfW, y: shoulderY };
  const shR = { x: px + shHalfW, y: shoulderY };

  const kneeL = pt(hipL.x, hipL.y, DIM.thighLen, pose.hipL ?? 92);
  const ankleL = pt(kneeL.x, kneeL.y, DIM.shinLen, pose.kneeL ?? 90);
  const kneeR = pt(hipR.x, hipR.y, DIM.thighLen, pose.hipR ?? 88);
  const ankleR = pt(kneeR.x, kneeR.y, DIM.shinLen, pose.kneeR ?? 90);

  // Em vista posterior com cotovelos dobrados a 90° puxando para trás:
  // leve encurtamento de perspectiva do antebraço indicando movimento posterior
  const forearmLen = isBack ? (DIM.forearmLen * (0.85 - squeeze * 0.28)) : DIM.forearmLen;
  const elbowL = pt(shL.x, shL.y, DIM.upperArmLen, pose.armL ?? 102);
  const handL = pt(elbowL.x, elbowL.y, forearmLen, pose.elbowL ?? 96);
  const elbowR = pt(shR.x, shR.y, DIM.upperArmLen, pose.armR ?? 78);
  const handR = pt(elbowR.x, elbowR.y, forearmLen, pose.elbowR ?? 84);

  const op = (0.2 + effort * 0.68).toFixed(2);
  const bgProps = renderBackgroundProps(props, pose, {});

  // Escápulas e duas faixas verticais musculares entre elas (retração escapular)
  let backDetails = '';
  if (isBack) {
    const sq = squeeze * 5.5;
    const torsoW = 38 - shPull * 1.4;
    backDetails = `
      <ellipse cx="${f(px - 11 + sq)}" cy="${f(shoulderY + 18)}" rx="5.5" ry="12" fill="var(--fig-shirt-far)" opacity="0.8"/>
      <ellipse cx="${f(px + 11 - sq)}" cy="${f(shoulderY + 18)}" rx="5.5" ry="12" fill="var(--fig-shirt-far)" opacity="0.8"/>
      ${effort > 0.05 ? `
        <rect x="${f(px - 5.5)}" y="${f(shoulderY + 8)}" width="4" height="22" rx="2" fill="var(--fig-muscle)" opacity="${op}"/>
        <rect x="${f(px + 1.5)}" y="${f(shoulderY + 8)}" width="4" height="22" rx="2" fill="var(--fig-muscle)" opacity="${op}"/>
      ` : ''}
    `;
    void torsoW;
  }

  let frontalMuscle = '';
  if (!isBack && effort > 0.05) {
    if (targetMuscle === 'hip_abductors') {
      frontalMuscle = `<ellipse cx="${f(hipR.x + 6)}" cy="${f(hipR.y + 8)}" rx="7" ry="13" fill="var(--fig-muscle)" opacity="${op}"/>`;
    } else if (targetMuscle === 'calves') {
      frontalMuscle = `
        <line x1="${f(kneeL.x)}" y1="${f(kneeL.y + 10)}" x2="${f(ankleL.x)}" y2="${f(ankleL.y - 6)}" stroke="var(--fig-muscle)" stroke-width="8" stroke-linecap="round" opacity="${op}"/>
        <line x1="${f(kneeR.x)}" y1="${f(kneeR.y + 10)}" x2="${f(ankleR.x)}" y2="${f(ankleR.y - 6)}" stroke="var(--fig-muscle)" stroke-width="8" stroke-linecap="round" opacity="${op}"/>
      `;
    }
  }

  const torsoHalf = isBack ? (19 - shPull * 0.65) : 17;

  return `
    ${bgProps}
    <!-- Pernas -->
    <g>
      <line x1="${f(hipL.x)}" y1="${f(hipL.y)}" x2="${f(kneeL.x)}" y2="${f(kneeL.y)}" stroke="var(--fig-pants)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <line x1="${f(kneeL.x)}" y1="${f(kneeL.y)}" x2="${f(ankleL.x)}" y2="${f(ankleL.y)}" stroke="var(--fig-pants)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <ellipse cx="${f(ankleL.x)}" cy="${f(ankleL.y + 5)}" rx="9" ry="5" fill="var(--fig-shoe)"/>

      <line x1="${f(hipR.x)}" y1="${f(hipR.y)}" x2="${f(kneeR.x)}" y2="${f(kneeR.y)}" stroke="var(--fig-pants)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <line x1="${f(kneeR.x)}" y1="${f(kneeR.y)}" x2="${f(ankleR.x)}" y2="${f(ankleR.y)}" stroke="var(--fig-pants)" stroke-width="${DIM.limbW}" stroke-linecap="round"/>
      <ellipse cx="${f(ankleR.x)}" cy="${f(ankleR.y + 5)}" rx="9" ry="5" fill="var(--fig-shoe)"/>
      ${frontalMuscle}
    </g>

    <!-- Tronco e cabeça -->
    <g>
      <rect x="${f(px - torsoHalf)}" y="${f(shoulderY - 6)}" width="${f(torsoHalf * 2)}" height="${DIM.torsoLen + 14}" rx="15" fill="var(--fig-shirt)"/>
      <rect x="${f(px - 15)}" y="${f(py - 8)}" width="30" height="18" rx="9" fill="var(--fig-pants)"/>
      ${backDetails}
      <circle cx="${f(px)}" cy="${f(headY)}" r="${DIM.headR}" fill="${isBack ? 'var(--fig-hair)' : 'var(--fig-skin)'}"/>
      ${!isBack ? `<path d="M ${f(px - 15)} ${f(headY - 4)} A 16 16 0 0 1 ${f(px + 15)} ${f(headY - 4)} Q ${f(px)} ${f(headY - 12)} ${f(px - 15)} ${f(headY - 4)} Z" fill="var(--fig-hair)"/>` : ''}
    </g>

    <!-- Braços -->
    <g>
      <line x1="${f(shL.x)}" y1="${f(shL.y)}" x2="${f(elbowL.x)}" y2="${f(elbowL.y)}" stroke="var(--fig-shirt)" stroke-width="${DIM.armW}" stroke-linecap="round"/>
      <line x1="${f(elbowL.x)}" y1="${f(elbowL.y)}" x2="${f(handL.x)}" y2="${f(handL.y)}" stroke="var(--fig-skin)" stroke-width="${DIM.armW - 2}" stroke-linecap="round"/>

      <line x1="${f(shR.x)}" y1="${f(shR.y)}" x2="${f(elbowR.x)}" y2="${f(elbowR.y)}" stroke="var(--fig-shirt)" stroke-width="${DIM.armW}" stroke-linecap="round"/>
      <line x1="${f(elbowR.x)}" y1="${f(elbowR.y)}" x2="${f(handR.x)}" y2="${f(handR.y)}" stroke="var(--fig-skin)" stroke-width="${DIM.armW - 2}" stroke-linecap="round"/>
    </g>
  `;
}

/**
 * Gera o conteúdo interno do SVG (para atualização rápida em rAF)
 */
export function renderSceneInner(illus, progress = 0, effort = 0) {
  const pose = interpolatePose(illus.keyframes, progress);
  const ground = `<line x1="28" y1="${DIM.groundY}" x2="292" y2="${DIM.groundY}" stroke="var(--fig-ground)" stroke-width="3" stroke-linecap="round"/>`;

  const body = (illus.view === 'front' || illus.view === 'back')
    ? renderFrontalOrBackFigure(illus.view, pose, illus.props, illus.targetMuscle, effort)
    : renderSideFigure(pose, illus.props, illus.targetMuscle, effort);

  return `${ground}${body}`;
}

/**
 * Gera um elemento <svg> completo (usado em miniaturas estáticas e quadro único)
 */
export function renderStaticSVG(ex, progress, effort = 0.7) {
  const illus = ex?.illustration;
  if (!illus) return '';
  const effectiveProgress = progress ?? illus.staticProgress ?? 0.75;
  const inner = renderSceneInner(illus, effectiveProgress, effort);
  const label = ex.ariaDescription || `Ilustração demonstrando ${ex.name}`;
  return `<svg class="param-figure-svg" viewBox="0 0 320 240" role="img" aria-label="${label.replace(/"/g, '&quot;')}">${inner}</svg>`;
}

/**
 * Gera versão acessível para prefers-reduced-motion: 2 quadros estáticos lado a lado (início → fim)
 */
export function renderReducedMotionPair(ex) {
  const illus = ex?.illustration;
  if (!illus) return '';
  const startInner = renderSceneInner(illus, 0, 0.1);
  const endInner = renderSceneInner(illus, 1, 0.85);
  const label = `Posição inicial e posição final do exercício ${ex.name}`;
  return `
    <div class="reduced-motion-pair" role="img" aria-label="${label.replace(/"/g, '&quot;')}">
      <div class="rm-frame">
        <svg class="param-figure-svg" viewBox="0 0 320 240" aria-hidden="true">${startInner}</svg>
        <span class="rm-tag">Início</span>
      </div>
      <span class="rm-arrow" aria-hidden="true">→</span>
      <div class="rm-frame">
        <svg class="param-figure-svg" viewBox="0 0 320 240" aria-hidden="true">${endInner}</svg>
        <span class="rm-tag">${illus.isometricHold ? illus.isometricHold : 'Final'}</span>
      </div>
    </div>
  `;
}
