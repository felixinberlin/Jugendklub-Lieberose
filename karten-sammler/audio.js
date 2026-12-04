/**
 * 🔊 audio.js – Web Audio Synthesizer für den Kartensammler
 * Keine externen Sound-Dateien! Aktiviert sich beim ersten Tippen.
 */

const Kartensound = (() => {
  let ctx = null;
  let enabled = true;

  function unlock() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  function tone(freq, type, duration, gainVal, delay = 0) {
    if (!enabled || !ctx) return;
    try {
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(Math.min(0.25, gainVal || 0.14), t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + duration);
    } catch (e) {}
  }

  function play(kind) {
    unlock();
    if (!enabled || !ctx) return;
    if (kind === 'buy') {
      tone(880, 'triangle', 0.08, 0.14, 0);
      tone(1320, 'triangle', 0.14, 0.14, 0.06);
    } else if (kind === 'pickup') {
      tone(420, 'sine', 0.07, 0.12, 0);
      tone(560, 'sine', 0.08, 0.12, 0.04);
    } else if (kind === 'open') {
      tone(280, 'sawtooth', 0.08, 0.12, 0);
      tone(480, 'triangle', 0.1, 0.15, 0.05);
      tone(760, 'sine', 0.16, 0.16, 0.1);
    } else if (kind === 'rip') {
      tone(190, 'sawtooth', 0.09, 0.14, 0);
      tone(340, 'sawtooth', 0.09, 0.14, 0.06);
      tone(620, 'triangle', 0.14, 0.16, 0.12);
      tone(980, 'sine', 0.22, 0.18, 0.2);
    } else if (kind === 'combo') {
      tone(523, 'triangle', 0.1, 0.16, 0);
      tone(659, 'triangle', 0.1, 0.16, 0.07);
      tone(784, 'triangle', 0.12, 0.18, 0.14);
      tone(1046, 'sine', 0.26, 0.2, 0.21);
      tone(1318, 'sine', 0.3, 0.2, 0.29);
    } else if (kind === 'book') {
      tone(392, 'sine', 0.2, 0.14, 0);
      tone(493.88, 'sine', 0.22, 0.14, 0.12);
      tone(587.33, 'triangle', 0.26, 0.15, 0.24);
      tone(783.99, 'sine', 0.42, 0.18, 0.38);
    } else if (kind === 'flip') {
      tone(520, 'triangle', 0.06, 0.12, 0);
      tone(780, 'sine', 0.09, 0.12, 0.04);
    } else if (kind === 'mythic') {
      tone(523, 'triangle', 0.1, 0.16, 0);
      tone(659, 'triangle', 0.1, 0.16, 0.08);
      tone(784, 'triangle', 0.16, 0.18, 0.16);
    } else if (kind === 'divine') {
      tone(523, 'triangle', 0.11, 0.18, 0);
      tone(659, 'triangle', 0.11, 0.18, 0.08);
      tone(784, 'triangle', 0.11, 0.18, 0.16);
      tone(1046, 'sine', 0.28, 0.22, 0.24);
    } else if (kind === 'coin') {
      tone(1240, 'sine', 0.07, 0.14, 0);
      tone(1660, 'sine', 0.12, 0.14, 0.05);
    } else if (kind === 'trade') {
      tone(587, 'triangle', 0.08, 0.14, 0);
      tone(880, 'triangle', 0.1, 0.15, 0.07);
      tone(1174, 'sine', 0.16, 0.14, 0.14);
    } else if (kind === 'error') {
      tone(220, 'sawtooth', 0.12, 0.12, 0);
    }
  }

  function isEnabled() { return enabled; }
  function setEnabled(v) { enabled = !!v; }
  function toggle() { enabled = !enabled; if (enabled) play('coin'); return enabled; }

  return { unlock, play, isEnabled, setEnabled, toggle };
})();
