/**
 * 🔐 mp-code.js – Verbindungsdaten für den QR-Code klein einpacken
 *
 * Der Browser beschreibt eine Verbindung in einem langen Text (SDP).
 * In den QR-Code kommt davon nur das Nötigste. Das andere Handy baut daraus
 * wieder einen Text – immer aus unserer festen Vorlage. Fremder SDP-Text
 * wird NIE direkt übernommen, alles wird vorher streng geprüft.
 */

const MP_PROTOKOLL = 2;       // Hochzählen, wenn alte und neue Version nicht zusammenpassen
const MP_MAX_TEXT = 400;      // Längere QR-Texte sind nicht von uns
const MP_MAX_KANDIDATEN = 5;  // So viele Netzwerk-Wege kommen höchstens in den QR-Code (WLAN, Bluetooth …)
const MP_KENNUNG = 0xF2;
const MP_PREFIX = 'FZ';

// Fehler mit einem Text, den wir den Kindern zeigen dürfen
function mpFehler(text) {
  const fehler = new Error(text);
  fehler.mpText = text;
  return fehler;
}

// Zufalls-Nummer (12 Hex-Zeichen): Passt die Antwort zu diesem Angebot?
function mpNeueId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(6)), b => b.toString(16).padStart(2, '0')).join('');
}

function mpIstPrivateIp(teile) {
  const [a, b] = teile;
  return a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254);
}

// Eine Kandidaten-Zeile lesen. Nur UDP-Wege im lokalen Netz, sonst null.
function mpLeseKandidat(zeile) {
  const t = zeile.replace(/^a=/, '').replace(/^candidate:/, '').trim().split(/\s+/);
  if (t.length < 8 || t[1] !== '1' || t[2].toLowerCase() !== 'udp' || t[6] !== 'typ' || t[7] !== 'host') return null;
  const port = Number(t[5]);
  const rang = Number(t[3]) || 0;
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(t[4])) {
    const teile = t[4].split('.').map(Number);
    return teile.every(n => n <= 255) && mpIstPrivateIp(teile) ? { art: 'ipv4', adresse: teile.join('.'), port, rang } : null;
  }
  if (/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.local$/i.test(t[4])) {
    return { art: 'mdns', adresse: t[4].toLowerCase(), port, rang };
  }
  return null;
}

// Langer Browser-Text → nur die wichtigen Werte
function mpLeseSdp(sdp) {
  const wert = (regel) => (sdp.match(regel) || [])[1];
  const ufrag = wert(/^a=ice-ufrag:(\S+)/m);
  const pwd = wert(/^a=ice-pwd:(\S+)/m);
  const hex = (wert(/^a=fingerprint:sha-256 ([0-9a-f:]+)/im) || '').replace(/:/g, '').toLowerCase();
  if (!mpIceOk(ufrag, pwd) || !/^[0-9a-f]{64}$/.test(hex) || wert(/^a=mid:(\S+)/m) !== '0') {
    throw mpFehler('Dieser Browser kann leider keine passende Verbindung bauen. 😕');
  }
  const gesehen = new Set();
  const kandidaten = sdp.split(/\r?\n/).filter(z => z.startsWith('a=candidate:')).map(mpLeseKandidat)
    .filter(k => k && !gesehen.has(`${k.adresse}:${k.port}`) && gesehen.add(`${k.adresse}:${k.port}`))
    .sort((a, b) => b.rang - a.rang).slice(0, MP_MAX_KANDIDATEN);
  return { ufrag, pwd, fingerabdruck: hex, kandidaten };
}

// Erlaubte Zeichen und Längen laut ICE-Regeln (RFC 8839)
function mpIceOk(ufrag, pwd) {
  return /^[A-Za-z0-9+/]{4,32}$/.test(ufrag || '') && /^[A-Za-z0-9+/]{22,64}$/.test(pwd || '');
}

// Werte → kurzer Text für den QR-Code. typ: 'angebot' oder 'antwort'
function mpPacke(typ, id, sdp) {
  const d = mpLeseSdp(sdp);
  // Ohne eigenen Weg geht es trotzdem weiter: Es reicht, wenn EIN Gerät erreichbar ist.
  // Ein Handy, das selbst Hotspot ist, sieht sein eigenes kleines Netz oft nicht.
  const bytes = [MP_KENNUNG, MP_PROTOKOLL, typ === 'angebot' ? 0 : 1];
  const hexBytes = (hex) => { for (let i = 0; i < hex.length; i += 2) bytes.push(parseInt(hex.slice(i, i + 2), 16)); };
  hexBytes(id);
  for (const text of [d.ufrag, d.pwd]) {
    bytes.push(text.length);
    for (const zeichen of text) bytes.push(zeichen.charCodeAt(0));
  }
  hexBytes(d.fingerabdruck);
  bytes.push(d.kandidaten.length);
  for (const k of d.kandidaten) {
    bytes.push(k.art === 'ipv4' ? 4 : 1);
    if (k.art === 'ipv4') bytes.push(...k.adresse.split('.').map(Number));
    else hexBytes(k.adresse.replace('.local', '').replace(/-/g, ''));
    bytes.push(k.port >> 8, k.port & 255);
  }
  return MP_PREFIX + btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Text aus dem QR-Code → geprüfte Werte. Bei Unsinn gibt es einen Fehler.
function mpEntpacke(text) {
  const fremd = () => mpFehler('Das ist kein QR-Code von unserem Spiel. 🤔');
  if (typeof text !== 'string' || text.length > MP_MAX_TEXT || !/^FZ[A-Za-z0-9_-]+$/.test(text)) throw fremd();
  let roh;
  try { roh = atob(text.slice(MP_PREFIX.length).replace(/-/g, '+').replace(/_/g, '/')); } catch (e) { throw fremd(); }
  let stelle = 0;
  const lies = (anzahl) => {
    if (stelle + anzahl > roh.length) throw fremd();
    const teil = Array.from(roh.slice(stelle, stelle + anzahl), z => z.charCodeAt(0));
    stelle += anzahl;
    return teil;
  };
  const alsHex = (teil) => teil.map(b => b.toString(16).padStart(2, '0')).join('');
  const alsText = () => String.fromCharCode(...lies(lies(1)[0]));

  if (lies(1)[0] !== MP_KENNUNG) throw fremd();
  if (lies(1)[0] !== MP_PROTOKOLL) throw mpFehler('Bitte beide Handys aktualisieren! 🔄');
  const typNr = lies(1)[0];
  if (typNr > 1) throw fremd();
  const id = alsHex(lies(6));
  const ufrag = alsText();
  const pwd = alsText();
  const fingerabdruck = alsHex(lies(32));
  const anzahl = lies(1)[0];
  if (!mpIceOk(ufrag, pwd) || anzahl > MP_MAX_KANDIDATEN) throw fremd();
  const kandidaten = [];
  for (let i = 0; i < anzahl; i++) {
    const art = lies(1)[0];
    let adresse;
    if (art === 4) {
      const teile = lies(4);
      if (!mpIstPrivateIp(teile)) throw fremd();
      adresse = teile.join('.');
    } else if (art === 1) {
      adresse = alsHex(lies(16)).replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5') + '.local';
    } else throw fremd();
    const [hoch, tief] = lies(2);
    const port = hoch * 256 + tief;
    if (!port) throw fremd();
    kandidaten.push({ art: art === 4 ? 'ipv4' : 'mdns', adresse, port });
  }
  if (stelle !== roh.length) throw fremd(); // Hinten darf nichts mehr kommen
  return { typ: typNr === 0 ? 'angebot' : 'antwort', id, ufrag, pwd, fingerabdruck, kandidaten };
}

// Geprüfte Werte → Verbindungstext für den Browser (feste Vorlage)
function mpBaueSdp(d) {
  const zeilen = [
    'v=0', `o=- ${parseInt(d.id, 16)} 2 IN IP4 127.0.0.1`, 's=-', 't=0 0', 'a=group:BUNDLE 0',
    'm=application 9 UDP/DTLS/SCTP webrtc-datachannel', 'c=IN IP4 0.0.0.0',
    ...d.kandidaten.map((k, i) => `a=candidate:${i + 1} 1 udp ${2122260223 - i * 256} ${k.adresse} ${k.port} typ host`),
    `a=ice-ufrag:${d.ufrag}`, `a=ice-pwd:${d.pwd}`,
    `a=fingerprint:sha-256 ${d.fingerabdruck.toUpperCase().match(/../g).join(':')}`,
    `a=setup:${d.typ === 'angebot' ? 'actpass' : 'active'}`,
    'a=mid:0', 'a=sctp-port:5000', 'a=max-message-size:262144'
  ];
  return { type: d.typ === 'angebot' ? 'offer' : 'answer', sdp: zeilen.join('\r\n') + '\r\n' };
}

// Für die Anzeige: nur die ART der Wege zählen, niemals Adressen zeigen
function mpKandidatenArten(kandidaten) {
  if (!kandidaten.length) return 'keine';
  const ipv4 = kandidaten.filter(k => k.art === 'ipv4').length;
  return `IPv4: ${ipv4} · mDNS: ${kandidaten.length - ipv4}`;
}

// ---------- 🐢 Langsamer Code: mehrere kleine QR-Codes mit großen Kästchen ----------
// Für schwache Kameras (z. B. am Laptop). Jeder Teil heißt: FZT + Prüfzahl + Teil-Nummer + Anzahl + Daten.
// Nur A–Z und 0–9: Das passt in die kleinsten QR-Codes (25 × 25 Kästchen).
const MP_TEIL_LAENGE = 38;

// Kurze Prüfzahl: Gehören alle Teile zum selben Code?
function mpPruefzahl(text) {
  let summe = 7;
  for (const zeichen of text) summe = (summe * 31 + zeichen.charCodeAt(0)) % 65521;
  return summe.toString(16).toUpperCase().padStart(4, '0');
}

function mpTeile(text) {
  const roh = atob(text.slice(MP_PREFIX.length).replace(/-/g, '+').replace(/_/g, '/'));
  let zahl = 0n;
  for (const zeichen of roh) zahl = zahl * 256n + BigInt(zeichen.charCodeAt(0));
  const daten = zahl.toString(36).toUpperCase();
  const anzahl = Math.ceil(daten.length / MP_TEIL_LAENGE);
  return Array.from({ length: anzahl }, (_, i) =>
    `FZT${mpPruefzahl(text)}${i + 1}${anzahl}${daten.slice(i * MP_TEIL_LAENGE, (i + 1) * MP_TEIL_LAENGE)}`);
}

// Sammelt Teile in beliebiger Reihenfolge. Gibt null zurück, wenn es kein Teil ist,
// sonst { da, anzahl, text } – `text` ist erst da, wenn alles komplett und richtig ist.
function mpSammleTeil(sammlung, text) {
  const t = /^FZT([0-9A-F]{4})([1-9])([1-9])([0-9A-Z]{1,38})$/.exec(text);
  if (!t || Number(t[2]) > Number(t[3])) return null;
  const kennung = t[1] + t[3];
  if (sammlung.kennung !== kennung) { sammlung.kennung = kennung; sammlung.teile = {}; } // Neuer Code: von vorn
  sammlung.teile[t[2]] = t[4];
  const anzahl = Number(t[3]);
  const da = Object.keys(sammlung.teile).length;
  if (da < anzahl) return { da, anzahl, text: null };
  let zahl = 0n;
  for (let i = 1; i <= anzahl; i++) {
    for (const zeichen of sammlung.teile[i]) zahl = zahl * 36n + BigInt(parseInt(zeichen, 36));
  }
  let hex = zahl.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  const ganz = MP_PREFIX + btoa(String.fromCharCode(...hex.match(/../g).map(h => parseInt(h, 16))))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  sammlung.kennung = null;
  return mpPruefzahl(ganz) === t[1] ? { da, anzahl, text: ganz } : { da: 0, anzahl, text: null };
}
