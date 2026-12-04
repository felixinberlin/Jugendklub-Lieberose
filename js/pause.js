/**
 * ⏸️ pause.js – Pause-Menü: Weiter, Neu starten, Zum Hauptmenü
 *
 * In der Pause bleibt die Spieluhr stehen (spielZeit() in state.js): Bots, Gadgets,
 * Kräfte und Wurfpausen warten einfach mit. Taste P oder Esc = Pause an/aus.
 * Wechselt das Handy in eine andere App, pausiert das Spiel von allein.
 */

const pauseBtn = document.getElementById('pauseBtn');
const pauseScreen = document.getElementById('pauseScreen');

function canPauseGame() {
  return isPlaying && !gameOverScreen.classList.contains('active');
}

function pauseGame() {
  if (!canPauseGame() || isPaused) return;
  cancelAim(); // zielen.js
  setzePause(true);
  keysDown.up = keysDown.down = keysDown.left = keysDown.right = false;
  resetJoystick(); // controls.js
  clearInterval(shootHoldTimer);
  pauseScreen.classList.add('active');
  updateControlHud();
  document.getElementById('resumeGameBtn').focus();
}

function resumeGame() {
  if (!isPaused) return;
  setzePause(false);
  pauseScreen.classList.remove('active');
  updateControlHud();
}

function togglePauseGame() {
  if (isPaused) resumeGame();
  else pauseGame();
}

// 🏠 Runde verlassen: keine Belohnung, nichts wird gespeichert, zurück ins Hauptmenü
function leaveRound() {
  setzePause(false);
  isPlaying = false;
  pauseScreen.classList.remove('active');
  gameOverScreen.classList.remove('active');
  clearAllBodies(); // bombs.js: fliegende Würfe weg
  updateControlHud();
  startScreen.classList.add('active');
  refreshUnlockTiles();
}

pauseBtn.addEventListener('click', (event) => {
  event.stopPropagation();
  initAudio();
  pauseGame();
});
document.getElementById('resumeGameBtn').addEventListener('click', resumeGame);
document.getElementById('pauseRestartBtn').addEventListener('click', () => {
  pauseScreen.classList.remove('active');
  startGame(); // setzt die Pause selbst zurück (game.js)
});
document.getElementById('pauseHomeBtn').addEventListener('click', leaveRound);

window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  const key = (event.key || '').toLowerCase();
  if (key === 'escape' || key === 'p') {
    if (isPaused) resumeGame();
    else pauseGame();
  }
});

// 📱 Anruf, Nachricht oder andere App: lieber pausieren als verlieren
document.addEventListener('visibilitychange', () => {
  if (document.hidden) pauseGame();
});
