/**
 * 💀 hades.js – Hades, Herrscher der Unterwelt
 *
 * Normaler Wurf: goldener Zweizack mit grünem Seelenfeuer (Werte in config.js).
 * Spezialkraft GEISTER-JAGD: Geister verfolgen die Gegner.
 * Sie sind etwas langsamer als du – wenn du wegläufst, kannst du entkommen!
 */

let hadesGhosts = []; // Geister, die gerade unterwegs sind

// Wen kann dieser Geist jagen? (Nicht Hades, nicht sein Team, keine Versteckten)
function ghostTargets(shooter) {
  return Object.keys(actors).filter(n => istWurfGegner(shooter, n) && !isHidden(n));
}

function hadesHunt(name) {
  const targets = shuffled(ghostTargets(name));
  if (!targets.length) return false;
  const cfg = GAME_CONFIG.hadesGhosts;
  const now = performance.now();
  const { x, y } = actors[name].body.position;
  for (let i = 0; i < cfg.count; i++) {
    const angle = (i / cfg.count) * Math.PI * 2;
    hadesGhosts.push({
      shooter: name, target: targets[i % targets.length], // Möglichst jeder Geist jagt jemand anderen
      x: x + Math.cos(angle) * 45, y: y + Math.sin(angle) * 45, until: now + cfg.seconds * 1000
    });
  }
  spawnParticles(x, y, '#34d399', 30);
  playSound('ghosts');
  return true;
}

function clearHadesGhosts() { hadesGhosts = []; }

// In jedem Bild: Geister schweben zu ihrem Ziel (aus updateSpecials)
function updateHadesGhosts(now) {
  const cfg = GAME_CONFIG.hadesGhosts;
  const reach = cfg.size / 2 + 34 * mapScale();
  hadesGhosts = hadesGhosts.filter((ghost) => {
    if (now > ghost.until) {
      spawnParticles(ghost.x, ghost.y, '#a7f3d0', 8);
      return false;
    }
    // Ziel raus oder versteckt? Dann den nächsten Gegner jagen
    const targets = ghostTargets(ghost.shooter);
    if (!targets.includes(ghost.target)) {
      const dist = (n) => Math.hypot(actors[n].body.position.x - ghost.x, actors[n].body.position.y - ghost.y);
      ghost.target = targets.sort((a, b) => dist(a) - dist(b))[0];
      if (!ghost.target) return true; // Gerade niemand zu sehen: warten
    }
    const pos = actors[ghost.target].body.position;
    const dx = pos.x - ghost.x;
    const dy = pos.y - ghost.y;
    const dist = Math.hypot(dx, dy) || 1;
    const step = Math.min(dist, cfg.speed);
    ghost.x += dx / dist * step;
    ghost.y += dy / dist * step;
    if (Math.random() < 0.3) spawnParticles(ghost.x, ghost.y, '#34d399', 1);
    if (dist > reach) return true;
    spawnParticles(ghost.x, ghost.y, '#34d399', 24);
    playSound('hit');
    applyHit(ghost.target, ghost.shooter, cfg.damage, true);
    return false;
  });
}

function drawHadesGhosts(now) {
  const size = GAME_CONFIG.hadesGhosts.size;
  for (const ghost of hadesGhosts) {
    const y = ghost.y + Math.sin(now / 160 + ghost.x / 40) * 5;
    ctx.beginPath();
    ctx.arc(ghost.x, y, size * 0.72, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(52, 211, 153, 0.35)';
    ctx.fill();
    drawEmoji('👻', ghost.x, y, size);
  }
}

// 🔱 Zweizack: dunkler Schaft, zwei goldene Zacken, grüner Seelenstein (aus drawWeapon)
function drawBident(size) {
  const L = size * 1.6;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#1e1b4b';
  ctx.lineWidth = size * 0.14;
  ctx.beginPath(); ctx.moveTo(-L / 2, 0); ctx.lineTo(L * 0.1, 0); ctx.stroke();
  for (const [color, w] of [['#111827', 0.18], ['#facc15', 0.1]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = size * w;
    ctx.beginPath();
    ctx.moveTo(L * 0.52, -size * 0.22);
    ctx.bezierCurveTo(L * 0.02, -size * 0.38, L * 0.02, size * 0.38, L * 0.52, size * 0.22);
    ctx.stroke();
  }
  ctx.fillStyle = '#34d399';
  ctx.beginPath(); ctx.arc(L * 0.12, 0, size * 0.11, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
