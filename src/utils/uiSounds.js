let sharedCtx = null;
let muted = false;
let lastHoverTime = 0;

function getAudioContext() {
  if (muted) return null;
  if (typeof window === 'undefined') return null;

  if (!sharedCtx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    sharedCtx = new AudioCtor();
  }

  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }

  return sharedCtx.state === 'running' ? sharedCtx : null;
}

export function unlockUiAudio() {
  if (typeof window === 'undefined') return;
  if (!sharedCtx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    sharedCtx = new AudioCtor();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
}

export function setUiAudioMuted(nextMuted) {
  muted = Boolean(nextMuted);
}

export function playHoverTick() {
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 65) return;
  lastHoverTime = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, t);
  osc.frequency.exponentialRampToValueAtTime(740, t + 0.04);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.032, t + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.06);
}

export function playCardHover() {
  const nowMs = performance.now();
  if (nowMs - lastHoverTime < 90) return;
  lastHoverTime = nowMs;

  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(290, t);
  osc.frequency.exponentialRampToValueAtTime(410, t + 0.055);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.024, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.075);
}

export function playClickSnap() {
  const ctx = getAudioContext();
  if (!ctx) return;

  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(260, t);
  osc.frequency.exponentialRampToValueAtTime(840, t + 0.045);

  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.045, t + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.07);
}
