import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/* ==========================================================================
   VL TECH — 3D FRAMED MEMORABILIA DISPLAY PLAQUE
   Physical thick black textured frame + museum matting + dynamic schematic
   display (left) + dual brushed metal plaques (right top & right bottom) +
   authentic glass reflection plane.
   ========================================================================== */

const stageEl = document.getElementById('canvas-stage');

// ---------- 1. SCENE, CAMERA, RENDERER & STUDIO ENVIRONMENT ----------
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  34,
  stageEl.clientWidth / stageEl.clientHeight,
  0.1,
  60
);
const DEFAULT_CAM_POS = new THREE.Vector3(0.28, 0.18, 8.6);
camera.position.copy(DEFAULT_CAM_POS);

const renderer = new THREE.WebGLRenderer({
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(stageEl.clientWidth, stageEl.clientHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
stageEl.appendChild(renderer.domElement);

// Studio environment reflections for realistic brushed metal & glass highlights
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.68;

// Smooth interactive 3D inspection
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.enablePan = false;
controls.minDistance = 4.6;
controls.maxDistance = 12.5;
controls.minPolarAngle = Math.PI * 0.24;
controls.maxPolarAngle = Math.PI * 0.76;
controls.minAzimuthAngle = -Math.PI * 0.36;
controls.maxAzimuthAngle = Math.PI * 0.36;

// ---------- 2. PROCEDURAL HIGH-RES TEXTURE GENERATORS ----------

/**
 * Generates dark textured black wood/anodized frame grain (color + bump maps)
 */
function createBlackFrameTextures() {
  const w = 512;
  const h = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = w;
  colorCanvas.height = h;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = '#111317';
  cCtx.fillRect(0, 0, w, h);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, w, h);

  // Fine matte grain lines for premium black textured framing
  for (let i = 0; i < 2400; i += 1) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const len = 18 + Math.random() * 68;
    const lum = Math.random() > 0.5 ? 24 : 9;
    cCtx.fillStyle = `rgba(${lum}, ${lum + 2}, ${lum + 5}, 0.26)`;
    cCtx.fillRect(x, y, len, 1.2);

    const bVal = Math.floor(105 + Math.random() * 55);
    bCtx.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
    bCtx.fillRect(x, y, len, 1.4);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/**
 * Draws an anisotropic brushed metal substrate onto a 2D canvas context
 */
function paintBrushedMetal(ctx, w, h, baseTone = 'silver') {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  if (baseTone === 'darkSteel') {
    grad.addColorStop(0, '#c8d0da');
    grad.addColorStop(0.28, '#e7edf4');
    grad.addColorStop(0.54, '#b8c3cf');
    grad.addColorStop(0.78, '#dde5ee');
    grad.addColorStop(1, '#aeb9c7');
  } else {
    grad.addColorStop(0, '#cfd6df');
    grad.addColorStop(0.24, '#eef3f8');
    grad.addColorStop(0.48, '#c2cbd6');
    grad.addColorStop(0.72, '#e6ecf3');
    grad.addColorStop(1, '#b8c2cf');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Horizontal brushed metallic micro-streaks
  for (let y = 0; y < h; y += 1.5) {
    const alpha = 0.03 + Math.random() * 0.085;
    const bright = Math.random() > 0.48 ? 255 : 58;
    ctx.fillStyle = `rgba(${bright}, ${bright}, ${bright + 6}, ${alpha})`;
    ctx.fillRect(0, y, w, 1 + Math.random() * 0.8);
  }

  // Subtle metallic specular sheen band
  const sheen = ctx.createLinearGradient(w * 0.1, 0, w * 0.9, h);
  sheen.addColorStop(0, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.45, 'rgba(255,255,255,0.22)');
  sheen.addColorStop(0.55, 'rgba(255,255,255,0.06)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.08)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Hairline engraved inner border & corner micro-rivets
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
  ctx.lineWidth = Math.max(2, w * 0.003);
  ctx.strokeRect(18, 18, w - 36, h - 36);

  const rivetOffset = 34;
  const rivets = [
    [rivetOffset, rivetOffset],
    [w - rivetOffset, rivetOffset],
    [rivetOffset, h - rivetOffset],
    [w - rivetOffset, h - rivetOffset],
  ];
  rivets.forEach(([rx, ry]) => {
    const rg = ctx.createRadialGradient(rx - 2, ry - 2, 1, rx, ry, 7);
    rg.addColorStop(0, '#ffffff');
    rg.addColorStop(0.55, '#94a3b8');
    rg.addColorStop(1, '#334155');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(rx, ry, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });
}

/**
 * Generates shared brushed metal roughness/bump map for realistic light reflections
 */
function createBrushedMetalMaps() {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#787878';
  ctx.fillRect(0, 0, w, h);

  for (let y = 0; y < h; y += 1) {
    const shade = Math.floor(92 + Math.random() * 68);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, w, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * RIGHT TOP PLAQUE:
 * - Brushed metal background
 * - Upper text line: "Created by" in clean small premium sans-serif
 * - Center: Fluid, artistic, hand-written script signature ("VL Tech") with dynamic ink strokes
 */
function createSignaturePlaqueTexture() {
  const w = 1024;
  const h = 1120;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  paintBrushedMetal(ctx, w, h, 'silver');

  // Subtle recessed screen/print inset frame inside the brushed metal display
  ctx.save();
  ctx.fillStyle = 'rgba(248, 250, 252, 0.24)';
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(58, 58, w - 116, h - 116, 16);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // UPPER TEXT LINE: "Created by" — clean, small, premium sans-serif
  ctx.save();
  ctx.fillStyle = '#1e293b';
  ctx.font = '500 32px Inter, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '6px';
  ctx.fillText('Created by', w * 0.5, 250);

  // Subtle hairline accent under "Created by"
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.25)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(w * 0.42, 286);
  ctx.lineTo(w * 0.58, 286);
  ctx.stroke();
  ctx.restore();

  // HELPER: Variable-pressure calligraphic stroke renderer for authentic hand-written ink
  function drawCalligraphicPath(points, baseWidth, color = '#090d16') {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;

    // Slight embossed ink shadow on brushed metal
    ctx.shadowColor = 'rgba(255, 255, 255, 0.42)';
    ctx.shadowBlur = 2;
    ctx.shadowOffsetX = 1.5;
    ctx.shadowOffsetY = 2.5;

    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const t = i / Math.max(1, points.length - 2);
      const pressure = Math.sin(t * Math.PI) * 0.72 + 0.38;
      ctx.lineWidth = baseWidth * pressure * (p0.w ?? 1);
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Smooth Catmull-Rom spline sampler for expressive fluid handwriting
  function sampleSpline(ctrlPts, stepsPerSeg = 18) {
    const sampled = [];
    for (let i = 0; i < ctrlPts.length - 1; i += 1) {
      const p0 = ctrlPts[Math.max(0, i - 1)];
      const p1 = ctrlPts[i];
      const p2 = ctrlPts[i + 1];
      const p3 = ctrlPts[Math.min(ctrlPts.length - 1, i + 2)];
      for (let s = 0; s < stepsPerSeg; s += 1) {
        const t = s / stepsPerSeg;
        const t2 = t * t;
        const t3 = t2 * t;
        const x =
          0.5 *
          (2 * p1.x +
            (-p0.x + p2.x) * t +
            (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
            (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
        const y =
          0.5 *
          (2 * p1.y +
            (-p0.y + p2.y) * t +
            (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
            (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
        const pw = (p1.w ?? 1) * (1 - t) + (p2.w ?? 1) * t;
        sampled.push({ x, y, w: pw });
      }
    }
    sampled.push(ctrlPts[ctrlPts.length - 1]);
    return sampled;
  }

  // ARTISTIC HAND-WRITTEN "VL Tech" SIGNATURE (energetic athletic autograph style)
  // 1) Expressive sweeping "V" flowing seamlessly into tall looped "L"
  const vlStroke = sampleSpline([
    { x: 165, y: 470, w: 0.7 },
    { x: 215, y: 448, w: 1.1 },
    { x: 268, y: 655, w: 1.35 },
    { x: 356, y: 472, w: 0.95 },
    { x: 432, y: 382, w: 0.85 },
    { x: 454, y: 416, w: 1.1 },
    { x: 382, y: 642, w: 1.3 },
    { x: 422, y: 670, w: 1.05 },
    { x: 512, y: 618, w: 0.8 },
  ]);
  drawCalligraphicPath(vlStroke, 15, '#070b14');

  // 2) Flowing "Tech" cursive ligature (e - c - h) connected cleanly to the "L" energy
  const techBody = sampleSpline([
    { x: 540, y: 492, w: 1.05 },
    { x: 506, y: 632, w: 1.2 },
    { x: 548, y: 646, w: 0.9 },
    { x: 602, y: 582, w: 0.95 },
    { x: 622, y: 556, w: 0.75 },
    { x: 584, y: 588, w: 1.05 },
    { x: 618, y: 638, w: 1.1 },
    { x: 682, y: 570, w: 0.85 },
    { x: 656, y: 615, w: 1.05 },
    { x: 702, y: 636, w: 1.0 },
    { x: 768, y: 462, w: 0.85 },
    { x: 742, y: 628, w: 1.15 },
    { x: 778, y: 566, w: 0.95 },
    { x: 808, y: 632, w: 1.05 },
    { x: 868, y: 598, w: 0.65 },
  ]);
  drawCalligraphicPath(techBody, 11.5, '#070b14');

  // 3) Dynamic crossbar for the "T" with athletic forward tilt
  const tCrossbar = sampleSpline([
    { x: 472, y: 486, w: 0.75 },
    { x: 565, y: 466, w: 1.2 },
    { x: 668, y: 454, w: 0.95 },
    { x: 718, y: 446, w: 0.55 },
  ]);
  drawCalligraphicPath(tCrossbar, 12, '#070b14');

  // 4) Iconic sweeping underline flourish (Ronaldinho-inspired autograph energy)
  const flourish = sampleSpline([
    { x: 224, y: 742, w: 0.55 },
    { x: 438, y: 702, w: 1.25 },
    { x: 686, y: 688, w: 1.1 },
    { x: 842, y: 706, w: 0.75 },
    { x: 742, y: 752, w: 0.5 },
  ]);
  drawCalligraphicPath(flourish, 10.5, '#09101d');

  // Subtle authenticity micro-mark at bottom of top display
  ctx.save();
  ctx.fillStyle = 'rgba(15, 23, 42, 0.52)';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '4px';
  ctx.fillText('AUTHENTICATED DIGITAL AUTHORSHIP · NO. 001', w * 0.5, h - 118);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

/**
 * RIGHT BOTTOM PLAQUE:
 * - Brushed metal background
 * - Prominent, modern, tech-oriented sans-serif "VL Tech" centered
 */
function createLowerPlaqueTexture() {
  const w = 1024;
  const h = 340;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  paintBrushedMetal(ctx, w, h, 'darkSteel');

  // Subtle engraved horizontal side rules framing "VL Tech"
  ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(92, h * 0.5);
  ctx.lineTo(222, h * 0.5);
  ctx.moveTo(w - 222, h * 0.5);
  ctx.lineTo(w - 92, h * 0.5);
  ctx.stroke();

  // Prominent modern tech sans-serif "VL Tech" with subtle etched depth
  ctx.save();
  ctx.font = '700 116px "Space Grotesk", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.letterSpacing = '4px';

  // Light metallic bevel highlight underneath
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.fillText('VL Tech', w * 0.5 + 2, h * 0.5 + 3);

  // Crisp deep engraved obsidian lettering
  ctx.fillStyle = '#090d16';
  ctx.fillText('VL Tech', w * 0.5, h * 0.5);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

/**
 * LEFT DISPLAY ARTWORK:
 * Minimalist, high-tech VL Tech architectural visual (wireframe digital interface +
 * stylized server rack schematic) that can subtly pulse in real time.
 */
function createLeftSchematicSystem() {
  const w = 1024;
  const h = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  function renderSchematic(timeSec) {
    // Deep architectural obsidian-slate background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#070b12');
    bg.addColorStop(0.55, '#0b121e');
    bg.addColorStop(1, '#05080e');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle radial ambient glow behind schematic core
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.47, 40, w * 0.5, h * 0.47, 500);
    glow.addColorStop(0, 'rgba(56, 189, 248, 0.14)');
    glow.addColorStop(0.55, 'rgba(148, 163, 184, 0.05)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Precision architectural micro-grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.07)';
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Outer technical frame corners
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, w - 96, h - 96);

    // Top blueprint metadata bar
    ctx.fillStyle = 'rgba(226, 232, 240, 0.72)';
    ctx.font = '600 20px "Space Grotesk", Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('VL TECH // SYSTEMS ARCHITECTURE', 84, 102);

    ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
    ctx.font = '500 18px Inter, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('REV 04.26 · CORE NODE', w - 84, 102);

    // Stylized Isometric Server Rack & Layered Digital Interface Wireframe
    const cx = w * 0.5;
    const cy = h * 0.47;

    // Draw 5 stacked isometric compute blades (server rack schematic)
    const layers = 5;
    const isoW = 290;
    const isoH = 98;
    const spacing = 86;

    for (let i = layers - 1; i >= 0; i -= 1) {
      const pulse = Math.sin(timeSec * 1.8 - i * 0.65) * 0.5 + 0.5;
      const ly = cy + (i - 2) * spacing + Math.sin(timeSec * 0.9 + i) * 3;
      const depth = 22;

      // Top diamond face
      ctx.beginPath();
      ctx.moveTo(cx, ly - isoH);
      ctx.lineTo(cx + isoW, ly);
      ctx.lineTo(cx, ly + isoH);
      ctx.lineTo(cx - isoW, ly);
      ctx.closePath();

      ctx.fillStyle =
        i === 0
          ? `rgba(56, 189, 248, ${0.12 + pulse * 0.08})`
          : `rgba(15, 23, 42, ${0.65 + pulse * 0.12})`;
      ctx.fill();
      ctx.strokeStyle =
        i === 0
          ? `rgba(125, 211, 252, ${0.72 + pulse * 0.25})`
          : `rgba(148, 163, 184, ${0.34 + pulse * 0.22})`;
      ctx.lineWidth = i === 0 ? 2.4 : 1.6;
      ctx.stroke();

      // Left beveled thickness edge
      ctx.beginPath();
      ctx.moveTo(cx - isoW, ly);
      ctx.lineTo(cx, ly + isoH);
      ctx.lineTo(cx, ly + isoH + depth);
      ctx.lineTo(cx - isoW, ly + depth);
      ctx.closePath();
      ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.stroke();

      // Right beveled thickness edge with glowing server LED indicators
      ctx.beginPath();
      ctx.moveTo(cx + isoW, ly);
      ctx.lineTo(cx, ly + isoH);
      ctx.lineTo(cx, ly + isoH + depth);
      ctx.lineTo(cx + isoW, ly + depth);
      ctx.closePath();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.stroke();

      // Server rack telemetry LEDs on right flank
      for (let led = 0; led < 4; led += 1) {
        const frac = 0.2 + led * 0.18;
        const lx = cx + isoW * frac;
        const lyy = ly + isoH * (1 - frac) + depth * 0.5;
        const active = Math.sin(timeSec * 3.1 + i * 1.4 + led) > -0.15;
        ctx.fillStyle = active ? '#38bdf8' : 'rgba(148, 163, 184, 0.3)';
        ctx.beginPath();
        ctx.arc(lx, lyy, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Vertical luminous data bus lines connecting blades
    [-110, 0, 110].forEach((offsetX, idx) => {
      const scanY = cy - 230 + ((timeSec * 110 + idx * 140) % 460);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.moveTo(cx + offsetX, cy - 260);
      ctx.lineTo(cx + offsetX, cy + 260);
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving data packet node
      ctx.fillStyle = '#7dd3fc';
      ctx.beginPath();
      ctx.arc(cx + offsetX, scanY, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Minimalist wireframe UI callout cards (top-left & bottom-right)
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(88, 164, 248, 112, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('INTERFACE ENGINE', 112, 198);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 28px "Space Grotesk", sans-serif';
    ctx.fillText('99.98% SYNC', 112, 236);
    ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
    ctx.fillRect(112, 252, 152, 4);

    // Subtle branded VL Tech watermark at bottom of left display
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 44px "Space Grotesk", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('VL', 88, h - 108);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('TECH', 156, h - 108);

    ctx.fillStyle = 'rgba(148, 163, 184, 0.65)';
    ctx.font = '500 17px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('DIGITAL ENGINEERING · DESIGN SYSTEMS', w - 88, h - 114);

    texture.needsUpdate = true;
  }

  renderSchematic(0);
  return { texture, renderSchematic };
}

// ---------- 3. BUILD PHYSICAL 3D FRAMED DISPLAY ASSEMBLY ----------
const frameRoot = new THREE.Group();
scene.add(frameRoot);

const OUTER_W = 6.9;
const OUTER_H = 4.65;
const FRAME_THICK = 0.34;
const FRAME_DEPTH = 0.42;

const { map: frameColorMap, bumpMap: frameBumpMap } = createBlackFrameTextures();
const frameMaterial = new THREE.MeshStandardMaterial({
  map: frameColorMap,
  bumpMap: frameBumpMap,
  bumpScale: 0.014,
  color: 0x15181e,
  roughness: 0.42,
  metalness: 0.18,
});

// Outer thick black textured molding (4 physical rails)
const topRail = new THREE.Mesh(
  new THREE.BoxGeometry(OUTER_W, FRAME_THICK, FRAME_DEPTH),
  frameMaterial
);
topRail.position.set(0, OUTER_H / 2 - FRAME_THICK / 2, 0);
topRail.castShadow = true;
topRail.receiveShadow = true;
frameRoot.add(topRail);

const bottomRail = topRail.clone();
bottomRail.position.y = -(OUTER_H / 2 - FRAME_THICK / 2);
frameRoot.add(bottomRail);

const sideRailH = OUTER_H - FRAME_THICK * 2;
const leftRail = new THREE.Mesh(
  new THREE.BoxGeometry(FRAME_THICK, sideRailH, FRAME_DEPTH),
  frameMaterial
);
leftRail.position.set(-(OUTER_W / 2 - FRAME_THICK / 2), 0, 0);
leftRail.castShadow = true;
leftRail.receiveShadow = true;
frameRoot.add(leftRail);

const rightRail = leftRail.clone();
rightRail.position.x = OUTER_W / 2 - FRAME_THICK / 2;
frameRoot.add(rightRail);

// Inner recessed lip trim (subtle metallic-black gallery bevel)
const innerTrimMat = new THREE.MeshStandardMaterial({
  color: 0x0b0d11,
  roughness: 0.35,
  metalness: 0.35,
});
const backingPlate = new THREE.Mesh(
  new THREE.BoxGeometry(OUTER_W - 0.12, OUTER_H - 0.12, 0.1),
  innerTrimMat
);
backingPlate.position.z = -0.15;
backingPlate.castShadow = true;
backingPlate.receiveShadow = true;
frameRoot.add(backingPlate);

// Clean museum matting board (deep matte black/charcoal)
const INNER_W = OUTER_W - FRAME_THICK * 2;
const INNER_H = OUTER_H - FRAME_THICK * 2;
const matBoardMat = new THREE.MeshStandardMaterial({
  color: 0x101318,
  roughness: 0.88,
  metalness: 0.04,
});
const matBoard = new THREE.Mesh(new THREE.BoxGeometry(INNER_W, INNER_H, 0.06), matBoardMat);
matBoard.position.z = -0.06;
matBoard.receiveShadow = true;
frameRoot.add(matBoard);

// Helper: beveled crisp white/silver museum mat cutout border around each recessed window
function addMatBevel(width, height, x, y, z) {
  const bevelMat = new THREE.MeshStandardMaterial({
    color: 0xd8e0ea,
    roughness: 0.55,
    metalness: 0.25,
  });
  const border = new THREE.Mesh(new THREE.BoxGeometry(width + 0.05, height + 0.05, 0.025), bevelMat);
  border.position.set(x, y, z - 0.018);
  frameRoot.add(border);
}

// Shared brushed metal physical maps
const brushedMap = createBrushedMetalMaps();

// --- A. LEFT DISPLAY WINDOW (High-Tech Minimalist VL Tech Schematic) ---
const leftW = 3.12;
const leftH = 3.44;
const leftX = -1.24;
const leftY = 0;

const schematicSystem = createLeftSchematicSystem();
addMatBevel(leftW, leftH, leftX, leftY, -0.005);

const leftDisplayMat = new THREE.MeshStandardMaterial({
  map: schematicSystem.texture,
  roughness: 0.26,
  metalness: 0.18,
});
const leftDisplayMesh = new THREE.Mesh(new THREE.BoxGeometry(leftW, leftH, 0.03), leftDisplayMat);
leftDisplayMesh.position.set(leftX, leftY, 0.0);
leftDisplayMesh.receiveShadow = true;
frameRoot.add(leftDisplayMesh);

// --- B. RIGHT TOP PLAQUE ("Created by" + Hand-Written "VL Tech" Signature on Brushed Metal) ---
const rightW = 2.28;
const topPlaqueH = 2.48;
const rightX = 1.66;
const topPlaqueY = 0.48;

const signatureTexture = createSignaturePlaqueTexture();
addMatBevel(rightW, topPlaqueH, rightX, topPlaqueY, -0.005);

const topPlaqueMat = new THREE.MeshStandardMaterial({
  map: signatureTexture,
  roughnessMap: brushedMap,
  bumpMap: brushedMap,
  bumpScale: 0.006,
  metalness: 0.78,
  roughness: 0.34,
});
const topPlaqueMesh = new THREE.Mesh(
  new THREE.BoxGeometry(rightW, topPlaqueH, 0.038),
  topPlaqueMat
);
topPlaqueMesh.position.set(rightX, topPlaqueY, 0.008);
topPlaqueMesh.castShadow = true;
topPlaqueMesh.receiveShadow = true;
frameRoot.add(topPlaqueMesh);

// --- C. RIGHT BOTTOM PLAQUE ("VL Tech" Modern Tech Sans-Serif on Brushed Metal) ---
const botPlaqueH = 0.76;
const botPlaqueY = -1.34;

const lowerPlaqueTexture = createLowerPlaqueTexture();
addMatBevel(rightW, botPlaqueH, rightX, botPlaqueY, -0.005);

const botPlaqueMat = new THREE.MeshStandardMaterial({
  map: lowerPlaqueTexture,
  roughnessMap: brushedMap,
  bumpMap: brushedMap,
  bumpScale: 0.006,
  metalness: 0.82,
  roughness: 0.3,
});
const botPlaqueMesh = new THREE.Mesh(
  new THREE.BoxGeometry(rightW, botPlaqueH, 0.038),
  botPlaqueMat
);
botPlaqueMesh.position.set(rightX, botPlaqueY, 0.008);
botPlaqueMesh.castShadow = true;
botPlaqueMesh.receiveShadow = true;
frameRoot.add(botPlaqueMesh);

// --- D. MUSEUM GLASS FRONT PANE (Physical reflections across the entire frame) ---
const glassMat = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  transparent: true,
  opacity: 0.13,
  roughness: 0.06,
  metalness: 0.05,
  reflectivity: 0.92,
  clearcoat: 1.0,
  clearcoatRoughness: 0.06,
  depthWrite: false,
});
const glassPane = new THREE.Mesh(new THREE.PlaneGeometry(INNER_W, INNER_H), glassMat);
glassPane.position.z = 0.145;
frameRoot.add(glassPane);

// ---------- 4. GALLERY & STUDIO LIGHTING RIG ----------
const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.45);
scene.add(ambientLight);

const keySpot = new THREE.SpotLight(0xfff7ed, 54, 24, Math.PI * 0.3, 0.55, 1.4);
keySpot.position.set(3.4, 5.2, 7.2);
keySpot.castShadow = true;
keySpot.shadow.mapSize.set(1024, 1024);
scene.add(keySpot);

const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.35);
fillLight.position.set(-4.5, 2.2, 5.2);
scene.add(fillLight);

const rimLight = new THREE.PointLight(0x38bdf8, 6.5, 14);
rimLight.position.set(-3.2, -2.5, 4.2);
scene.add(rimLight);

const sheenLight = new THREE.PointLight(0xffffff, 8.5, 16);
sheenLight.position.set(2.5, 1.4, 4.5);
scene.add(sheenLight);

const LIGHTING_PRESETS = {
  gallery: {
    keyColor: 0xfff7ed,
    keyIntensity: 54,
    fillColor: 0x93c5fd,
    fillIntensity: 1.35,
    rimColor: 0x38bdf8,
    rimIntensity: 6.5,
    exposure: 1.12,
  },
  studio: {
    keyColor: 0xe0f2fe,
    keyIntensity: 60,
    fillColor: 0xcbd5e1,
    fillIntensity: 1.65,
    rimColor: 0x7dd3fc,
    rimIntensity: 8.5,
    exposure: 1.18,
  },
  warm: {
    keyColor: 0xfde68a,
    keyIntensity: 58,
    fillColor: 0xfed7aa,
    fillIntensity: 1.25,
    rimColor: 0xf59e0b,
    rimIntensity: 5.5,
    exposure: 1.08,
  },
};

function applyLightingPreset(name) {
  const preset = LIGHTING_PRESETS[name] ?? LIGHTING_PRESETS.gallery;
  keySpot.color.setHex(preset.keyColor);
  keySpot.intensity = preset.keyIntensity;
  fillLight.color.setHex(preset.fillColor);
  fillLight.intensity = preset.fillIntensity;
  rimLight.color.setHex(preset.rimColor);
  rimLight.intensity = preset.rimIntensity;
  renderer.toneMappingExposure = preset.exposure;
}

// ---------- 5. INTERACTIVE UI CONTROLS & POINTER SHEEN ----------
let liveSchematic = true;
let pointerX = 0;
let pointerY = 0;

window.addEventListener(
  'pointermove',
  (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (0.5 - e.clientY / window.innerHeight) * 2;
  },
  { passive: true }
);

document.querySelectorAll('[data-light]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-light]').forEach((b) => b.classList.remove('ctrl-pill--active'));
    btn.classList.add('ctrl-pill--active');
    applyLightingPreset(btn.dataset.light);
  });
});

const toggleGlassBtn = document.getElementById('toggle-glass');
toggleGlassBtn.addEventListener('click', () => {
  glassPane.visible = !glassPane.visible;
  toggleGlassBtn.textContent = glassPane.visible ? 'Glass: On' : 'Glass: Off';
  toggleGlassBtn.setAttribute('aria-pressed', String(glassPane.visible));
  toggleGlassBtn.classList.toggle('ctrl-btn--on', glassPane.visible);
});

const togglePulseBtn = document.getElementById('toggle-pulse');
togglePulseBtn.addEventListener('click', () => {
  liveSchematic = !liveSchematic;
  togglePulseBtn.textContent = liveSchematic ? 'Live Schematic' : 'Static Print';
  togglePulseBtn.setAttribute('aria-pressed', String(liveSchematic));
  togglePulseBtn.classList.toggle('ctrl-btn--on', liveSchematic);
});

const resetCamBtn = document.getElementById('reset-camera');
resetCamBtn.addEventListener('click', () => {
  camera.position.copy(DEFAULT_CAM_POS);
  controls.target.set(0, 0, 0);
  controls.update();
});

// Responsive resize handling
function handleResize() {
  const w = stageEl.clientWidth;
  const h = stageEl.clientHeight;
  camera.aspect = w / h;
  camera.position.z = w < 640 ? 11.4 : w < 1024 ? 9.6 : DEFAULT_CAM_POS.z;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener('resize', handleResize);
handleResize();

// ---------- 6. RENDER LOOP ----------
const clock = new THREE.Clock();
let lastSchematicDraw = 0;

function animate() {
  window.requestAnimationFrame(animate);
  const elapsed = clock.getElapsedTime();

  // Gentle museum float + subtle pointer-driven metallic reflection sweep
  frameRoot.rotation.y += (pointerX * 0.08 - frameRoot.rotation.y) * 0.04;
  frameRoot.rotation.x += (-pointerY * 0.05 - frameRoot.rotation.x) * 0.04;
  sheenLight.position.x = 2.4 + pointerX * 3.8;
  sheenLight.position.y = 1.2 + pointerY * 2.4;

  // Throttle schematic canvas refresh (~24fps) for crisp performance
  if (liveSchematic && elapsed - lastSchematicDraw > 0.042) {
    lastSchematicDraw = elapsed;
    schematicSystem.renderSchematic(elapsed);
  }

  controls.update();
  renderer.render(scene, camera);
}

animate();
