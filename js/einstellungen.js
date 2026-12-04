/**
 * ⚙️ einstellungen.js – Eure Spiel-Einstellungen
 *
 * Arena, Größe, Gegner, Bot-Stärke, Gadgets und Ton. Alles bleibt nur auf
 * diesem Gerät gespeichert (localStorage). Das Menü dazu baut einstellungen-menue.js.
 *
 * ⚖️ Wichtig: Im Ranglisten-Modus gelten immer die festen Standard-Werte,
 * damit niemand seine Rangliste leichter stellen kann. Nur die Arena (das Aussehen)
 * darf man dort selbst wählen.
 */

const SETTINGS_KEY = 'lieberose_einstellungen_v1';

// Die Auswahl im Menü. Neue Einstellung = neuer Eintrag (der erste Wert ist der Standard).
const SETTING_CHOICES = {
  gross: [
    { value: false, label: 'Normal', icon: '🟩' },
    { value: true, label: 'Riesig (Test)', icon: '🧪' }
  ],
  gegner: [
    { value: 5, label: '5 Gegner', icon: '🤖×5' },
    { value: 3, label: '3 Gegner', icon: '🤖×3' },
    { value: 1, label: '1 Gegner', icon: '🤖×1' }
  ],
  staerke: [
    { value: 'normal', label: 'Normal', icon: '😐', wurfFaktor: 1 },
    { value: 'leicht', label: 'Leicht', icon: '😌', wurfFaktor: 1.45 },
    { value: 'schwer', label: 'Schwer', icon: '😈', wurfFaktor: 0.75 }
  ],
  gadgets: [
    { value: 'viele', label: 'Viele', icon: '🎁🎁' },
    { value: 'wenige', label: 'Wenige', icon: '🎁' },
    { value: 'aus', label: 'Aus', icon: '🚫' }
  ],
  ton: [
    { value: true, label: 'An', icon: '🔊' },
    { value: false, label: 'Aus', icon: '🔇' }
  ]
};

let settings = loadSettings();

function defaultSettings() {
  const s = { arena: GAME_CONFIG.arena };
  for (const key in SETTING_CHOICES) s[key] = SETTING_CHOICES[key][0].value;
  return s;
}

// Nur bekannte Werte übernehmen: kaputte oder alte Daten werden zum Standard
function loadSettings() {
  const s = defaultSettings();
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null'); } catch (e) {}
  if (!saved || typeof saved !== 'object') {
    try { saved = { arena: localStorage.getItem('lieberose_arena') }; } catch (e) { saved = {}; } // Arena aus Version 4.2
  }
  if (GAME_CONFIG.arenas.some(a => a.id === saved.arena)) s.arena = saved.arena;
  for (const key in SETTING_CHOICES) {
    if (SETTING_CHOICES[key].some(c => c.value === saved[key])) s[key] = saved[key];
  }
  return s;
}

function saveSettings() {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
}

// Der Wert, der gerade im Spiel gilt: in der Rangliste immer der Standard
function setting(key) {
  const ranked = typeof trophyMode !== 'undefined' && trophyMode;
  if (ranked && key !== 'arena' && key !== 'ton') return SETTING_CHOICES[key][0].value;
  return settings[key];
}

function settingChoice(key) {
  return SETTING_CHOICES[key].find(c => c.value === setting(key)) || SETTING_CHOICES[key][0];
}
