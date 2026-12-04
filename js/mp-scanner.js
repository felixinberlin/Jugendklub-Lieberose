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
      audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 }, height: { ideal: 1080 } }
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
  // Laptop- und Selfie-Kamera wie einen Spiegel zeigen: So zielt man leichter. Gelesen wird ungespiegelt.
  video.classList.toggle('spiegel', stream.getVideoTracks()[0]?.getSettings().facingMode !== 'environment');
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

// Der Scanner schaut abwechselnd aufs ganze Bild und mit Zoom in die Mitte.
// anteil = wie viel von der Bildhöhe (0 = ganzes Bild), max = größte Kante beim Lesen
const MP_BLICKE = [{ anteil: 0, max: 800 }, { anteil: 0.8, max: 900 }, { anteil: 0, max: 1280 }, { anteil: 0.5, max: 900 }];

function mpHoleBild(video, stift, blick) {
  const vw = video.videoWidth, vh = video.videoHeight;
  const kante = Math.round(Math.min(vw, vh) * blick.anteil);
  const w = kante || vw, h = kante || vh;
  // Bildmitte vergrößern (höchstens 2-fach), ganzes Bild nur verkleinern
  const faktor = Math.min(kante ? 2 : 1, blick.max / Math.max(w, h));
  mpScanCanvas.width = Math.round(w * faktor);
  mpScanCanvas.height = Math.round(h * faktor);
  stift.drawImage(video, (vw - w) / 2, (vh - h) / 2, w, h, 0, 0, mpScanCanvas.width, mpScanCanvas.height);
  return stift.getImageData(0, 0, mpScanCanvas.width, mpScanCanvas.height);
}

// Liest mehrmals pro Sekunde. Gibt `gefunden(text)` true zurück, hört der Scanner auf.
// `fortschritt(da, anzahl)` meldet die Teile vom langsamen Code.
function mpStarteScan(video, gefunden, fortschritt) {
  const lauf = ++mpScanLauf;
  const sammlung = {};
  let blickNr = 0;
  video.play().catch(() => {}); // iPhones halten versteckte Videos manchmal an
  const stift = mpScanCanvas.getContext('2d', { willReadFrequently: true });
  const schritt = async () => {
    if (lauf !== mpScanLauf || !mpKamera) return;
    if (video.readyState >= 2 && video.videoWidth) {
      const bild = mpHoleBild(video, stift, MP_BLICKE[blickNr++ % MP_BLICKE.length]);
      const code = jsQR(bild.data, bild.width, bild.height, { inversionAttempts: 'dontInvert' });
      const teil = code && code.data ? mpSammleTeil(sammlung, code.data) : null;
      if (teil) fortschritt?.(teil.da, teil.anzahl);
      const text = teil ? teil.text : code && code.data;
      if (text && await gefunden(text)) {
        if (lauf === mpScanLauf) mpStoppeScan();
        return;
      }
    }
    setTimeout(schritt, 100);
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
const MP_TEIL_MS = 1300; // So lange ist jeder Teil vom langsamen Code zu sehen
let mpQrUhr = null;

// langsam = true: 🐢 mehrere einfache Codes nacheinander, alle Teile in jeder Helligkeit
function mpZeigeQr(canvas, text, langsam = false) {
  clearTimeout(mpQrUhr);
  let teile = langsam ? mpTeile(text) : [text];
  if (teile.length > 9) { teile = [text]; langsam = false; } // Passt nicht in 9 Teile: normaler Code
  let nr = 0;
  const weiter = () => {
    const stufe = MP_QR_STUFEN[Math.floor(nr / teile.length) % MP_QR_STUFEN.length];
    mpMaleQr(canvas, teile[nr % teile.length], stufe.farbe, langsam);
    nr++;
    mpQrUhr = setTimeout(weiter, langsam ? MP_TEIL_MS : stufe.ms);
  };
  weiter();
}

// Stoppt auch den Wechsel, sonst würde ein gelöschter Code wieder auftauchen
function mpLoescheQr(canvas) {
  clearTimeout(mpQrUhr);
  canvas.width = canvas.height = 10;
}

// 💾 Den Code als Bild herunterladen, z. B. für „Bild laden“ am Laptop.
// Immer weiß und als EIN Code, egal was gerade auf dem Bildschirm wechselt.
function mpSpeichereQr(text, dateiname) {
  const c = document.createElement('canvas');
  mpMaleQr(c, text);
  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = dateiname;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }, 'image/png');
}

// Malt den QR-Code mit hellem Rand und scharfen Kästchen
function mpMaleQr(canvas, text, hell = '#ffffff', einfach = false) {
  const qr = qrcode(0, 'L'); // 0 = kleinste passende Größe
  qr.addData(text, einfach ? 'Alphanumeric' : 'Byte');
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

// 🖼️ Kamera klappt nicht? QR-Code aus einem Bildschirmfoto lesen.
// Das Bild bleibt im Browser: nur kurz in mpScanCanvas, danach sofort gelöscht.
async function mpLiesBild(datei) {
  let bild;
  try {
    bild = await createImageBitmap(datei);
  } catch (e) {
    throw mpFehler('Das Bild kann ich nicht öffnen. Nimm ein Bildschirmfoto (PNG oder JPG). 🖼️');
  }
  const stift = mpScanCanvas.getContext('2d', { willReadFrequently: true });
  try {
    for (const max of [1600, 1000, 2400, 600]) { // Verschiedene Größen: jsQR mag weder zu kleine noch riesige Kästchen
      const faktor = Math.min(1, max / Math.max(bild.width, bild.height));
      const w = mpScanCanvas.width = Math.max(1, Math.round(bild.width * faktor));
      const h = mpScanCanvas.height = Math.max(1, Math.round(bild.height * faktor));
      stift.fillStyle = '#ffffff'; // Durchsichtige Bilder bekommen einen hellen Hintergrund
      stift.fillRect(0, 0, w, h);
      stift.drawImage(bild, 0, 0, w, h);
      const code = jsQR(stift.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'attemptBoth' });
      if (code && code.data) return code.data;
    }
    return null;
  } finally {
    bild.close?.();
    mpScanCanvas.width = mpScanCanvas.height = 1;
  }
}
