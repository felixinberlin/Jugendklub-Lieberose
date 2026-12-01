// Prüft die Verbindungsdaten im QR-Code. Braucht nur Node.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const jsQR = require('../lib/jsqr-1.4.0.js');
const qrcode = require('../lib/qrcode-generator-1.4.4.js');
const world = vm.createContext({ crypto: globalThis.crypto, atob, btoa });
vm.runInContext(fs.readFileSync(path.join(root, 'js/mp-code.js'), 'utf8'), world);
const run = (code) => vm.runInContext(code, world);
const plain = (value) => JSON.parse(JSON.stringify(value));
const fp = Array.from({ length: 32 }, (_, i) => (i * 7 + 3).toString(16).padStart(2, '0').toUpperCase()).join(':');
const sdp = (ufrag, pwd, candidates) => ['v=0', 'o=- 1 2 IN IP4 127.0.0.1', 's=-', 't=0 0', 'a=group:BUNDLE 0',
  'm=application 9 UDP/DTLS/SCTP webrtc-datachannel', 'c=IN IP4 0.0.0.0', ...candidates.map(c => `a=candidate:${c}`),
  `a=ice-ufrag:${ufrag}`, `a=ice-pwd:${pwd}`, `a=fingerprint:sha-256 ${fp}`, 'a=setup:actpass', 'a=mid:0', 'a=sctp-port:5000', ''].join('\r\n');
const mdns = '1f2e3d4c-5b6a-4789-9abc-def012345678.local';
// Nachgebaute Beispiele im Format der drei Browser-Familien
const samples = {
  chrome: sdp('aB3+', 'abcdefghijklmnopqrstuv/+', [`1 1 udp 2122260223 ${mdns} 54321 typ host generation 0 network-id 1`,
    `2 1 tcp 1518280447 ${mdns} 9 typ host tcptype active`]),
  firefox: sdp('0a1b2c3d', '0123456789abcdef0123456789abcdef', ['0 1 UDP 2122252543 192.168.178.23 50000 typ host',
    '1 1 UDP 1686052863 93.184.216.34 50001 typ srflx raddr 192.168.178.23 rport 50000']),
  safari: sdp('Xy9/', 'ZYXWVUTSRQPONMLKJIHGFEDC', ['3 1 udp 2113937151 172.20.10.2 65535 typ host',
    '4 1 udp 2113937150 8.8.8.8 4000 typ host', '5 1 udp 2113937149 10.0.0.7 1 typ host', `6 1 udp 2113937148 ${mdns} 7 typ host`,
    '7 1 udp 2113937147 192.168.0.9 8 typ host', '8 1 udp 2113937146 fe80::1 8 typ host'])
};
for (const [name, text] of Object.entries(samples)) {
  for (const type of ['angebot', 'antwort']) {
    const code = world.mpPacke(type, '0123456789ab', text);
    assert.ok(code.length <= run('MP_MAX_TEXT'));
    const data = world.mpEntpacke(code);
    const original = world.mpLeseSdp(text);
    assert.equal(data.typ, type); assert.equal(data.id, '0123456789ab');
    for (const key of ['ufrag', 'pwd', 'fingerabdruck']) assert.equal(data[key], original[key], `${name}: ${key}`);
    assert.deepEqual(plain(data.kandidaten), plain(original.kandidaten).map(({ rang, ...k }) => k));
    // Wiederaufgebauter Text liefert exakt dieselben Werte
    const rebuilt = world.mpBaueSdp(data);
    assert.equal(rebuilt.type, type === 'angebot' ? 'offer' : 'answer');
    assert.ok(rebuilt.sdp.includes(`a=setup:${type === 'angebot' ? 'actpass' : 'active'}\r\n`));
    assert.equal(world.mpPacke(type, data.id, rebuilt.sdp), code);
    // Echter QR-Code: malen → lesen
    const qr = qrcode(0, 'L'); qr.addData(code, 'Byte'); qr.make();
    const n = qr.getModuleCount(), scale = 5, size = (n + 8) * scale;
    const pixels = new Uint8ClampedArray(size * size * 4).fill(255);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const qx = Math.floor(x / scale) - 4, qy = Math.floor(y / scale) - 4;
      if (qx >= 0 && qy >= 0 && qx < n && qy < n && qr.isDark(qy, qx)) pixels.fill(0, (y * size + x) * 4, (y * size + x) * 4 + 3);
    }
    assert.equal(jsQR(pixels, size, size)?.data, code, `${name}: QR lesbar`);
  }
}
// 🐢 Langsamer Code: in beliebiger Reihenfolge, doppelt, gemischt mit alten Teilen
for (const text of Object.values(samples)) {
  const code = world.mpPacke('antwort', '0123456789ab', text), parts = plain(world.mpTeile(code));
  const other = plain(world.mpTeile(world.mpPacke('antwort', 'ffffffffffff', text)));
  for (const part of parts) {
    const qr = qrcode(0, 'L'); qr.addData(part, 'Alphanumeric'); qr.make();
    assert.equal(qr.getModuleCount(), 25);
    const size = 33 * 6, pixels = new Uint8ClampedArray(size * size * 4).fill(255);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const qx = Math.floor(x / 6) - 4, qy = Math.floor(y / 6) - 4;
      if (qx >= 0 && qy >= 0 && qx < 25 && qy < 25 && qr.isDark(qy, qx)) pixels.fill(0, (y * size + x) * 4, (y * size + x) * 4 + 3);
    }
    assert.equal(jsQR(pixels, size, size)?.data, part);
  }
  const box = {};
  assert.equal(world.mpSammleTeil(box, other[0]).text, null);
  let last;
  for (const part of [parts[0], parts[0], ...parts.slice().reverse()]) { last = world.mpSammleTeil(box, part); if (last.text) break; }
  assert.equal(last.text, code);
  // Ein veränderter Teil fällt durch die Prüfzahl
  const broken = {}; let result;
  for (const part of [...parts.slice(0, -1), parts.at(-1).slice(0, -1) + (parts.at(-1).endsWith('A') ? 'B' : 'A')]) result = world.mpSammleTeil(broken, part);
  assert.equal(result.text, null);
  assert.equal(world.mpSammleTeil({}, code), null);
}
for (const bad of ['FZT', 'FZT00001', 'FZT000002' + 'A', 'FZT000021A', 'FZTabcd11A', 'FZT000011' + 'A'.repeat(39), 'FZT000011a', 'https://example.com']) assert.equal(world.mpSammleTeil({}, bad), null, bad);
assert.equal(world.mpSammleTeil({}, 'FZT000011ZZZZ').text, null);
// Öffentliche Adressen, srflx, TCP und IPv6 bleiben draußen; höchstens fünf Wege.
assert.deepEqual(plain(world.mpLeseSdp(samples.safari).kandidaten).map(k => k.adresse), ['172.20.10.2', '10.0.0.7', mdns, '192.168.0.9']);
assert.equal(world.mpLeseSdp(samples.firefox).kandidaten.length, 1);
const many = sdp('aB3+', 'a'.repeat(24), Array.from({ length: 9 }, (_, i) => `${i} 1 udp ${900 - i} ${mdns} ${5000 + i} typ host`));
assert.equal(world.mpEntpacke(world.mpPacke('angebot', '0123456789ab', many)).kandidaten.length, 5);
// Ein Gerät ohne eigenen Weg (z. B. das Hotspot-Handy) darf trotzdem mitmachen.
const none = world.mpEntpacke(world.mpPacke('angebot', '0123456789ab', sdp('aB3+', 'a'.repeat(24), [])));
assert.deepEqual(plain(none.kandidaten), []);
assert.ok(!world.mpBaueSdp(none).sdp.includes('a=candidate'));
assert.equal(world.mpKandidatenArten([]), 'keine');

const good = world.mpPacke('angebot', '0123456789ab', samples.firefox);
const bytes = Buffer.from(good.slice(2), 'base64url');
const encode = (b) => 'FZ' + Buffer.from(b).toString('base64url');
const changed = (index, value) => { const b = Buffer.from(bytes); b[index] = value; return encode(b); };
const ufragLength = bytes[9], pwdAt = 10 + ufragLength, candidateAt = pwdAt + 1 + bytes[pwdAt] + 32;
const rejected = (text, pattern) => assert.throws(() => world.mpEntpacke(text), (e) => Boolean(e.mpText) && pattern.test(e.mpText));
rejected(changed(1, 99), /aktualisieren/);
for (const bad of [null, '', 'https://example.com', 'FZ', 'FZA', 'FZ!!!', good + '\r\na=x', 'FZ' + 'A'.repeat(500),
  changed(0, 1), changed(2, 2), changed(10, 13), changed(10, 10), changed(9, 255), changed(candidateAt, 0), changed(candidateAt, 4),
  changed(candidateAt + 1, 9), changed(candidateAt + 2, 8), encode([...bytes, 0])]) rejected(bad, /kein QR-Code/);
// Jedes abgeschnittene Stück wird sauber abgelehnt, nichts stürzt ab.
for (let i = 0; i < bytes.length; i++) rejected(encode(bytes.subarray(0, i)), /kein QR-Code/);
// Zufällig veränderte Bytes: ablehnen oder ein streng geformtes Ergebnis, nie eingeschleuste Zeilen.
for (let i = 0; i < 5000; i++) {
  const b = Buffer.from(bytes);
  for (let k = 0; k < 3; k++) b[Math.floor(Math.random() * b.length)] = Math.floor(Math.random() * 256);
  let data;
  try { data = world.mpEntpacke(encode(b)); } catch (e) { assert.ok(e.mpText, e.stack); continue; }
  for (const line of world.mpBaueSdp(data).sdp.split('\r\n')) assert.match(line, /^([a-z]=[\x20-\x7e]*)?$/);
  assert.equal(world.mpBaueSdp(data).sdp.split('\r\n').length, 15 + data.kandidaten.length);
}
console.log(`PASS: QR-Codes (${good.length}–${world.mpPacke('angebot', '0123456789ab', samples.safari).length} Zeichen) packen, malen, lesen; nur lokale Wege; falsche Version und kaputte Daten abgelehnt`);
