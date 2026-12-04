/**
 * 🎮 game.js – Jugendklub Lieberose – Das Spiel (Matter.js 2D Physik-Edition)
 *
 * Das Herz des Spiels: Start, Neustart und die Spielschleife,
 * die ungefähr 60-mal pro Sekunde alles berechnet und neu malt.
 *
 * Die anderen Dateien:
 *   config.js    ⚙️ Stellschrauben (Emojis, Schwerkraft, …)
 *   state.js     🧠 gemeinsame Variablen (Canvas, Punkte, …)
 *   audio.js     🔊 Töne
 *   forest.js    🌲 Hintergrund
 *   particles.js ✨ Funken
 *   weather.js   🌧️ Regen und wachsende Bäume
 *   actors.js    🧌🌽🐱🐭👺⚽ Kobold, Mais, Katze, Maus, Goblin, Musiala
 *   bombs.js     💣 Bomben
 *   physics.js   🧪 Physik-Welt und Zusammenstöße
 */

// Start und Neustart
// keepCharge = true: Deine Spezialkraft-Ladung bleibt (beim Weiter ins nächste Level)
function startGame(keepCharge = false) {
  initAudio();
  applyModeLives(); // Feste Charakter-Leben in beiden Modi.
  matchRewardsAwarded = false;
  isPlaying = true;
  spectating = false;
  setzePause(false);
  score = 0;
  scoreEl.textContent = score;

  removeClones(); // Alte Gegner-Kopien weg (teams.js)
  resetSpecials(keepCharge);
  clearAllBodies();
  loescheTrefferfolgen();
  particles = [];
  applyWorldSize(); // 🧪 Riesig oder normal? (kamera.js)
  resetActors();
  setupTeams();   // ⚔️ Team-Modus aufstellen (teams.js)
  startLevel();   // 🏅 Level-Schild & Anzeige (levels.js)
  setupPlayers(); // Wer spielt wen? (cpu.js)
  startRoundStats(); // 📊 Zahlen für den Game-Over-Bildschirm (runden-statistik.js)
  resetGadgets(); // 🎁 Alte Gadgets weg (gadgets.js)
  resetCamera(); // 🎥 Kamera zur eigenen Figur (kamera.js)
  resetAim(); // Erst nach dem Wiederbeleben zielen, sonst könnte die alte Auswahl die neue Figur ersetzen.
  setupSpecialBar(); // ⚡ Knöpfe aktualisieren (specials.js)
  tryLockLandscape(); // 🔄 Querformat + Vollbild auf dem Handy (controls.js)
  updateControlHud(); // 🕹️ Joystick + Schuss- & Fähigkeits-Knopf einblenden (controls.js)

  startScreen.classList.remove('active');
  if (typeof gameChooserScreen !== 'undefined' && gameChooserScreen) gameChooserScreen.classList.remove('active');
  modeScreen.classList.remove('active');
  teamScreen.classList.remove('active');
  if (typeof settingsScreen !== 'undefined' && settingsScreen) settingsScreen.classList.remove('active');
  hideLeaderboard();
  hideCredits();
  gameOverScreen.classList.remove('active');
  if (typeof pauseScreen !== 'undefined') pauseScreen.classList.remove('active');
  newRecordMsgEl.style.display = 'none';
}

// NOCHMAL / WEITER: startet das Level, das finishLevel() ausgesucht hat
restartBtn.addEventListener('click', () => {
  const nextOne = nextLevel > currentLevel; // „WEITER“ ins nächste Level?
  if (teamMode) {
    // Nach Level 8 komplett neu starten → wieder bei Level 1 mit 1. Figur anfangen
    if (nextLevel === 0 && currentLevel > 0) {
      gameOverScreen.classList.remove('active');
      startNewTeamRun();
      return;
    }
    if (nextOne) {
      // Level 1–7 (Index 0–6): Jedes Level 1 Figur dazu wählen – Zeus inklusive
      if (nextLevel <= 6) {
        currentLevel = nextLevel;
        gameOverScreen.classList.remove('active');
        openTeamPickForLevel(true);
        return;
      }
    }
  }
  currentLevel = nextLevel;
  startGame(nextOne); // ⚡ Beim Weiter bleiben deine gesammelten Treffer für die Spezialkraft
});

// Haupt-GameLoop
let lastTime = spielZeit();

function gameLoop() {
  const now = spielZeit(); // ⏱️ Spieluhr: steht in der Pause still (state.js)
  const dt = Math.min((now - lastTime), 100);
  lastTime = now;

  // 🎥 Kamera nachführen, dann die Welt verschoben malen (kamera.js)
  updateCamera(now);
  ctx.save();
  ctx.translate(-camera.x, -camera.y);

  // 1. Hintergrund, Regen & Bäume und Figuren malen
  drawForest(now);
  drawWeather(now);
  drawActors(now);
  drawSpecials(now); // 🧌🌪️ Mini-Kobolde & Wirbelwolken (specials.js)
  drawGadgets(now); // 🎁 Gadgets & Leucht-Ringe (gadgets.js)
  drawAim(now); // 🎯 Fadenkreuz (zielen.js)
  zeichneTrefferfolgen(now);

  if (battleRunning() && !isPaused) {
    // 2. Matter.js Physik-Schritt
    Engine.update(engine, dt);

    // 3. Eigene Steuerung (WASD / Joystick), Fußballer, Computer & Bomben
    updatePlayerControls(); // 🕹️ WASD & Joystick-Bewegung (controls.js)
    updateFootballers();
    updateCpu(now); // 🤖 Computer-Figuren werfen (cpu.js)
    updateAim(now); // 🎯 Tempo messen & Ziel-Modus (zielen.js)
    updateSpecials(now); // ⚡ Riesenball lenken, Minis, Katzensprung (specials.js)
    updateGadgets(now); // 🎁 Erscheinen & Einsammeln (gadgets.js)
    updateBombs(now);
    aktualisiereTrefferfolgen(dt);
    if (typeof updateControlHud === 'function') updateControlHud(); // ⏱️ Schuss-Cooldown & Fähigkeiten auffrischen
  }

  // 4. Partikel malen
  drawParticles();
  ctx.restore(); // Ab hier: fest auf dem Bildschirm
  drawKameraHilfen(now); // 🗺️ Mini-Karte & 🔴 Rand-Pfeile (nur in der Riesen-Arena)
  drawLevelBanner(now); // 📣 „LEVEL 2“ (nur im Team-Modus, levels.js)

  requestAnimationFrame(gameLoop);
}

// Initialisierung
initPhysics();
resizeCanvas();
requestAnimationFrame(gameLoop);
