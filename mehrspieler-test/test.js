/**
 * 🧪 test.js – Phase 0: Können sich eure Geräte direkt verbinden?
 *
 * Diese Seite gehört noch nicht zum Spiel. Sie misst nur die Verbindung.
 * Alle Messwerte bleiben im Arbeitsspeicher.
 */

const el = (id) => document.getElementById(id);
const EMOJIS = ['💥', '👻', '🌽', '🐉'];
const PING_MS = 100;           // 10 Pings pro Sekunde
const PING_WEG_MS = 2000;      // Keine Antwort nach 2 Sekunden = verloren
const MESS_MAX = 600;          // Nur die letzte Minute auswerten

let netz = 'WLAN'; // Nur für Hilfe und Protokoll: Der Browser verrät nicht, welches Netz er wirklich nimmt
let langsam = false; // 🐢 QR-Code in mehreren einfachen Teilen zeigen?
let versuch = null; // Der laufende Versuch: { v, rolle, start, verbundenAt, pings, offen, … }

function zeige(bereich) {
  for (const id of ['start', 'zeigen', 'scannen', 'verbunden']) el(id).hidden = id !== bereich;
  el('video').classList.toggle('gross', bereich === 'scannen');
  el('abbruchBtn').hidden = bereich === 'start';
  el('werte').hidden = !versuch;
  el('zurueckBtn').hidden = !(bereich === 'scannen' && versuch?.rolle === 'gastgeber');
}

function melde(text) { el('meldung').textContent = text; }

// ---------- Start, Ende und Protokoll ----------
async function starte(rolle) {
  if (versuch) return;
  if (!mpGehtHier()) {
    melde('Bitte öffne https://jugendklub.vercel.app/mehrspieler-test in Safari, Chrome oder Firefox. 🌐');
    return;
  }
  const meiner = versuch = {
    rolle, netz, start: performance.now(), verbundenAt: 0, seq: 0, offen: new Map(), pings: [],
    gesendet: 0, verloren: 0, uhr: null, v: null, gelesen: false
  };
  meiner.v = mpNeueVerbindung(rolle, {
    verbunden: () => istVerbunden(meiner),
    getrennt: (v, text) => beende(meiner, text),
    nachricht: (v, kanal, daten) => empfange(meiner, kanal, daten),
    neuerCode: (v, text) => {
      zeigeCode(meiner, text);
      melde('Neuer QR 2! Der Gastgeber soll diesen scannen. 🔄');
    }
  });
  for (const id of ['wEigene', 'wAndere', 'wStart', 'wPing', 'wVerlust', 'wDauer']) el(id).textContent = '–';
  el('wNeue').textContent = '0';
  el('wStatus').textContent = 'Startet …';
  el('raumBtn').disabled = el('mitspielBtn').disabled = true;
  melde('Erlaube gleich die Kamera. 📷');
  try {
    // Kamera ZUERST: Vielleicht zeigt der Browser dann echte lokale Wege statt mDNS (das testen wir hier!)
    await mpStarteKamera(el('video'));
    if (versuch !== meiner) return;
    if (rolle === 'gastgeber') {
      const text = await mpErstelleAngebot(meiner.v);
      if (versuch !== meiner) return;
      zeigeCode(meiner, text);
      melde('Das andere Gerät tippt auf „Mitspielen“ und scannt QR 1.');
    } else {
      starteScan();
    }
  } catch (e) {
    beende(meiner, e.mpText || MP_KLAPPT_NICHT);
  }
}

function beende(meiner, text) {
  if (versuch !== meiner) return;
  clearInterval(meiner.uhr);
  mpTrenne(meiner.v);
  mpStoppeKamera(el('video'));
  const zeile = document.createElement('li');
  const sek = (ms) => `${(ms / 1000).toFixed(1)} s`;
  const nummer = `${meiner.netz} (gewählt), ${meiner.rolle === 'gastgeber' ? 'Raum' : 'Mitspielen'}`;
  if (meiner.verbundenAt) {
    const m = messwerte(meiner);
    zeile.textContent = `✅ ${nummer}: verbunden nach ${sek(meiner.verbundenAt - meiner.start)}, `
      + `hielt ${sek(performance.now() - meiner.verbundenAt)}, Ping ${m.mitte} ms, Verlust ${m.verlust}`;
  } else {
    zeile.textContent = `❌ ${nummer}: nicht verbunden (${sek(performance.now() - meiner.start)})`;
  }
  el('versuche').append(zeile);
  el('protokoll').hidden = false;
  versuch = null;
  el('raumBtn').disabled = el('mitspielBtn').disabled = false;
  mpLoescheQr(el('qr')); // Verbindungsdaten vom Bildschirm löschen
  zeige('start');
  melde(text && text !== 'Abgebrochen' ? text : '');
}

// ---------- QR-Codes ----------
function zeigeCode(meiner, text) {
  if (versuch !== meiner) return;
  const gastgeber = meiner.rolle === 'gastgeber';
  mpZeigeQr(el('qr'), text, langsam); // Wechselt von allein die Helligkeit
  el('qrTitel').textContent = gastgeber ? '1️⃣ Das ist QR 1' : '2️⃣ Das ist QR 2';
  el('weiterBtn').hidden = !gastgeber;
  el('langsamBtn').hidden = el('speichernBtn').hidden = false;
  el('wEigene').textContent = mpKandidatenArten(meiner.v.wege);
  el('wNeue').textContent = String(meiner.v.neueCodes);
  el('wStatus').textContent = 'Wartet auf das andere Gerät';
  zeige('zeigen');
}

function starteScan() {
  el('scanTitel').textContent = versuch.rolle === 'gastgeber' ? '📷 Scanne QR 2 vom Mitspieler' : '📷 Scanne QR 1 vom Gastgeber';
  melde('Halte die Kamera ruhig auf den QR-Code.');
  zeige('scannen');
  mpStarteScan(el('video'), verarbeite, (da, anzahl) => {
    melde(`🐢 ${da} von ${anzahl} Teilen erkannt. Weiter ruhig halten!`);
  });
}

// Ein QR-Code wurde gelesen. true = passt, Scanner darf aufhören.
async function verarbeite(text) {
  const meiner = versuch;
  if (!meiner || meiner.gelesen) return true;
  try {
    const daten = mpEntpacke(text);
    if (meiner.rolle === 'gastgeber') {
      await mpNimmAntwort(meiner.v, text);
      if (versuch !== meiner) return true;
      meiner.gelesen = true;
      el('wStatus').textContent = 'Verbindet …';
      zeige('zeigen');
      el('weiterBtn').hidden = el('langsamBtn').hidden = el('speichernBtn').hidden = true;
      el('qrTitel').textContent = '⏳ Verbinde …';
      mpLoescheQr(el('qr')); // Verbrauchter Code
      if (meiner.v.verbunden) istVerbunden(meiner);
      else melde('QR 2 erkannt! Gleich geht es los … 🤞');
    } else {
      // Erst prüfen, dann den Scanner sperren: Falsche Codes dürfen den Versuch nicht beenden
      if (daten.typ !== 'angebot') throw mpFehler('Das ist QR 2. Scanne QR 1 vom Gastgeber. 👀');
      meiner.gelesen = true;
      melde('QR 1 erkannt! Baue QR 2 … ⏳');
      mpErstelleAntwort(meiner.v, text).then((antwort) => {
        zeigeCode(meiner, antwort);
        if (versuch === meiner) melde('Der Gastgeber tippt auf „Jetzt QR 2 scannen“.');
      }).catch((e) => beende(meiner, e.mpText || MP_KLAPPT_NICHT));
    }
    el('wAndere').textContent = mpKandidatenArten(daten.kandidaten);
    return true;
  } catch (e) {
    if (versuch === meiner) melde(e.mpText || MP_KLAPPT_NICHT);
    return false;
  }
}

// ---------- Verbunden: Emojis und Messung ----------
function istVerbunden(meiner) {
  if (versuch !== meiner) return;
  if (!meiner.verbundenAt) {
    meiner.verbundenAt = performance.now();
    meiner.uhr = setInterval(() => messe(meiner), PING_MS);
    mpStoppeKamera(el('video'));
    mpLoescheQr(el('qr'));
  }
  el('wStatus').textContent = 'Verbunden ✅';
  el('wStart').textContent = `${((meiner.verbundenAt - meiner.start) / 1000).toFixed(1)} s`;
  melde('🎉 Geschafft! Lasst die Verbindung 5 Minuten offen.');
  zeige('verbunden');
}

function messe(meiner) {
  const jetzt = performance.now();
  for (const [seq, zeit] of meiner.offen) {
    if (jetzt - zeit > PING_WEG_MS) { meiner.offen.delete(seq); meiner.verloren++; }
  }
  const seq = ++meiner.seq;
  if (mpSende(meiner.v, 'stand', { t: 'ping', n: seq })) {
    meiner.offen.set(seq, jetzt);
    meiner.gesendet++;
  }
  if (seq % 5) return; // Anzeige nur 2-mal pro Sekunde
  const m = messwerte(meiner);
  el('wPing').textContent = `${m.mitte} / ${m.langsam} ms`;
  el('wVerlust').textContent = m.verlust;
  const s = Math.floor((jetzt - meiner.verbundenAt) / 1000);
  el('wDauer').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} min${s >= 300 ? ' 🏆' : ''}`;
}

function messwerte(meiner) {
  const sortiert = [...meiner.pings].sort((a, b) => a - b);
  const bei = (anteil) => sortiert.length ? Math.round(sortiert[Math.min(sortiert.length - 1, Math.floor(sortiert.length * anteil))]) : '–';
  const fertig = meiner.gesendet - meiner.offen.size;
  return {
    mitte: bei(0.5), langsam: bei(0.95),
    verlust: fertig > 0 ? `${(meiner.verloren / fertig * 100).toFixed(1).replace('.', ',')} %` : '–'
  };
}

function empfange(meiner, kanal, daten) {
  if (versuch !== meiner) return;
  if (kanal === 'stand' && Number.isSafeInteger(daten.n)) {
    if (daten.t === 'ping') mpSende(meiner.v, 'stand', { t: 'pong', n: daten.n });
    if (daten.t === 'pong' && meiner.offen.has(daten.n)) {
      meiner.pings.push(performance.now() - meiner.offen.get(daten.n));
      meiner.offen.delete(daten.n);
      if (meiner.pings.length > MESS_MAX) meiner.pings.shift();
    }
  }
  // Nur die Nummer kommt an. Das Emoji steht in unserer eigenen Liste.
  if (kanal === 'aktion' && daten.t === 'emoji' && Number.isInteger(daten.n) && EMOJIS[daten.n]) {
    const flug = el('flug');
    flug.textContent = EMOJIS[daten.n];
    flug.classList.remove('los');
    void flug.offsetWidth; // Animation neu starten
    flug.classList.add('los');
  }
}

// ---------- Knöpfe ----------
EMOJIS.forEach((emoji, n) => {
  const knopf = document.createElement('button');
  knopf.type = 'button';
  knopf.textContent = emoji;
  knopf.setAttribute('aria-label', `${emoji} schicken`);
  knopf.addEventListener('click', () => { if (versuch) mpSende(versuch.v, 'aktion', { t: 'emoji', n }); });
  el('emojis').append(knopf);
});
// Bleibt an, bis man es wieder ausschaltet – auch beim nächsten Versuch
el('langsamBtn').addEventListener('click', () => {
  langsam = !langsam;
  el('langsamBtn').setAttribute('aria-pressed', String(langsam));
  el('langsamBtn').textContent = langsam ? '⚡ Zurück zum normalen Code' : '🐢 Wird nicht erkannt? Langsamer Code';
  if (versuch?.v.text) mpZeigeQr(el('qr'), versuch.v.text, langsam);
});
function waehleNetz(neu) {
  netz = neu;
  el('wlanBtn').setAttribute('aria-pressed', String(neu === 'WLAN'));
  el('bluetoothBtn').setAttribute('aria-pressed', String(neu === 'Bluetooth'));
  el('wlanHilfe').hidden = neu !== 'WLAN';
  el('bluetoothHilfe').hidden = neu !== 'Bluetooth';
}
el('wlanBtn').addEventListener('click', () => waehleNetz('WLAN'));
el('bluetoothBtn').addEventListener('click', () => waehleNetz('Bluetooth'));
el('raumBtn').addEventListener('click', () => starte('gastgeber'));
el('mitspielBtn').addEventListener('click', () => starte('gast'));
el('weiterBtn').addEventListener('click', () => { if (versuch) starteScan(); });
el('zurueckBtn').addEventListener('click', () => {
  if (!versuch) return;
  mpStoppeScan();
  zeigeCode(versuch, versuch.v.text);
  melde('Das andere Gerät scannt QR 1.');
});
el('speichernBtn').addEventListener('click', () => {
  if (!versuch?.v.text) return;
  const qr1 = versuch.rolle === 'gastgeber';
  mpSpeichereQr(versuch.v.text, qr1 ? 'qr-1.png' : 'qr-2.png');
  melde('💾 Gespeichert! Schick das Bild zum anderen Gerät und lass diese Seite offen.');
});
// 🖼️ QR-Code aus einem Bildschirmfoto statt mit der Kamera
el('bildBtn').addEventListener('click', () => el('bildInput').click());
el('bildInput').addEventListener('change', async () => {
  const datei = el('bildInput').files[0];
  el('bildInput').value = ''; // Dasselbe Bild darf noch mal gewählt werden
  const meiner = versuch;
  if (!datei || !meiner) return;
  melde('Lese das Bild … 🖼️');
  try {
    const text = await mpLiesBild(datei);
    if (versuch !== meiner) return;
    if (!text) melde('Im Bild finde ich keinen QR-Code. Der ganze Code muss drauf sein. 🖼️');
    else if (text.startsWith('FZT')) melde('Das ist nur ein Teil vom langsamen Code. Schalte auf dem anderen Gerät zurück zum normalen Code. ⚡');
    else if (await verarbeite(text)) mpStoppeScan();
  } catch (e) {
    if (versuch === meiner) melde(e.mpText || MP_KLAPPT_NICHT);
  }
});
el('abbruchBtn').addEventListener('click', () => { if (versuch) beende(versuch, 'Beendet. 👋'); });
window.addEventListener('pagehide', () => { if (versuch) beende(versuch); });
if (!mpGehtHier()) melde('Bitte öffne https://jugendklub.vercel.app/mehrspieler-test in Safari, Chrome oder Firefox. 🌐');
