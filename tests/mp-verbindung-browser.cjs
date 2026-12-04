// Phase 0: echte WebRTC-Verbindung zwischen zwei getrennten Browser-Kontexten.
// Die Kamera ist nachgebaut und filmt den QR-Code der anderen Seite.
// Ersetzt NICHT den Test mit echten Handys (WLAN, mDNS und Kamera sind dort anders).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const server = http.createServer((req, res) => {
  let name = decodeURIComponent(req.url.split('?')[0]);
  if (name === '/mehrspieler-test') name += '/index.html'; // Wie cleanUrls bei Vercel, ohne / am Ende
  if (name.endsWith('/')) name += 'index.html';
  const file = path.join(root, name);
  if (!/^\/(mehrspieler-test|js|lib)\//.test(name) || !file.startsWith(root + path.sep) || !fs.existsSync(file)) { res.writeHead(404); res.end(); return; }
  res.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8');
  res.end(fs.readFileSync(file));
});

(async () => {
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const base = `http://localhost:${server.address().port}/mehrspieler-test`;
  // Echte lokale Adressen statt mDNS: In vielen Testumgebungen gibt es kein mDNS.
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH, args: ['--disable-features=WebRtcHideLocalIpsWithMdns'] });
  const errors = [], foreign = [];
  async function device(width, height, url = base) {
    const context = await browser.newContext({ viewport: { width, height }, hasTouch: true });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', r => { if (!r.url().startsWith(base.replace('/mehrspieler-test', '')) && !r.url().startsWith('data:')) foreign.push(r.url()); });
    await page.addInitScript(() => {
      window.cameraStops = 0;
      navigator.mediaDevices.getUserMedia = async () => {
        if (window.denyCamera) throw new DOMException('nein', 'NotAllowedError');
        const c = document.createElement('canvas'); c.width = 960; c.height = 720;
        const g = c.getContext('2d');
        window.cameraTimer = setInterval(() => {
          g.fillStyle = '#777'; g.fillRect(0, 0, 960, 720);
          if (window.cameraQr && window.smallBlurry) { g.filter = 'blur(1.2px)'; g.drawImage(window.cameraQr, 390, 270, 180, 180); g.filter = 'none'; }
          else if (window.cameraQr) g.drawImage(window.cameraQr, 150, 30, 660, 660);
        }, 60);
        const stream = c.captureStream(15);
        for (const track of stream.getTracks()) {
          const stop = track.stop.bind(track);
          track.stop = () => { window.cameraStops++; clearInterval(window.cameraTimer); stop(); };
        }
        return stream;
      };
    });
    await page.goto(url);
    return page;
  }
  async function film(from, to) {
    const image = await from.evaluate(() => document.getElementById('qr').toDataURL());
    await to.evaluate(async (src) => { const i = new Image(); i.src = src; await i.decode(); window.cameraQr = i; }, image);
  }
  const shown = (page, id) => page.waitForFunction(i => !document.getElementById(i).hidden, id, { timeout: 15000 });
  const message = (page) => page.locator('#meldung').textContent();
  async function bothCodes(a, b) {
    await a.evaluate(() => { window.cameraQr = null; }); await b.evaluate(() => { window.cameraQr = null; });
    await a.locator('#raumBtn').click(); await shown(a, 'zeigen');
    await b.locator('#mitspielBtn').click(); await shown(b, 'scannen');
    await film(a, b); await shown(b, 'zeigen');
  }
  try {
    const a = await device(390, 760);
    const b = await device(844, 390, base + '/'); // Beide Adress-Formen müssen laufen

    // 1. Kompletter Ablauf mit echtem Scannen
    await bothCodes(a, b);
    if (process.env.SCREENSHOTS) await a.screenshot({ path: path.join(process.env.SCREENSHOTS, 'mp-qr1.png'), fullPage: true });
    if (process.env.SCREENSHOTS) await b.screenshot({ path: path.join(process.env.SCREENSHOTS, 'mp-qr2-quer.png') });
    for (const p of [a, b]) {
      const box = await p.locator('#qr').boundingBox();
      const view = p.viewportSize();
      assert.ok(box.x >= 0 && box.y >= 0 && box.x + box.width <= view.width && box.y + box.height <= view.height, `QR ganz sichtbar: ${JSON.stringify(box)}`);
      assert.ok(box.width >= 240, 'QR groß genug');
    }
    for (const id of ['weiterBtn', 'abbruchBtn']) {
      const style = await a.locator(`#${id}`).evaluate(e => ({ h: e.offsetHeight, font: parseFloat(getComputedStyle(e).fontSize) }));
      assert.ok(style.h >= 44 && style.font >= 16, JSON.stringify(style));
    }
    await a.locator('#weiterBtn').click(); await shown(a, 'scannen');
    // Falscher Code (QR 1 statt QR 2) und fremder Code beenden nichts
    await film(a, a); await a.waitForFunction(() => document.getElementById('meldung').textContent.includes('Das ist QR 1'));
    assert.equal(await a.evaluate(() => verarbeite('https://example.com')), false);
    assert.match(await message(a), /kein QR-Code von unserem Spiel/);
    await a.locator('#zurueckBtn').click(); await shown(a, 'zeigen');
    await a.locator('#weiterBtn').click();
    await film(b, a);
    await shown(a, 'verbunden'); await shown(b, 'verbunden');
    for (const p of [a, b]) {
      assert.ok(await p.evaluate(() => window.cameraStops) > 0, 'Kamera nach dem Verbinden aus');
      assert.equal(await p.evaluate(() => mpKamera), null);
      assert.equal(await p.evaluate(() => document.getElementById('qr').width), 10, 'QR gelöscht');
      assert.equal(await p.evaluate(() => versuch.v.pc.getConfiguration().iceServers.length), 0);
      assert.ok(!/\d+\.\d+\.\d+\.\d+|\.local/.test(await p.locator('body').innerText()), 'Keine Adressen sichtbar');
    }
    // Der Helligkeits-Wechsel darf gelöschte Codes nicht zurückbringen
    await a.waitForTimeout(5500);
    for (const p of [a, b]) assert.equal(await p.evaluate(() => document.getElementById('qr').width), 10);
    // 2. Emoji in beide Richtungen, kaputte Nachrichten werden ignoriert
    await a.locator('#emojis button').nth(1).click();
    await b.waitForFunction(() => document.getElementById('flug').textContent === '👻');
    await b.locator('#emojis button').nth(3).click();
    await a.waitForFunction(() => document.getElementById('flug').textContent === '🐉');
    await a.evaluate(() => {
      const k = versuch.v.kanaele.aktion;
      for (const m of ['{', 'null', '[]', '7', '{"t":5}', '{"t":"emoji","n":"<b>"}', '{"t":"emoji","n":99}', '{"t":"emoji","n":-1}', '"' + 'x'.repeat(20000) + '"']) k.send(m);
      k.send(new Uint8Array([1, 2, 3]));
    });
    await b.waitForTimeout(2600);
    assert.equal(await b.locator('#flug').textContent(), '👻');
    for (const p of [a, b]) {
      const m = await p.evaluate(() => ({ ...messwerte(versuch), lost: versuch.verloren, sent: versuch.gesendet }));
      assert.ok(m.sent > 10 && m.lost === 0 && m.mitte < 80, JSON.stringify(m));
    }
    if (process.env.SCREENSHOTS) await a.screenshot({ path: path.join(process.env.SCREENSHOTS, 'mp-verbunden.png'), fullPage: true });
    // 3. Beenden trennt auch die andere Seite; beide sind wieder startbereit
    await a.locator('#abbruchBtn').click();
    await shown(b, 'start');
    assert.match(await message(b), /Verbindung weg/);
    for (const p of [a, b]) assert.match(await p.locator('#versuche li').first().textContent(), /^✅/);

    // 3b. 🖼️ Bild laden statt Kamera: Bildschirmfotos vom ganzen Gerät, in beide Richtungen
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mp-bild-'));
    await a.evaluate(() => { window.cameraQr = null; }); await b.evaluate(() => { window.cameraQr = null; });
    await a.locator('#raumBtn').click(); await shown(a, 'zeigen');
    await b.locator('#mitspielBtn').click(); await shown(b, 'scannen');
    assert.ok(await b.locator('#bildBtn').isVisible());
    const leer = path.join(tmp, 'leer.png'); await b.screenshot({ path: leer });
    await b.locator('#bildInput').setInputFiles(leer);
    await b.waitForFunction(() => document.getElementById('meldung').textContent.includes('keinen QR-Code'));
    const [download] = await Promise.all([a.waitForEvent('download'), a.locator('#speichernBtn').click()]);
    assert.equal(download.suggestedFilename(), 'qr-1.png');
    const foto1 = path.join(tmp, 'qr1.png'); await download.saveAs(foto1);
    assert.match(await message(a), /Gespeichert/);
    await b.locator('#bildInput').setInputFiles(foto1); await shown(b, 'zeigen');
    await a.locator('#weiterBtn').click(); await shown(a, 'scannen');
    await b.waitForTimeout(5300); // Jetzt ist QR 2 grau
    const foto2 = path.join(tmp, 'qr2.jpg'); await b.screenshot({ path: foto2, type: 'jpeg', quality: 60 });
    await a.locator('#bildInput').setInputFiles(foto2);
    await shown(a, 'verbunden'); await shown(b, 'verbunden');
    await a.locator('#abbruchBtn').click(); await shown(b, 'start');
    fs.rmSync(tmp, { recursive: true });
    console.log('Bild laden: verbunden');

    // 4. Herzschlag: Die andere Seite verstummt ohne sauberes Beenden
    await bothCodes(a, b);
    await a.locator('#weiterBtn').click(); await film(b, a); await shown(b, 'verbunden'); await shown(a, 'verbunden');
    await b.evaluate(() => { clearInterval(versuch.v.herzschlag); clearInterval(versuch.uhr); for (const k of Object.values(versuch.v.kanaele)) k.send = () => {}; });
    await a.waitForFunction(() => !document.getElementById('start').hidden, null, { timeout: 9000 });
    assert.match(await message(a), /Verbindung weg/);
    await shown(b, 'start');

    // 5. Antwort aus einem alten Versuch wird abgelehnt
    await bothCodes(a, b);
    const oldAnswer = await b.evaluate(() => versuch.v.text);
    await a.locator('#abbruchBtn').click(); await b.locator('#abbruchBtn').click();
    await bothCodes(a, b);
    assert.equal(await a.evaluate(t => verarbeite(t), oldAnswer), false);
    assert.match(await message(a), /anderen Versuch/);
    await a.locator('#abbruchBtn').click(); await b.locator('#abbruchBtn').click();

    // 6. QR 2 erst nach 60 Sekunden scannen – dann immer den AKTUELLEN Code
    if (!process.env.MP_SCHNELL) {
      await bothCodes(a, b);
      const first = await b.evaluate(() => versuch.v.text);
      await b.waitForTimeout(60000);
      const late = await b.evaluate(() => ({ text: versuch?.v.text, renewed: versuch?.v.neueCodes }));
      assert.ok(late.text, 'Gast wartet noch');
      assert.equal(late.renewed > 0, late.text !== first);
      await a.locator('#weiterBtn').click(); await film(b, a);
      await shown(a, 'verbunden'); await shown(b, 'verbunden');
      console.log(`60 s gewartet: verbunden, QR 2 wurde ${late.renewed}-mal erneuert`);
      await b.locator('#abbruchBtn').click(); await shown(a, 'start');
    }
    // 7. Erneuern gezielt auslösen: gleiches Angebot, neuer Code, Verbindung klappt
    await bothCodes(a, b);
    const before = await b.evaluate(() => versuch.v.text);
    await b.evaluate(() => mpErneuereAntwort(versuch.v));
    assert.notEqual(await b.evaluate(() => versuch.v.text), before);
    assert.equal(await b.locator('#wNeue').textContent(), '1');
    await a.locator('#weiterBtn').click(); await film(b, a);
    await shown(a, 'verbunden'); await shown(b, 'verbunden');
    await a.locator('#abbruchBtn').click(); await shown(b, 'start');

    // Jede Helligkeit kommt von allein dran und bleibt lesbar
    const levels = await a.evaluate(async () => {
      const c = document.createElement('canvas'); const seen = {}; const text = 'FZ' + 'aB3_'.repeat(33);
      mpZeigeQr(c, text);
      const end = performance.now() + 9000;
      while (performance.now() < end) {
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height);
        if (!(d.data[0] in seen)) seen[d.data[0]] = jsQR(d.data, c.width, c.height, { inversionAttempts: 'dontInvert' })?.data === text;
        await new Promise(r => setTimeout(r, 400));
      }
      mpLoescheQr(c); return seen;
    });
    assert.deepEqual(levels, { 96: true, 160: true, 255: true });

    // Nur EIN Gerät kennt einen Weg: klappt in beide Richtungen. Kennt keins einen: klare Meldung.
    const hide = (p, on) => p.evaluate((h) => {
      window.echtLesen = window.echtLesen || mpLeseSdp;
      mpLeseSdp = h ? (s) => ({ ...window.echtLesen(s), kandidaten: [] }) : window.echtLesen;
    }, on);
    for (const [blind, other] of [[a, b], [b, a]]) {
      await hide(blind, true); await hide(other, false);
      await bothCodes(a, b);
      assert.equal(await blind.locator('#wEigene').textContent(), 'keine');
      await a.locator('#weiterBtn').click(); await film(b, a);
      await shown(a, 'verbunden'); await shown(b, 'verbunden');
      await a.locator('#abbruchBtn').click(); await shown(b, 'start');
    }
    await hide(a, true); await hide(b, true);
    await a.evaluate(() => { window.cameraQr = null; }); await b.evaluate(() => { window.cameraQr = null; });
    await a.locator('#raumBtn').click(); await shown(a, 'zeigen');
    await b.locator('#mitspielBtn').click(); await shown(b, 'scannen'); await film(a, b);
    await shown(b, 'start');
    assert.match(await message(b), /Kein gemeinsames Netz/);
    await a.locator('#abbruchBtn').click();
    await hide(a, false); await hide(b, false);

    // 🐢 Langsamer Code, wie von einer Laptop-Kamera gesehen: klein und unscharf, Teile wechseln live
    const follow = (from, to) => { // Filmt fortlaufend, damit alle Teile vorbeikommen
      let running = true;
      const loop = (async () => { while (running) { await film(from, to); await from.waitForTimeout(250); } })();
      return async () => { running = false; await loop; };
    };
    await bothCodes(a, b);
    await b.locator('#langsamBtn').click();
    assert.equal(await b.locator('#langsamBtn').getAttribute('aria-pressed'), 'true');
    const langsamBox = await b.locator('#langsamBtn').boundingBox();
    assert.ok(langsamBox.height >= 44 && langsamBox.y + langsamBox.height <= 390, 'Knopf im Querformat sichtbar');
    if (process.env.SCREENSHOTS) await b.screenshot({ path: path.join(process.env.SCREENSHOTS, 'mp-langsam-quer.png') });
    await a.evaluate(() => { window.smallBlurry = true; });
    await a.locator('#weiterBtn').click();
    assert.ok(await a.locator('#video').evaluate(v => v.classList.contains('spiegel')), 'Laptop-Kamera als Spiegel');
    let stop = follow(b, a);
    await a.waitForFunction(() => /\d von \d Teilen/.test(document.getElementById('meldung').textContent), null, { timeout: 20000 });
    await a.waitForFunction(() => !document.getElementById('verbunden').hidden, null, { timeout: 30000 });
    await stop(); await shown(b, 'verbunden');
    await a.evaluate(() => { window.smallBlurry = false; });
    await a.locator('#abbruchBtn').click(); await shown(b, 'start');
    // Auch QR 1 geht langsam; danach zurück zum normalen Code
    for (const p of [a, b]) await p.evaluate(() => { window.cameraQr = null; }); // Alten Code nicht mehr filmen
    await b.locator('#mitspielBtn').click(); await shown(b, 'scannen');
    await a.locator('#raumBtn').click(); await shown(a, 'zeigen');
    await a.locator('#langsamBtn').click();
    stop = follow(a, b); await b.waitForFunction(() => !document.getElementById('zeigen').hidden, null, { timeout: 30000 }); await stop();
    for (const p of [a, b]) { await p.locator('#langsamBtn').click(); assert.equal(await p.locator('#langsamBtn').getAttribute('aria-pressed'), 'false'); }
    await a.locator('#weiterBtn').click(); await film(b, a);
    await shown(a, 'verbunden'); await shown(b, 'verbunden');
    await a.locator('#abbruchBtn').click(); await shown(b, 'start');

    // Bluetooth-Anleitung: umschalten, lesbar, Protokoll nennt die Auswahl
    for (const p of [a, b]) {
      await p.locator('#bluetoothBtn').click();
      assert.ok(await p.locator('#bluetoothHilfe').isVisible() && !(await p.locator('#wlanHilfe').isVisible()));
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    if (process.env.SCREENSHOTS) await a.screenshot({ path: path.join(process.env.SCREENSHOTS, 'mp-bluetooth.png'), fullPage: true });
    await bothCodes(a, b);
    await a.locator('#weiterBtn').click(); await film(b, a);
    await shown(a, 'verbunden'); await shown(b, 'verbunden');
    await a.locator('#abbruchBtn').click(); await shown(b, 'start');
    assert.match(await a.locator('#versuche li').last().textContent(), /^✅ Bluetooth \(gewählt\), Raum/);
    await a.locator('#wlanBtn').click();
    assert.ok(await a.locator('#wlanHilfe').isVisible() && !(await a.locator('#bluetoothHilfe').isVisible()));

    // 8. Kamera verboten; Abbruch, während die Erlaubnis noch offen ist
    await a.evaluate(() => { window.denyCamera = true; });
    await a.locator('#raumBtn').click();
    await a.waitForFunction(() => document.getElementById('meldung').textContent.includes('Kamera-Erlaubnis'));
    await shown(a, 'start');
    const stopped = await b.evaluate(async () => {
      const real = navigator.mediaDevices.getUserMedia; let allow;
      navigator.mediaDevices.getUserMedia = () => new Promise(r => { allow = async () => r(await real()); });
      const before = window.cameraStops;
      const start = starte('gastgeber'); beende(versuch); await allow(); await start;
      navigator.mediaDevices.getUserMedia = real;
      return { stops: window.cameraStops - before, camera: mpKamera, versuch };
    });
    assert.deepEqual(stopped, { stops: 1, camera: null, versuch: null });

    // 9. Nichts gespeichert, nichts nach außen, kein seitliches Scrollen
    for (const p of [a, b]) {
      assert.deepEqual(await p.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]), [0, 0, '']);
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    assert.deepEqual(foreign, []);
    assert.deepEqual(errors, []);
    console.log('PASS: Scannen, Verbinden, Emojis, Messung, falsche/alte Codes, neue Codes, Herzschlag, Kamera-Abbruch, nichts gespeichert oder nach außen geschickt');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });
