/**
 * 🎥 kamera.js – Die Kamera für die 🧪 Riesen-Arena
 *
 * Normal passt die ganze Welt auf den Bildschirm: Die Kamera steht still bei (0, 0).
 * In der riesigen Arena ist die Welt größer (config.js: bigArena), dann
 *   🎥 folgt die Kamera deiner Figur,
 *   👆 wischst du über eine freie Stelle, schaust du dich um (danach geht es zurück),
 *   🗺️ zeigt die Mini-Karte unten alle Figuren und Gadgets (Antippen = dort hinschauen),
 *   🔴 zeigen Pfeile am Rand, wo Gegner außerhalb des Bildschirms sind.
 *
 * Welt-Punkt → Bildschirm: worldToScreen(x, y). Finger → Welt: screenToWorld(clientX, clientY).
 */

let camera = { x: 0, y: 0 };            // Linke obere Ecke des sichtbaren Ausschnitts (Welt-Pixel)
let viewWidth = 360, viewHeight = 640;  // So viel Welt passt auf den Bildschirm (setzt resizeCanvas)
let weltMass = { w: 1, h: 1 };          // Wie oft der Bildschirm in die Welt passt
let kameraBlick = null;                 // Umschauen: { x, y, bis } = Mitte des Blicks
let kameraZug = null;                   // Laufendes Wischen oder Karten-Tippen
let kameraFolgt = null;                 // Zuschauen: Wen zeigt die Kamera, wenn du raus bist?
let letzteKnopfKamera = '';

// Wie groß soll die Welt sein? Riesig nur, wenn eingestellt (in der Rangliste nie)
function worldScale() {
  return setting('gross') ? GAME_CONFIG.bigArena : { w: 1, h: 1 };
}

function isBigWorld() {
  return weltMass.w > 1 || weltMass.h > 1;
}

// Vor jeder Runde: Passt die Weltgröße zur Einstellung? Sonst neu aufbauen.
function applyWorldSize() {
  const s = worldScale();
  if (s.w !== weltMass.w || s.h !== weltMass.h) resizeCanvas();
}

function screenToWorld(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return { x: (clientX - rect.left) / viewZoom() + camera.x, y: (clientY - rect.top) / viewZoom() + camera.y };
}

function worldToScreen(x, y) {
  return { x: (x - camera.x) * viewZoom(), y: (y - camera.y) * viewZoom() };
}

const klemme = (wert, min, max) => Math.max(min, Math.min(max, wert));

// Welche Welt-Stelle soll in der Bildschirm-Mitte sein?
function kameraFokus() {
  if (kameraBlick) return kameraBlick;
  let name = playerActor && isAlive(playerActor) ? playerActor : null;
  if (!name) {
    if (!kameraFolgt || !isAlive(kameraFolgt)) kameraFolgt = Object.keys(actors).find(isAlive) || null;
    name = kameraFolgt;
  }
  return name ? actors[name].body.position : { x: width / 2, y: height / 2 };
}

// In jedem Bild (game.js). sofort = ohne Gleiten, z. B. beim Rundenstart
function updateCamera(now, sofort = false) {
  if (!isBigWorld()) {
    camera.x = camera.y = 0;
    kameraBlick = null;
  } else {
    if (kameraBlick && !kameraZug && now > kameraBlick.bis) kameraBlick = null;
    const fokus = kameraFokus();
    const zielX = klemme(fokus.x - viewWidth / 2, 0, width - viewWidth);
    const zielY = klemme(fokus.y - viewHeight / 2, 0, height - viewHeight);
    const weich = sofort || kameraZug ? 1 : GAME_CONFIG.bigArena.follow;
    camera.x += (zielX - camera.x) * weich;
    camera.y += (zielY - camera.y) * weich;
  }
  // Die Figuren-Knöpfe liegen auf dem Bildschirm: mit der Kamera mitschieben
  const stand = `${Math.round(camera.x)}|${Math.round(camera.y)}`;
  if (stand !== letzteKnopfKamera || sofort) {
    letzteKnopfKamera = stand;
    placeActorButtons();
  }
}

function placeActorButtons() {
  for (const name in actors) {
    const button = actorBtn(name);
    const body = actors[name].body;
    if (!button || !body) continue;
    const p = worldToScreen(body.position.x, body.position.y);
    button.style.left = `${p.x}px`;
    button.style.top = `${p.y}px`;
  }
}

// ---------- 🗺️ Mini-Karte und 🔴 Rand-Pfeile (Bildschirm-Koordinaten, nach der Welt gemalt) ----------
function miniKarte() {
  const vz = viewZoom();
  const w = Math.min(GAME_CONFIG.bigArena.mapWidth / vz, viewWidth * 0.34);
  const h = w * height / width;
  return { x: (viewWidth - w) / 2, y: viewHeight - h - 8 / vz, w, h };
}

function inMiniKarte(v) {
  const k = miniKarte();
  return v.x >= k.x - 6 && v.x <= k.x + k.w + 6 && v.y >= k.y - 6 && v.y <= k.y + k.h + 6;
}

function drawKameraHilfen(now) {
  if (!isBigWorld() || (!isPlaying && !spectating)) return;
  drawRandPfeile(now);
  drawMiniKarte();
}

function drawRandPfeile(now) {
  const vz = viewZoom();
  const rand = 26 / vz;
  const cx = viewWidth / 2, cy = viewHeight / 2;
  for (const name in actors) {
    if (name === playerActor || !isAlive(name) || isHidden(name)) continue;
    const pos = actors[name].body.position;
    const sx = pos.x - camera.x, sy = pos.y - camera.y;
    if (sx > -10 && sx < viewWidth + 10 && sy > -10 && sy < viewHeight + 10) continue; // sichtbar
    const dx = sx - cx, dy = sy - cy;
    const f = Math.min((viewWidth / 2 - rand) / Math.abs(dx || 1e-6), (viewHeight / 2 - rand) / Math.abs(dy || 1e-6));
    const ex = cx + dx * f, ey = cy + dy * f;
    const winkel = Math.atan2(dy, dx);
    const r = 15 / vz;
    ctx.save();
    ctx.translate(ex, ey);
    ctx.globalAlpha = 0.85 + Math.sin(now / 220) * 0.1;
    ctx.rotate(winkel);
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); // Pfeilspitze zeigt nach außen, zum Gegner
    ctx.moveTo(r + 9 / vz, 0);
    ctx.lineTo(r - 2 / vz, -7 / vz);
    ctx.lineTo(r - 2 / vz, 7 / vz);
    ctx.fill();
    ctx.rotate(-winkel);
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172acc';
    ctx.fill();
    ctx.lineWidth = 2.5 / vz;
    ctx.strokeStyle = '#ef4444';
    ctx.stroke();
    drawEmoji(actorEmoji(name), 0, 0, 17 / vz);
    ctx.restore();
  }
}

function drawMiniKarte() {
  const k = miniKarte();
  const vz = viewZoom();
  const sx = k.w / width, sy = k.h / height;
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = '#0f172aaa';
  ctx.strokeStyle = '#ffffffaa';
  ctx.lineWidth = 1.5 / vz;
  ctx.fillRect(k.x, k.y, k.w, k.h);
  ctx.strokeRect(k.x, k.y, k.w, k.h);
  // Was du gerade siehst
  ctx.strokeStyle = '#ffde59';
  ctx.strokeRect(k.x + camera.x * sx, k.y + camera.y * sy, viewWidth * sx, viewHeight * sy);
  // 🎁 Gadgets
  ctx.fillStyle = '#4ade80';
  for (const g of gadgets) {
    ctx.beginPath();
    ctx.arc(k.x + g.rx * k.w, k.y + g.ry * k.h, 2.5 / vz, 0, Math.PI * 2);
    ctx.fill();
  }
  // 🔴 Gegner, ⭐ du
  for (const name in actors) {
    if (!isAlive(name) || (isHidden(name) && name !== playerActor)) continue;
    const p = actors[name].body.position;
    const du = name === playerActor;
    ctx.fillStyle = du ? '#ffde59' : '#ef4444';
    ctx.beginPath();
    ctx.arc(k.x + p.x * sx, k.y + p.y * sy, (du ? 4.5 : 3.5) / vz, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// ---------- 👆 Umschauen: Wischen über freie Stellen, Antippen der Mini-Karte ----------
function kameraAktiv() {
  return isBigWorld() && (isPlaying || spectating) && !isPaused;
}

function blickAufKarte(v) {
  const k = miniKarte();
  kameraBlick = {
    x: klemme((v.x - k.x) / k.w, 0, 1) * width,
    y: klemme((v.y - k.y) / k.h, 0, 1) * height,
    bis: Infinity
  };
}

// Blick-Mitte nicht über den Rand hinaus: Dann muss sie beim Zurückgleiten nichts aufholen
function klemmeBlick(blick) {
  blick.x = klemme(blick.x, viewWidth / 2, width - viewWidth / 2);
  blick.y = klemme(blick.y, viewHeight / 2, height - viewHeight / 2);
  return blick;
}

// Fängt Fingertipps VOR den anderen Feld-Gesten ab (dritter Wert true = zuerst)
canvas.addEventListener('pointerdown', (event) => {
  if (!kameraAktiv() || kameraZug) return;
  const rect = canvas.getBoundingClientRect();
  const v = { x: (event.clientX - rect.left) / viewZoom(), y: (event.clientY - rect.top) / viewZoom() };
  if (inMiniKarte(v)) {
    // 🗺️ Karte gehört nur der Kamera: kein Wurf, kein Zielen
    event.stopImmediatePropagation();
    event.preventDefault();
    kameraZug = { id: event.pointerId, karte: true };
    blickAufKarte(v);
    canvas.setPointerCapture(event.pointerId);
    return;
  }
  if (event.pointerType === 'mouse') return; // Maus: Klick wirft wie bisher
  kameraZug = {
    id: event.pointerId, karte: false, sx: event.clientX, sy: event.clientY, bewegt: false,
    mitte: { x: camera.x + viewWidth / 2, y: camera.y + viewHeight / 2 }
  };
}, true);

window.addEventListener('pointermove', (event) => {
  if (!kameraZug || kameraZug.id !== event.pointerId) return;
  const rect = canvas.getBoundingClientRect();
  if (kameraZug.karte) {
    blickAufKarte({ x: (event.clientX - rect.left) / viewZoom(), y: (event.clientY - rect.top) / viewZoom() });
    return;
  }
  // Der Finger zielt oder lenkt gerade? Dann nicht umschauen.
  if ((typeof aim !== 'undefined' && aim && aim.pointerId === event.pointerId) || zielModus === 'frei') {
    kameraZug = null;
    return;
  }
  const dx = event.clientX - kameraZug.sx, dy = event.clientY - kameraZug.sy;
  if (!kameraZug.bewegt && Math.hypot(dx, dy) < GAME_CONFIG.bigArena.swipePx) return;
  kameraZug.bewegt = true;
  kameraBlick = klemmeBlick({ x: kameraZug.mitte.x - dx / viewZoom(), y: kameraZug.mitte.y - dy / viewZoom(), bis: Infinity });
});

for (const type of ['pointerup', 'pointercancel']) {
  window.addEventListener(type, (event) => {
    if (!kameraZug || kameraZug.id !== event.pointerId) return;
    if (kameraBlick) kameraBlick.bis = performance.now() + GAME_CONFIG.bigArena.lookBackMs;
    kameraZug = null;
  });
}

// Neue Runde: Kamera sofort zur eigenen Figur
function resetCamera() {
  kameraBlick = null;
  kameraZug = null;
  kameraFolgt = null;
  updateCamera(performance.now(), true);
}
