/**
 * 🎁 gadgets.js – Gadgets zum Einsammeln (Tobias' Wunsch!)
 *
 * Ab und zu erscheint zufällig ein Gadget auf dem Feld. Lauf hin und schnapp es dir –
 * aber Achtung: Die Computer-Gegner können es auch einsammeln!
 * Leicht (Normal) = viele Gadgets, schwer (Rangliste) = wenige.
 * Alle Zahlen stehen in config.js unter `gadgets`.
 */

let gadgets = [];      // Was gerade auf dem Feld liegt: { kind, rx, ry, born }
let gadgetTexts = [];  // Kurze Texte nach dem Einsammeln, z. B. „❤️ +20 Leben“
let nextGadgetAt = 0;  // Wann erscheint das nächste?

// Neues Gadget? Einfach hier eintragen! `use` passiert beim Einsammeln.
const GADGETS = {
  heart:  { icon: '❤️', color: '#fb7185', text: () => `+${GAME_CONFIG.gadgets.heal} Leben`,
    use: (name) => healActor(name, GAME_CONFIG.gadgets.heal) },
  shield: { icon: '🛡️', color: '#38bdf8', text: () => 'Schutzschild!',
    use: (name, now) => startGadgetEffect(name, 'shield', now + GAME_CONFIG.gadgets.shieldMs) },
  turbo:  { icon: '🚀', color: '#4ade80', text: () => 'Turbo!',
    use: (name, now) => startGadgetEffect(name, 'turbo', now + GAME_CONFIG.gadgets.turboMs) },
  power:  { icon: '💥', color: '#f97316', text: () => `${GAME_CONFIG.gadgets.power}× Schaden!`,
    use: (name, now) => startGadgetEffect(name, 'power', now + GAME_CONFIG.gadgets.powerMs) },
  energy: { icon: '⚡', color: '#facc15', text: () => `+${GAME_CONFIG.gadgets.energy} Energie`,
    use: (name) => {
      for (let i = 0; i < GAME_CONFIG.gadgets.energy && !specialReady(name); i++) chargeSpecial(name);
    } }
};

// Wie schwer ist die Runde? 0 = leicht, 1 = schwer
function gadgetDifficulty() {
  if (teamMode) return currentLevel / Math.max(1, levelList().length - 1);
  if (trophyMode) return 1;
  return setting('gadgets') === 'wenige' ? 1 : 0; // 🎁 Einstellungen: Viele = leicht, Wenige = schwer
}

// 🧪 Riesen-Arena: doppelt so viel Feld = doppelt so viele Gadgets, die auch länger liegen
function gadgetArea() { return isBigWorld() ? 2 : 1; }

// Mischt den leichten und den schweren Wert passend zur Schwierigkeit
function gadgetMix(easy, hard) {
  return easy + (hard - easy) * gadgetDifficulty();
}

function planNextGadget(now) {
  const { easyPauseMs, hardPauseMs } = GAME_CONFIG.gadgets;
  nextGadgetAt = now + gadgetMix(easyPauseMs, hardPauseMs) * (0.6 + Math.random() * 0.8) / gadgetArea();
}

// Bei jedem Spielstart: alles wegräumen (aus startGame)
function resetGadgets() {
  gadgets = [];
  gadgetTexts = [];
  for (const name in actors) actors[name].gadgetUntil = {};
  planNextGadget(performance.now());
}

function startGadgetEffect(name, kind, until) {
  actors[name].gadgetUntil = { ...actors[name].gadgetUntil, [kind]: until };
}

// Wirkt ein Gadget gerade noch bei dieser Figur?
function hasGadget(name, kind) {
  return (actors[name]?.gadgetUntil?.[kind] || 0) > performance.now();
}

function gadgetSpeed(name) { return hasGadget(name, 'turbo') ? GAME_CONFIG.gadgets.turbo : 1; }
function gadgetDamage(name) { return hasGadget(name, 'power') ? GAME_CONFIG.gadgets.power : 1; }

// Als Anteil vom Feld gespeichert: passt auch noch, wenn das Handy gedreht wird
function gadgetPos(gadget) { return { x: gadget.rx * width, y: gadget.ry * height }; }

// Ein zufälliges Gadget an einen freien Platz legen (nicht unter Joystick und Knöpfe)
function spawnGadget(now, kind) {
  const kinds = Object.keys(GADGETS);
  const gadget = { kind: kind || kinds[Math.floor(Math.random() * kinds.length)], born: now };
  for (let i = 0; i < 12; i++) {
    gadget.rx = 0.2 + Math.random() * 0.6;
    gadget.ry = 0.4 + Math.random() * 0.32; // Oben ist die Ziel-Anzeige
    const { x, y } = gadgetPos(gadget);
    const tooClose = Object.keys(actors).some(n => isAlive(n)
      && Math.hypot(actors[n].body.position.x - x, actors[n].body.position.y - y) < 100);
    if (!tooClose) break;
  }
  gadgets.push(gadget);
  const { x, y } = gadgetPos(gadget);
  spawnParticles(x, y, GADGETS[gadget.kind].color, 14);
  return gadget;
}

function canCollectGadget(name) {
  return isAlive(name) && !isHidden(name) && !isStunned(name) && !actors[name].jump;
}

function collectGadget(gadget, name, now) {
  const type = GADGETS[gadget.kind];
  const { x, y } = gadgetPos(gadget);
  type.use(name, now);
  gadgetTexts.push({ text: `${type.icon} ${type.text()}`, color: type.color, x, y, born: now });
  spawnParticles(x, y, type.color, 24);
  if (name === playerActor) playSound('gem');
}

// 🤖 Liegt ein Gadget in der Nähe? Dann läuft der Bot hin (aus moveCpuActor)
function nearbyGadget(name) {
  if (!canCollectGadget(name)) return null;
  const pos = actors[name].body.position;
  let best = null;
  let bestDist = GAME_CONFIG.gadgets.botRange;
  for (const gadget of gadgets) {
    const p = gadgetPos(gadget);
    const dist = Math.hypot(p.x - pos.x, p.y - pos.y);
    if (dist < bestDist) { best = p; bestDist = dist; }
  }
  return best;
}

// In jedem Bild: neue Gadgets, alte weg, Einsammeln prüfen
function updateGadgets(now) {
  const cfg = GAME_CONFIG.gadgets;
  if (now >= nextGadgetAt) {
    const off = !teamMode && setting('gadgets') === 'aus'; // 🚫 Einstellungen: keine Gadgets
    if (!off && gadgets.length < Math.round(gadgetMix(cfg.easyMax, cfg.hardMax) * gadgetArea())) spawnGadget(now);
    planNextGadget(now);
  }
  const reach = cfg.size / 2 + 34 * mapScale();
  gadgets = gadgets.filter((gadget) => {
    if (now - gadget.born > cfg.stayMs * (isBigWorld() ? 1.6 : 1)) return false;
    const { x, y } = gadgetPos(gadget);
    // Wer am nächsten dran ist, bekommt es – nicht, wer zuerst in der Liste steht
    let winner = null;
    let winnerDist = reach;
    for (const name in actors) {
      if (!canCollectGadget(name)) continue;
      const pos = actors[name].body.position;
      const dist = Math.hypot(pos.x - x, pos.y - y);
      if (dist < winnerDist) { winner = name; winnerDist = dist; }
    }
    if (!winner) return true;
    collectGadget(gadget, winner, now);
    return false;
  });
  gadgetTexts = gadgetTexts.filter(t => now - t.born < 1300);
}

// Gadgets, Leucht-Ringe um Figuren und Einsammel-Texte malen
function drawGadgets(now) {
  if (!battleRunning()) return;
  const cfg = GAME_CONFIG.gadgets;
  ctx.save();
  for (const gadget of gadgets) {
    const left = cfg.stayMs - (now - gadget.born);
    if (left < 2000 && Math.floor(now / 150) % 2) continue; // Blinkt, bevor es verschwindet
    const { x, y } = gadgetPos(gadget);
    const type = GADGETS[gadget.kind];
    ctx.beginPath();
    ctx.arc(x, y, cfg.size * 0.78 + Math.sin(now / 180) * 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.75)';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = type.color;
    ctx.stroke();
    drawEmoji(type.icon, x, y + Math.sin(now / 250) * 3, cfg.size);
  }
  for (const name in actors) {
    if (!isAlive(name)) continue;
    const { x, y } = actors[name].body.position;
    let radius = 38;
    for (const kind of ['shield', 'turbo', 'power']) {
      if (!hasGadget(name, kind)) continue;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.lineWidth = kind === 'shield' ? 5 : 3;
      ctx.strokeStyle = GADGETS[kind].color;
      ctx.stroke();
      drawEmoji(GADGETS[kind].icon, x + radius * 0.8, y - radius * 0.6, 18);
      radius += 9;
    }
  }
  for (const t of gadgetTexts) {
    const age = (now - t.born) / 1300;
    ctx.globalAlpha = Math.max(0, Math.min(1, 1.6 - age * 1.6));
    drawLabel(t.text, t.x, t.y - 30 - age * 35, { size: 22, weight: '900', fill: t.color, stroke: '#111827', lineWidth: 5 });
  }
  ctx.restore();
}
