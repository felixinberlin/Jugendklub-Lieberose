/**
 * 🎬 credits.js – Der Abspann: Alle Wünsche der Kinder, wie im Kino
 *
 * Jeder Wunsch, der ins Spiel kommt, bekommt hier eine Zeile und eine
 * neue Versionsnummer. Neuer Wunsch? → Unten in WISHES eintragen und
 * GAME_VERSION hochzählen (z. B. 2.22 → 2.23).
 */

const GAME_VERSION = '4.10';
const REPO_URL = 'https://github.com/felixinberlin/Jugendklub-Lieberose';

const WISHES = [
  { workshop: '🎪 Workshop 1 · 8.–9. Oktober' },
  { v: '1.0', text: 'Das allererste Spiel 🚀' },
  { v: '1.1', text: 'Regenbogen-Hintergrund 🌈' },
  { v: '1.2', text: 'Echte Physik – alles hüpft und fliegt' },
  { v: '1.3', text: 'Kobold 🧌 links, Maispflanze 🌽 rechts' },
  { v: '1.4', text: 'Der Mais wirft Bomben 💣' },
  { v: '1.5', text: 'Kobold und Mais werfen sich Bomben zu' },
  { v: '1.6', text: 'Handy schütteln = Bomben werfen 📳' },
  { v: '1.7', text: 'Antippen = werfen, Ziehen = ausweichen 👆' },
  { v: '1.8', text: 'Der Lieberoser Zauberwald 🌲🌙' },
  { workshop: '🎪 Workshop 2 · 13. Oktober' },
  { v: '2.0', text: 'Neue Figur: die Katze 🐱' },
  { v: '2.1', text: 'Tag statt Nacht ☀️ mit Schmetterlingen 🦋' },
  { v: '2.2', text: 'Es regnet 🌧️ – und unten wachsen Bäume 🌱🌳' },
  { v: '2.3', text: 'Wolke antippen = Regen, Sonne antippen = Nacht 🌙' },
  { v: '2.4', text: 'Breitbild für Beamer und Handy quer 🖥️' },
  { v: '2.5', text: 'Treffer-Zähler für jede Figur 🎯💥' },
  { v: '2.6', text: 'Neue Figur: die Maus 🐭 – sie wirft Käse 🧀' },
  { v: '2.7', text: 'Neue Figur: der Goblin 👺 – er wirft Feuer 🔥' },
  { v: '2.8', text: 'Neue Figur: Musiala ⚽' },
  { v: '2.9', text: 'Musiala zieht ein Trikot an 👕' },
  { v: '2.10', text: 'Musiala dribbelt über das Feld 🏃' },
  { v: '2.11', text: 'Six seven! 🤲' },
  { v: '2.12', text: 'Lebensleiste ❤️ – wer zu oft getroffen wird, ist raus 💀' },
  { v: '2.13', text: 'Raus nach 20 Treffern – Bomben treffen jeden im Weg' },
  { v: '2.14', text: 'Figur auswählen 🎮 – die anderen spielt der Computer 🤖' },
  { v: '2.15', text: 'Level! 🏅 Erst 3, dann 5 (Level 3 war zu schwer 😅)' },
  { v: '2.16', text: 'Team-Modus ⚔️ – rote Gegner, 8 Level, immer mehr Gegner' },
  { v: '2.17', text: 'Leben auswählen: 5, 10, 20 oder 50 💀' },
  { v: '2.18', text: 'Spezialkräfte ⚡ Riesenball, Mini-Kobolde, Wirbelsprung' },
  { v: '2.19', text: 'Spezialkraft-Knopf – lädt mit 20 Treffern auf' },
  { v: '2.20', text: 'Popcorn-Attacke 🍿 und Feuerspeer 🔥' },
  { v: '2.21', text: 'Goldsack 💰 mit Goldmünzen 🪙, Maiskörner und Fische 🐟' },
  { v: '2.22', text: 'Turbo 🚀 bei vielen Figuren – und dieser Abspann 🎬' },
  { v: '2.23', text: 'Abspann-Knopf auch auf dem Startbildschirm 🎬' },
  { v: '2.24', text: 'Die Maus kann sich verstecken 🐭🕳️ – 6 Sekunden kein Schaden' },
  { v: '2.25', text: 'Spezialkraft-Treffer bleiben fürs nächste Level ⚡➡️' },
  { v: '2.26', text: 'Spezialkräfte werden am Anfang erklärt 📖⚡' },
  { v: '2.27', text: 'Link zum Code für Eltern 👨‍👩‍👧' },
  { v: '2.28', text: 'Schlaue Computer-Gegner 🤖 – bewegen sich, wehren ab & flüchten vor dem Riesenball ⚽' },
  { v: '2.29', text: 'Tobis Wunsch: der Drache 🐉 mit Kratzspur 🐾 und Drachenbiss 🦷' },
  { v: '2.30', text: 'Pokal-Modus 🏆, Rangliste 🥇 & im Team jedes Level 1 Figur dazu ⚔️' },
  { v: '2.31', text: 'Action-Steuerung im Querformat 🕹️: Joystick/WASD, runder Schieß-Knopf/Linksklick & Fähigkeit auf F ⚡' },
  { v: '2.32', text: 'Eigene Angriffs-Sounds 🪙🍿, 50 Leben im Pokal-Modus, größere Map 🗺️ & Spieler-Rangliste mit Namen 🏆' },
  { v: '2.33', text: 'GOAT #10 🐐, schlaue Pro-Bots 🤖, Pokal-Reset & Donnergott ZEUS ⚡ (40 🏆)' },
  { v: '2.34', text: 'Lamine Yamal #19 🌟 mit GOAT-Kombo (20 Treffer) 🤝⚽, edle Pro-Skins ✨, Vollbild ⛶, 7-Tage-Namenssperre ⚙️, Pause im Normal-Modus ⏸️ & 1-Match-Solo 🎯' },
  { v: '2.35', text: 'Team-Bots mit Klick-Wechsel 🤖👆 & 19 Mega-Combos (Kobold wirft Mais 🧌🌽, Drache+Goblin Brand-Aura 🐉👺🔥 uvm.!) 💥' },
  { v: '2.36', text: 'Pokale 🏆 & Punkte 🎯 bleiben beim Neuladen im Browser gespeichert – mit „Auf 0 setzen“-Knopf 🔄' },
  { v: '2.37', text: 'Exakte Werte für alle 8 Figuren 📊, Yamals Sternen-Explosion in der Mitte (12 Schaden) 🌟💥, 5 Popcorn je 4 Schaden 🍿, Dreizack 10 Schaden 🔱, Blitzregen 5 Schaden 🌩️ & Wirbel 5 Schaden 🌪️' },
  { v: '2.38', text: 'Interaktiver Kino-Abspann 🎬 (Spulen, Tempo 1x/2x/4x, Pause) & die große Ehren-Rolle für Kevin, Felix, Skoogi & Grit! 🎮🐶' },
  { v: '2.39', text: 'Tobias\' Wunsch: die Fledermaus 🦇 mit Blutsaugen 🩸 – klaut Gegnern Leben und heilt sich selbst ❤️' },
  { v: '2.40', text: 'Faire Kämpfe ⚖️: gleich große Teams, Bots greifen alle gleich oft an & kämpfen weiter, bis nur einer übrig ist 🤖 · Rangliste nur mit echten Spielern 🏆 · kein Auf-0-Setzen mehr 🔒' },
  { v: '2.41', text: 'Größere Map 🗺️ – mehr Platz zum Kämpfen auf dem Handy 📱 & neues Design: wütender Kobold mit gezackter Klinge 😠🗡️' },
  { v: '2.42', text: 'Kobold als ganze Figur ohne Kreis 😠🗡️ · Fledermaus: 100 Leben, 1,7 Schaden alle 1,2 Sekunden 🦇' },
  { v: '2.43', text: 'Dein Spielername bleibt gespeichert – auch wenn du den Tab schließt 💾👤' },
  { v: '2.44', text: 'Neues Design: feuerspeiender Drache im Feuersturm 🐉🔥 & wütender Mais mit Lanze 🌽😡' },
  { v: '2.45', text: 'Der Drache hat ganze Flügel 🪽 – sie schlagen hoch und runter, beim Fliegen extra schnell 🐉' },
  { v: '2.46', text: 'Aufgeräumtes Hauptmenü: ☰-Knopf oben rechts mit Einstellungen, Punkten & Abspann · „Alle zusammen“ ist raus 🧹' },
  { v: '2.47', text: 'Neue Designs: wilde Katze mit Stachelkeule 🐱🔥 & Goblin als Lava-Dämon mit Dreizack 👺🔱' },
  { v: '2.48', text: 'Auf dem Handy herausgezoomt 🔭📱 – viel mehr Platz zum Kämpfen' },
  { v: '2.49', text: 'Ziel-Modus 🎯: gedrückt halten = besser zielen, TAB oder 🎯-Knopf wechselt den Gegner' },
  { v: '2.50', text: 'Hauptmenü nur im Hochformat 📱↕️, noch mehr Platz auf dem Handy 🔭 & zufällige Bot-Figuren 🎲' },
  { v: '2.51', text: 'Neues Design: Kriegermaus mit Stachelhelm und Lanze 🐭⚔️' },
  { v: '2.52', text: '🎯-Knopf rechts oben, Bots greifen Figuren mit viel Leben öfter an ❤️, Menü bildschirmfüllend & immer hochkant 📱, ruhigere Drachenflügel 🐉' },
  { v: '2.53', text: 'Neue Kampf-Fledermaus 🦇 mit wippenden Flügeln, wirft abwechselnd Speer 🗡️ & Stachelkugel ⛓️ · neuer Zeus im Götter-Sturm ⚡' },
  { v: '2.54', text: 'Neue Designs für die zwei Fußballer: GOAT im Sturmlicht ⚽⚡ & Yamal als goldener Fußballheld 🌟' },
  { v: '2.55', text: 'Das Spiel hat einen Namen: THE FIGHTZONE 🥊⚡' },
  { v: '2.56', text: 'Neuer Hintergrund im Hauptmenü & auf der Map: Samurai-Arena unter dem roten Blutmond 🌕⛩️' },
  { v: '2.57', text: 'Alle schießen mit ihren eigenen Waffen ⚔️: Klinge 🗡️, Lanze, Stachelkeule 🏏, Hackmesser-Lanze 🪓, Lava-Dreizack 🔱 & Feuerball 🔥' },
  { v: '2.58', text: 'Größere, gut sichtbare Waffen ⚔️ & saubere Figuren-Kacheln ohne Kraft-Zeichen' },
  { v: '2.61', text: 'Wunsch per WhatsApp 📱: Online-Rangliste ☁️🏆 für alle Handys – mit coolen Zufalls-Namen 🎲, ohne echte Namen 🛡️ & ohne 0-Punkte-Einträge 🧹' },
  { v: '2.62', text: 'Neues Zielen 🎯: gepunktete Flugbahn, Aufladen & freies Zielen (Q) – dazu Kobold-Bomben 💣, explodierendes Popcorn 🍿 & Feuer-Schaden 🔥' },
  { v: '2.63', text: 'Donnergott ZEUS ⚡ ist für alle frei wählbar – ganz ohne Pokale 🔓' },
  { v: '2.64', text: 'ZEUS ⚡ darf jetzt in JEDEM Team-Level ins Team – nicht erst in Level 7 ⚔️' },
  { v: '2.65', text: 'Helden-Karten zum Antippen 🃏✨ mit DPS, Treff-Hitbox, Ausgleichs-Kräften & Druck-Tabelle 🖨️✏️' },
  { v: '2.66', text: 'Namens-Baukasten 🎲🛠️ mit Adjektiven & Verben (Mutiger, Flinker, Kickt, Fliegt uvm.) zum Selbst-Kombinieren ✨' },
  { v: '2.67', text: 'Drucktabelle optimiert: Passt jetzt millimetergenau auf 1 einzige DIN A4-Seite 🖨️📄' },
  { workshop: '🎪 Workshop 3 · 10. November' },
  { v: '3.0', text: 'Wähle deine erste Figur: Mais, Katze oder Maus 🎁 · Seltenheiten in euren Farben ✨ · GOAT heißt wieder Musialla ⚽' },
  { v: '3.1', text: 'Unser Kisten-Shop 🛍️📦: braun, blau, Gold & strahlende God-Kiste · 20 Juwelen gegen 5K Coins 💎🪙' },
  { v: '3.2', text: 'Kisten mit 4, 8, 16 & 50 Items 📦 · God-Kiste mit 3× Glück ✨ · Preise kurz als 1.5K, 3K & 7.5K Coins 🪙' },
  { v: '3.3', text: 'Neues Hauptmenü nach eurer Bildvorlage 🎮 · Querformat ohne Scrollen, Arena-Hintergrund & Figuren per Knopfdruck 👆' },
  { v: '3.4', text: 'Charaktere nach Seltenheit sortiert 👆 · Divine glänzt ✨ · alle laufen gleich schnell · Mais wirft seine Lanze & Kobold seine Klinge 🗡️' },
  { v: '3.5', text: '200 Münzen pro Sieg 🪙 · Normal zusätzlich 1 Pokal 🏆 · ohne Team-Modus, Pause & Lebensauswahl · Waffen fliegen durcheinander ⚔️' },
  { v: '3.6', text: 'Profil nur für deinen Spitznamen 👤 · Einstellungen extra ⚙️ · neue Werte für Schaden, Wurfpausen & Tempo aller zehn Charaktere ⚔️' },
  { v: '3.7', text: 'Kisten öffnen 📦: Münzen, Juwelen, Charaktere & eigene XP ⭐ · Upgrades für 10, 20, 40 … XP bis Level 16 ⬆️' },
  { v: '3.8', text: 'Leben nach Seltenheit ❤️ · +0,1 Schaden pro Level ⬆️ · Kisten öffnen sich mit einzelnen Überraschungen 📦 · täglich gratis nach 24 Stunden 🎁 · direkt spielen & kleinere Knöpfe 🎮' },
  { workshop: '🎪 Workshop 4 · 1. Dezember' },
  { v: '4.0', text: 'Tobias\' Wunsch: Gadgets 🎁 erscheinen zufällig – Herz ❤️, Schild 🛡️, Turbo 🚀, Doppel-Schaden 💥 & Energie ⚡ · leicht = mehr Gadgets' },
  { v: '4.1', text: 'Neue Divine-Figur: HADES 💀 mit Zweizack 🔱, grünem Seelenfeuer 💚 & Geister-Jagd 👻' },
  { v: '4.2', text: 'Arena wählen 🗺️: Zauberwald ☀️ ist zurück, auch bei Nacht 🌙, oder die Samurai-Arena ⛩️' },
  { v: '4.3', text: 'Neue Einstellungen ⚙️: Gegner, Bot-Stärke, Gadgets & Ton · 🧪 RIESEN-ARENA zum Testen: Kamera folgt dir, Wischen = umschauen 👆, Mini-Karte 🗺️ & rote Pfeile zu den Gegnern 🔴' },
  { v: '4.4', text: 'Pause ⏸️ ist zurück: Weiter, Neu starten oder ab ins Hauptmenü 🏠 · wer raus ist, hat Ruhe 🤫 · Statistik nach jeder Runde: Platz, Zeit, Schaden, Treffer & K.o.s 📊' },
  { v: '4.5', text: 'Riesig für alle Arenen 🗺️: auch die Samurai-Arena wird zum breiten Panorama ⛩️' },
  { v: '4.6', text: 'Spiel-Auswahl beim Start 🕹️ & neue Kartensammler-Demo 🃏👑 mit Gold-Boxen, Hefter, Ehren-Vitrine & Tausch-Markt!' },
  { v: '4.7', text: '300 Sammelkarten aus 6 Welten 🐉🌿🌀⚡, Open-Source-Motive, Aufreiß-Animationen ✂️✨, Geheimkarten 🔒, 12 geheime Positions-Kombos 🔮 & Anleitung 📖' },
  { v: '4.8', text: 'Großer 3×3-Kombo-Tisch (9 Plätze!) 🪑 mit 14 Positions-Kombos, leichtem Ziehen zwischen Hefter & Tisch ✋ & kompaktem Hefter mit Schnell-Filtern 🔍' },
  { v: '4.9', text: 'Lebendige 5-Schichten-Kartenanimationen ✨ mit SVG, CSS & Anime.js (Flügelschlag, Schweben, Morphen, Element-Funken, Seltenheits-Auren & Glitzer) 🐉🔥⚡' },
  { v: '4.10', text: 'Gemeinsamer Spielername 👤 & Online-Rangliste 🏆 für Fightzone und Kartensammler!' }
];

// Abspann-Inhalt einmal beim Laden bauen
function buildCredits() {
  let html = '<p class="credits-title">🎬 THE FIGHTZONE</p>' +
    `<p class="credits-version">Version ${GAME_VERSION}</p>` +
    '<p class="credits-sub">Ein Spiel vom Jugendklub Lieberose 🏰</p>' +
    '<p class="credits-head">✨ Eure Wünsche & Spielversionen ✨</p>';
  for (const w of WISHES) {
    html += w.workshop
      ? `<p class="credits-workshop">${w.workshop}</p>`
      : `<p class="credits-wish"><span class="credits-v">v${w.v}</span> ${w.text}</p>`;
  }
  html += '<p class="credits-head">👑 Chef des Spieldesigns</p>' +
    '<p class="credits-wish"><b>Kevin</b> 🎮✨<br><small style="color:#94a3b8">Hat die Session geleitet, Prompts selbst geschrieben & Ideen von zu Hause mitgebracht!</small></p>' +
    '<p class="credits-head">🧪 Head of Working Systems & Cheftester</p>' +
    '<p class="credits-wish"><b>Felix</b> (der andere Felix!) 🕹️🔍<br><small style="color:#94a3b8">Härtetest aller Systeme & unermüdlicher Spieletester</small></p>' +
    '<p class="credits-head">💡 Co-Designer & Test-Crew</p>' +
    '<p class="credits-wish">Die Kinder vom Jugendklub Lieberose 🏰</p>' +
    '<p class="credits-head">🍲 Chefin der Küche & Club-DJ</p>' +
    '<p class="credits-wish"><b>Grit</b> 🍲🎧🎶<br><small style="color:#94a3b8">Die leckerste Verpflegung & beste Musik am Mischpult</small></p>' +
    '<p class="credits-head">🐶 Haupt-Investor</p>' +
    '<p class="credits-wish"><b>Hund Skoogi</b> 🦴🥩🐾<br><small style="color:#94a3b8">Treuer Begleiter, Seelentröster & Gute-Laune-Großinvestor</small></p>' +
    '<p class="credits-head">⌨️ Live-Programmierung</p>' +
    '<p class="credits-wish">Felix & Antigravity KI auf der Bühne 🤖💻</p>' +
    '<p class="credits-head">👨‍👩‍👧 Für Eltern</p>' +
    `<p class="credits-wish">Der ganze Code ist quelloffen:<br><a class="credits-link" href="${REPO_URL}" target="_blank" rel="noopener">github.com/felixinberlin/Jugendklub-Lieberose</a></p>` +
    '<p class="credits-end">Danke fürs Spielen! Bis nach den Ferien in 2 Wochen! ❤️🏰</p>';
  creditsRoll.innerHTML = html;
  versionEl.textContent = `v${GAME_VERSION}`;
}

// ---------- 🎬 Interaktive Abspann-Steuerung (Vor-/Zurückspulen, Tempo, Pause) ----------
const creditsRewindBtn = document.getElementById('creditsRewindBtn');
const creditsPauseBtn = document.getElementById('creditsPauseBtn');
const creditsSpeedBtn = document.getElementById('creditsSpeedBtn');
const creditsCloseBtn = document.getElementById('creditsCloseBtn');

let creditsSpeed = 1; // 1 = 1x, 2 = 2x, 4 = 4x, -2.5 = Zurückspulen
let isCreditsPaused = false;
let creditsRaf = null;
let lastCreditsTime = performance.now();
let userScrollTimer = null;
let isUserScrolling = false;

function updateCreditsUi() {
  if (creditsPauseBtn) {
    creditsPauseBtn.textContent = isCreditsPaused ? '▶️ Weiter' : '⏸️ Pause';
    creditsPauseBtn.classList.toggle('active', isCreditsPaused);
  }
  if (creditsRewindBtn) {
    creditsRewindBtn.classList.toggle('active', creditsSpeed < 0 && !isCreditsPaused);
  }
  if (creditsSpeedBtn) {
    const sp = creditsSpeed > 0 ? creditsSpeed : 1;
    creditsSpeedBtn.textContent = `⏩ ${sp}x`;
    creditsSpeedBtn.classList.toggle('active', creditsSpeed > 1 && !isCreditsPaused);
  }
}

function creditsLoop(now) {
  if (!creditsScreen.classList.contains('active')) return;
  const dt = Math.min(100, now - lastCreditsTime);
  lastCreditsTime = now;

  if (!isCreditsPaused && !isUserScrolling) {
    const pxPerSec = 48 * creditsSpeed;
    creditsScreen.scrollTop += (pxPerSec * dt) / 1000;

    // Am oberen Rand angekommen beim Zurückspulen
    if (creditsScreen.scrollTop <= 0 && creditsSpeed < 0) {
      creditsScreen.scrollTop = 0;
      creditsSpeed = 1;
      isCreditsPaused = true;
      updateCreditsUi();
    }
  }

  creditsRaf = requestAnimationFrame(creditsLoop);
}

function onUserScrollActivity() {
  isUserScrolling = true;
  clearTimeout(userScrollTimer);
  userScrollTimer = setTimeout(() => {
    isUserScrolling = false;
    lastCreditsTime = performance.now();
  }, 1400);
}

creditsScreen.addEventListener('wheel', onUserScrollActivity, { passive: true });
creditsScreen.addEventListener('touchstart', onUserScrollActivity, { passive: true });
creditsScreen.addEventListener('touchmove', onUserScrollActivity, { passive: true });
creditsScreen.addEventListener('scroll', onUserScrollActivity, { passive: true });

if (creditsRewindBtn) {
  creditsRewindBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    initAudio();
    if (creditsSpeed < 0 && !isCreditsPaused) {
      creditsSpeed = 1; // Wieder vorwärts
    } else {
      creditsSpeed = -2.5; // Rückwärts spulen
      isCreditsPaused = false;
      isUserScrolling = false;
      lastCreditsTime = performance.now();
    }
    updateCreditsUi();
  });
}

if (creditsPauseBtn) {
  creditsPauseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    initAudio();
    if (isCreditsPaused) {
      if (creditsSpeed < 0) creditsSpeed = 1; // Vorwärts fortsetzen
      isCreditsPaused = false;
      isUserScrolling = false;
      lastCreditsTime = performance.now();
    } else {
      isCreditsPaused = true;
    }
    updateCreditsUi();
  });
}

if (creditsSpeedBtn) {
  creditsSpeedBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    initAudio();
    isCreditsPaused = false;
    isUserScrolling = false;
    lastCreditsTime = performance.now();
    if (creditsSpeed === 1) creditsSpeed = 2;
    else if (creditsSpeed === 2) creditsSpeed = 4;
    else creditsSpeed = 1;
    updateCreditsUi();
  });
}

if (creditsCloseBtn) {
  creditsCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    hideCredits();
  });
}

// 🎬 Abspann starten
function showCredits() {
  creditsScreen.classList.add('active');
  creditsScreen.scrollTop = 0;
  creditsSpeed = 1;
  isCreditsPaused = false;
  isUserScrolling = false;
  updateCreditsUi();
  lastCreditsTime = performance.now();
  if (creditsRaf) cancelAnimationFrame(creditsRaf);
  creditsRaf = requestAnimationFrame(creditsLoop);
}

function hideCredits() {
  if (creditsRaf) {
    cancelAnimationFrame(creditsRaf);
    creditsRaf = null;
  }
  clearTimeout(userScrollTimer);
  creditsScreen.classList.remove('active');
}

buildCredits();
creditsBtn.addEventListener('click', showCredits);
document.getElementById('creditsStartBtn').addEventListener('click', showCredits);

// Antippen auf den Hintergrund schaltet Pause/Weiter um (Links und Knöpfe bleiben normal klickbar!)
creditsScreen.addEventListener('click', (event) => {
  if (event.target.closest('a') || event.target.closest('.credits-controls')) return;
  initAudio();
  isCreditsPaused = !isCreditsPaused;
  if (!isCreditsPaused) {
    if (creditsSpeed < 0) creditsSpeed = 1;
    isUserScrolling = false;
    lastCreditsTime = performance.now();
  }
  updateCreditsUi();
});
