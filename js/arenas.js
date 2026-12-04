/**
 * 🗺️ arenas.js – Wo wird gekämpft?
 *
 * Die Liste steht in config.js (`arenas`). Neue Arena = neuer Eintrag:
 *   mit `image` → ein Bild als Hintergrund (z. B. die Samurai-Arena)
 *   ohne `image` → der gemalte Zauberwald, `dayMode` sagt Tag oder Nacht
 * Der Knopf im Hauptmenü schaltet weiter. Die Wahl bleibt auf diesem Gerät gespeichert.
 */

const ARENA_KEY = 'lieberose_arena';
const arenaImg = new Image(); // Bild der aktuellen Arena (forest.js malt es)
let arenaId = loadArenaId();

function loadArenaId() {
  let saved = null;
  try { saved = localStorage.getItem(ARENA_KEY); } catch (e) {}
  return GAME_CONFIG.arenas.some(a => a.id === saved) ? saved : GAME_CONFIG.arena;
}

function currentArena() {
  return GAME_CONFIG.arenas.find(a => a.id === arenaId) || GAME_CONFIG.arenas[0];
}

// true = Bild-Arena: kein Himmel zum Antippen, kein Regen
function arenaHasImage() {
  return Boolean(currentArena().image);
}

function chooseArena(id) {
  if (!GAME_CONFIG.arenas.some(a => a.id === id)) return;
  arenaId = id;
  try { localStorage.setItem(ARENA_KEY, id); } catch (e) {}
  applyArena();
}

// Einstellungen der Arena übernehmen und Knopf + Menü-Hintergrund anpassen
function applyArena() {
  const arena = currentArena();
  if (typeof arena.dayMode === 'boolean') GAME_CONFIG.dayMode = arena.dayMode;
  if (arena.image && !arenaImg.src.endsWith(arena.image)) arenaImg.src = arena.image;
  if (typeof initForest === 'function' && width) initForest(); // Wald in den richtigen Farben
  const btn = document.getElementById('mainArenaBtn');
  if (btn) {
    document.getElementById('mainArenaIcon').textContent = arena.icon;
    document.getElementById('mainArenaName').textContent = arena.name;
    btn.setAttribute('aria-label', `Arena: ${arena.name}. Antippen für die nächste Arena`);
  }
  const start = document.getElementById('startScreen');
  if (start) start.dataset.arena = arena.image ? 'bild' : (GAME_CONFIG.dayMode ? 'wald-tag' : 'wald-nacht');
}

// 👆 Knopf im Hauptmenü: nächste Arena
function nextArena() {
  const list = GAME_CONFIG.arenas;
  const i = list.findIndex(a => a.id === currentArena().id);
  chooseArena(list[(i + 1) % list.length].id);
  initAudio();
  playSound(arenaHasImage() ? 'boom' : (GAME_CONFIG.dayMode ? 'day' : 'night'));
}

// ☀️🌙 Sonne/Mond im Wald angetippt: passende Wald-Arena merken
function arenaFollowDayMode() {
  const match = GAME_CONFIG.arenas.find(a => !a.image && a.dayMode === GAME_CONFIG.dayMode);
  if (match && !arenaHasImage()) chooseArena(match.id);
}

document.getElementById('mainArenaBtn')?.addEventListener('click', nextArena);
applyArena();
