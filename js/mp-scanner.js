/**
 * 📷 mp-scanner.js – QR-Codes malen und mit der Kamera lesen
 *
 * Die Kamerabilder bleiben nur ganz kurz im Arbeitsspeicher.
 * Nichts wird gespeichert oder verschickt.
 * Braucht lib/jsqr-1.4.0.js und lib/qrcode-generator-1.4.4.js.
 */

let mpKamera = null;      // Der laufende Kamera-Stream
let mpKameraLauf = 0;     // Zählt Starts und Stopps: Eine zu späte Erlaubnis schaltet die Kamera nicht mehr an
let mpScanLauf = 0;       // Beendet alte Scan-Schleifen
const mpScanCanvas = document.createElement('canvas');

async function mpStarteKamera(video) {
  if (mpKamera) return;
  const lauf = ++mpKameraLauf;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } }
    });
  } catch (e) {
    throw mpFehler(e.name === 'NotAllowedError'
      ? 'Ohne Kamera-Erlaubnis geht es nicht. Erlaube die Kamera und tippe noch mal. 📷'
      : 'Keine Kamera gefunden. Vielleicht benutzt sie gerade eine andere App? 📷');
  }
  if (lauf !== mpKameraLauf) {
    for (const spur of stream.getTracks()) spur.stop();
    throw mpFehler('Abgebrochen');
  }
  mpKamera = stream;
  video.srcObject = stream;
  await video.play().catch(() => {});
}

function mpStoppeKamera(video) {
  mpKameraLauf++;
  mpStoppeScan();
  if (mpKamera) for (const spur of mpKamera.getTracks()) spur.stop();
  mpKamera = null;
  if (video) video.srcObject = null;
  mpScanCanvas.width = mpScanCanvas.height = 1; // Letztes Bild sofort löschen
}

function mpStoppeScan() { mpScanLauf++; }

// Liest ungefähr 7-mal pro Sekunde. Gibt `gefunden(text)` true zurück, hört der Scanner auf.
function mpStarteScan(video, gefunden) {
  const lauf = ++mpScanLauf;
  video.play().catch(() => {}); // iPhones halten versteckte Videos manchmal an
  const stift = mpScanCanvas.getContext('2d', { willReadFrequently: true });
  const schritt = async () => {
    if (lauf !== mpScanLauf || !mpKamera) return;
    if (video.readyState >= 2 && video.videoWidth) {
      const faktor = Math.min(1, 800 / Math.max(video.videoWidth, video.videoHeight));
      const w = mpScanCanvas.width = Math.round(video.videoWidth * faktor);
      const h = mpScanCanvas.height = Math.round(video.videoHeight * faktor);
      stift.drawImage(video, 0, 0, w, h);
      const code = jsQR(stift.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'dontInvert' });
      if (code && code.data && await gefunden(code.data)) {
        if (lauf === mpScanLauf) mpStoppeScan();
        return;
      }
    }
    setTimeout(schritt, 140);
  };
  schritt();
}

// Helle Handys blenden manche Kameras (z. B. am Laptop). Keine Helligkeit passt immer,
// darum wechselt der QR-Code sie von allein: erst länger weiß, dann grau, dann dunkel.
const MP_QR_STUFEN = [
  { farbe: '#ffffff', ms: 5000 },
  { farbe: '#a0a0a0', ms: 3000 },
  { farbe: '#606060', ms: 3000 }
];
let mpQrUhr = null;

function mpZeigeQr(canvas, text) {
  clearTimeout(mpQrUhr);
  let nr = 0;
  const weiter = () => {
    const stufe = MP_QR_STUFEN[nr++ % MP_QR_STUFEN.length];
    mpMaleQr(canvas, text, stufe.farbe);
    mpQrUhr = setTimeout(weiter, stufe.ms);
  };
  weiter();
}

// Stoppt auch den Wechsel, sonst würde ein gelöschter Code wieder auftauchen
function mpLoescheQr(canvas) {
  clearTimeout(mpQrUhr);
  canvas.width = canvas.height = 10;
}

// Malt den QR-Code mit hellem Rand und scharfen Kästchen
function mpMaleQr(canvas, text, hell = '#ffffff') {
  const qr = qrcode(0, 'L'); // 0 = kleinste passende Größe
  qr.addData(text, 'Byte');
  qr.make();
  const felder = qr.getModuleCount();
  const rand = 4;
  const feld = Math.max(4, Math.floor(900 / (felder + rand * 2)));
  canvas.width = canvas.height = (felder + rand * 2) * feld;
  const stift = canvas.getContext('2d');
  stift.fillStyle = hell;
  stift.fillRect(0, 0, canvas.width, canvas.height);
  stift.fillStyle = '#000000';
  for (let y = 0; y < felder; y++) {
    for (let x = 0; x < felder; x++) {
      if (qr.isDark(y, x)) stift.fillRect((x + rand) * feld, (y + rand) * feld, feld, feld);
    }
  }
}
