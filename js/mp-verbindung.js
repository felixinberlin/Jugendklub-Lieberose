/**
 * 📡 mp-verbindung.js – Zwei Geräte direkt verbinden (WebRTC)
 *
 * Kein Server dazwischen: iceServers ist leer. Die Daten gehen verschlüsselt
 * direkt von Gerät zu Gerät. Es gibt zwei Kanäle:
 *   stand  – schnell, verlorene Nachrichten sind egal (z. B. Positionen)
 *   aktion – kommt immer und in der richtigen Reihenfolge an (z. B. Schüsse)
 *
 * melde = { verbunden(v), getrennt(v, text), nachricht(v, kanal, daten), neuerCode(v, text) }
 */

const MP_SAMMEL_MS = 2500;        // So lange nach Netzwerk-Wegen suchen
const MP_VERBINDEN_MS = 20000;    // So lange hat der Gastgeber nach dem zweiten Scan Zeit
const MP_STILLE_MS = 5000;        // So lange ohne Herzschlag = Verbindung weg
const MP_MAX_NEUE_CODES = 8;      // So oft baut der Gast eine neue Antwort
const MP_MAX_NACHRICHT = 16000;   // Größere Nachrichten werden gar nicht erst gelesen

function mpGehtHier() {
  return Boolean(window.isSecureContext && window.RTCPeerConnection && navigator.mediaDevices?.getUserMedia);
}

function mpNeueVerbindung(rolle, melde) {
  return {
    rolle, melde, pc: null, kanaele: {}, id: null, angebot: null, text: '', wege: [],
    verbunden: false, geschlossen: false, neueCodes: 0, zuletztGehoert: 0, herzschlag: null, verbindenUhr: null
  };
}

// Frische Browser-Verbindung mit beiden Kanälen. Alte Verbindungen dürfen nichts mehr melden.
function mpOeffnePc(v) {
  if (v.pc) v.pc.close();
  const pc = new RTCPeerConnection({ iceServers: [] });
  v.pc = pc;
  v.kanaele = {
    stand: pc.createDataChannel('stand', { negotiated: true, id: 0, ordered: false, maxRetransmits: 0 }),
    aktion: pc.createDataChannel('aktion', { negotiated: true, id: 1 })
  };
  for (const [name, kanal] of Object.entries(v.kanaele)) {
    kanal.onopen = () => { if (v.pc === pc) mpPruefeOffen(v); };
    kanal.onclose = () => { if (v.pc === pc && v.verbunden) mpTrenne(v, 'Verbindung weg 📡'); };
    kanal.onmessage = (ereignis) => { if (v.pc === pc) mpEmpfange(v, name, ereignis.data); };
  }
  const pruefe = () => {
    if (v.pc !== pc || v.geschlossen) return;
    if (pc.connectionState !== 'failed' && pc.iceConnectionState !== 'failed') return;
    if (v.verbunden) mpTrenne(v, 'Verbindung weg 📡');
    else if (v.rolle === 'gast') mpErneuereAntwort(v);
    else if (v.verbindenUhr) mpTrenne(v, MP_KLAPPT_NICHT);
  };
  pc.onconnectionstatechange = pruefe;
  pc.oniceconnectionstatechange = pruefe;
  return pc;
}

const MP_KLAPPT_NICHT = 'Das hat nicht geklappt. Sind beide im selben Netz (WLAN oder Bluetooth)? Startet auf beiden Geräten noch mal. 🔄';

const MP_KEIN_WEG = 'Kein gemeinsames Netz gefunden. Prüft WLAN oder Bluetooth-Netz und startet beide neu. 📶';

// Warten, bis der Browser seine Netzwerk-Wege kennt (oder die Zeit um ist)
function mpSammleWege(pc) {
  if (pc.iceGatheringState === 'complete') return Promise.resolve();
  return new Promise((fertig) => {
    const uhr = setTimeout(fertig, MP_SAMMEL_MS);
    pc.addEventListener('icegatheringstatechange', () => {
      if (pc.iceGatheringState === 'complete') { clearTimeout(uhr); fertig(); }
    });
  });
}

// Nach jedem Warten prüfen: Wurde inzwischen abgebrochen oder neu gestartet?
function mpNochAktuell(v, pc) {
  if (v.geschlossen || v.pc !== pc) throw mpFehler('Abgebrochen');
}

// 1️⃣ Gastgeber: Angebot bauen → Text für QR 1
async function mpErstelleAngebot(v) {
  const pc = mpOeffnePc(v);
  v.id = mpNeueId();
  await pc.setLocalDescription(await pc.createOffer());
  await mpSammleWege(pc);
  mpNochAktuell(v, pc);
  v.wege = mpLeseSdp(pc.localDescription.sdp).kandidaten;
  v.text = mpPacke('angebot', v.id, pc.localDescription.sdp);
  return v.text;
}

// 2️⃣ Gast: QR 1 gelesen → Antwort bauen → Text für QR 2
async function mpErstelleAntwort(v, text) {
  const angebot = mpEntpacke(text);
  if (angebot.typ !== 'angebot') throw mpFehler('Das ist QR 2. Scanne QR 1 vom Gastgeber. 👀');
  v.angebot = angebot;
  return mpBaueAntwort(v);
}

async function mpBaueAntwort(v) {
  const pc = mpOeffnePc(v);
  v.id = v.angebot.id;
  await pc.setRemoteDescription(mpBaueSdp(v.angebot));
  await pc.setLocalDescription(await pc.createAnswer());
  await mpSammleWege(pc);
  mpNochAktuell(v, pc);
  v.wege = mpLeseSdp(pc.localDescription.sdp).kandidaten;
  if (!v.wege.length && !v.angebot.kandidaten.length) throw mpFehler(MP_KEIN_WEG);
  v.text = mpPacke('antwort', v.id, pc.localDescription.sdp);
  return v.text;
}

// Zu lange gewartet? Der Gast baut aus demselben Angebot eine neue Antwort (neuer QR 2).
async function mpErneuereAntwort(v) {
  if (v.neueCodes >= MP_MAX_NEUE_CODES) { mpTrenne(v, MP_KLAPPT_NICHT); return; }
  v.neueCodes++;
  try {
    const text = await mpBaueAntwort(v);
    if (!v.geschlossen) v.melde.neuerCode?.(v, text);
  } catch (e) {
    if (!v.geschlossen && e.mpText !== 'Abgebrochen') mpTrenne(v, e.mpText || MP_KLAPPT_NICHT);
  }
}

// 3️⃣ Gastgeber: QR 2 gelesen → verbinden
async function mpNimmAntwort(v, text) {
  const antwort = mpEntpacke(text);
  if (antwort.typ !== 'antwort') throw mpFehler('Das ist QR 1. Scanne QR 2 vom Mitspieler. 👀');
  if (antwort.id !== v.id) throw mpFehler('Der QR-Code gehört zu einem anderen Versuch. Startet beide neu. 🔄');
  if (v.verbindenUhr || v.geschlossen) return;
  v.verbindenUhr = setTimeout(() => { if (!v.verbunden) mpTrenne(v, MP_KLAPPT_NICHT); }, MP_VERBINDEN_MS);
  try {
    await v.pc.setRemoteDescription(mpBaueSdp(antwort));
  } catch (e) {
    mpTrenne(v, MP_KLAPPT_NICHT);
  }
}

// Erst wenn BEIDE Kanäle offen sind, geht es los
function mpPruefeOffen(v) {
  if (v.verbunden || v.geschlossen || !Object.values(v.kanaele).every(k => k.readyState === 'open')) return;
  v.verbunden = true;
  clearTimeout(v.verbindenUhr);
  v.zuletztGehoert = performance.now();
  v.herzschlag = setInterval(() => {
    if (performance.now() - v.zuletztGehoert > MP_STILLE_MS) { mpTrenne(v, 'Verbindung weg 📡'); return; }
    mpSende(v, 'aktion', { t: 'herz' });
  }, 1000);
  v.melde.verbunden?.(v);
}

function mpSende(v, kanalName, daten) {
  const kanal = v.kanaele[kanalName];
  if (!kanal || kanal.readyState !== 'open') return false;
  if (kanalName === 'stand' && kanal.bufferedAmount > 65536) return false; // Stau: lieber auslassen
  try { kanal.send(JSON.stringify(daten)); return true; } catch (e) { return false; }
}

function mpEmpfange(v, kanalName, roh) {
  if (typeof roh !== 'string' || roh.length > MP_MAX_NACHRICHT) return;
  let daten;
  try { daten = JSON.parse(roh); } catch (e) { return; }
  if (!daten || typeof daten !== 'object' || typeof daten.t !== 'string') return;
  v.zuletztGehoert = performance.now();
  if (daten.t !== 'herz') v.melde.nachricht?.(v, kanalName, daten);
}

// Aufräumen. Mit `text` wird die Trennung gemeldet, ohne ist sie gewollt.
function mpTrenne(v, text) {
  if (!v || v.geschlossen) return;
  v.geschlossen = true;
  v.verbunden = false;
  clearTimeout(v.verbindenUhr);
  clearInterval(v.herzschlag);
  if (v.pc) v.pc.close();
  if (text) v.melde.getrennt?.(v, text);
}
