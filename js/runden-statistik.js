/**
 * 📊 runden-statistik.js – Deine Zahlen am Ende einer Runde
 *
 * Platz, Zeit, Schaden, Treffer und K.o.s. Nur für den Game-Over-Bildschirm,
 * nichts davon wird gespeichert oder verschickt.
 */

let rundenStat = null;

// Aus startGame: neue Runde, alles auf 0
function startRoundStats() {
  rundenStat = {
    start: spielZeit(), ende: 0,
    teilnehmer: Object.keys(actors).filter(isAlive).length,
    treffer: 0, kos: 0, platz: 0
  };
}

// Aus applyHit (physics.js): Du hast jemanden getroffen
function noteHit(victim, shooter) {
  if (rundenStat && shooter === playerActor && victim !== playerActor) rundenStat.treffer++;
}

// Aus checkKnockout (knockout.js), NACHDEM die Figur raus ist
function noteKnockout(victim, shooter) {
  if (!rundenStat) return;
  if (shooter === playerActor && victim !== playerActor) rundenStat.kos++;
  if (victim === playerActor) rundenStat.platz = Object.keys(actors).filter(isAlive).length + 1;
}

const stat1 = (v) => (Math.round((v || 0) * 10) / 10).toLocaleString('de-DE');

function zeitText(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

// Aus endGame: Zahlen in den Game-Over-Bildschirm schreiben
function showRoundStats(won) {
  const box = document.getElementById('roundStats');
  if (!box) return;
  const me = playerActor && actors[playerActor];
  if (!rundenStat || !me || teamMode) { box.hidden = true; return; }
  rundenStat.ende = spielZeit();
  if (won) rundenStat.platz = 1;
  const platz = rundenStat.platz || 1;
  const zeilen = [
    ['🏅', 'Platz', `${platz} von ${rundenStat.teilnehmer}`],
    ['⏱️', won ? 'Siegerzeit' : 'Überlebt', zeitText(rundenStat.ende - rundenStat.start)],
    ['💥', 'Schaden gemacht', stat1(me.hitsGiven)],
    ['💔', 'Schaden bekommen', stat1(me.hitsTaken)],
    ['🎯', 'Treffer', String(rundenStat.treffer)],
    ['💀', 'K.o.s', String(rundenStat.kos)]
  ];
  box.innerHTML = zeilen.map(([icon, name, wert]) =>
    `<div class="stat"><span class="stat-icon">${icon}</span><b>${wert}</b><small>${name}</small></div>`).join('');
  box.hidden = false;
}
