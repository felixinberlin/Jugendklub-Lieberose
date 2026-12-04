/**
 * 🧠 state.js – Das Gedächtnis des Spiels
 *
 * Alles, was mehrere Dateien gemeinsam brauchen: die Zeichenfläche (Canvas),
 * die HTML-Elemente, die Spielfeldgröße und der Punktestand.
 */

// Matter.js Module
const { Engine, Bodies, Body, Composite, Events } = Matter;

// Canvas & DOM Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const container = document.getElementById('game-container');

const scoreEl = document.getElementById('score');
const highScoreEl = document.getElementById('highScore');
const finalScoreEl = document.getElementById('finalScore');
const newRecordMsgEl = document.getElementById('newRecordMsg');
const winnerMsgEl = document.getElementById('winnerMsg');
const startScreen = document.getElementById('startScreen');
const gameOverScreen = document.getElementById('gameOverScreen');
const restartBtn = document.getElementById('restartBtn');
const changeBtn = document.getElementById('changeBtn');
const levelEl = document.getElementById('level');
const levelHudEl = document.getElementById('levelHud');
const teamScreen = document.getElementById('teamScreen');
const specialBar = document.getElementById('specialBar');
const creditsScreen = document.getElementById('creditsScreen');
const creditsRoll = document.getElementById('creditsRoll');
const creditsBtn = document.getElementById('creditsBtn');
const versionEl = document.getElementById('version');
const teamGoBtn = document.getElementById('teamGoBtn');
const teamBackBtn = document.getElementById('teamBackBtn');
const soundToggle = document.getElementById('soundToggle');

// Dimensions & DPR Handling
let width = 360;
let height = 640;

// Game State
let isPlaying = false;
let isPaused = false; // ⏸️ Nur über setzePause() ändern (pause.js), sonst stimmt die Spieluhr nicht
// 👀 Zuschauen: Seit v4.4 aus (wer raus ist, beendet die Runde). Bleibt für alten Code, ist immer false.
let spectating = false;

// ⏱️ Spieluhr: läuft wie performance.now(), bleibt aber in der Pause stehen.
// Alles im Kampf (Wurfpausen, Gadgets, Kräfte, Bots) fragt spielZeit() – so läuft nach der Pause
// nichts auf einmal ab.
let pausenGesamt = 0; // So lange war schon Pause (ms)
let pausenStart = 0;
function spielZeit() {
  const jetzt = performance.now();
  return jetzt - pausenGesamt - (isPaused ? jetzt - pausenStart : 0);
}
function setzePause(an) {
  if (an === isPaused) return;
  if (an) pausenStart = performance.now();
  else pausenGesamt += performance.now() - pausenStart;
  isPaused = an;
}
// Läuft gerade ein Kampf? (Du spielst – oder die Bots kämpfen ohne dich weiter)
function battleRunning() { return isPlaying || spectating; }
let score = 0;
let highScore = 0;
try {
  highScore = parseInt(localStorage.getItem('lieberose_highscore') || '0', 10) || 0;
} catch (e) {}
highScoreEl.textContent = highScore;

// Matter.js Physik-Welt (wird in physics.js gebaut)
let engine;
