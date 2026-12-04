// 🧪 Riesen-Arena, Kamera und Einstellungen: Menü, Weltgröße, Kamera folgt, Wischen (echter Touch),
// Mini-Karte, Gegner antippen bei verschobener Kamera, Bots, Rangliste bleibt normal.
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const URL = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
const assert = require('node:assert/strict');
const S = process.env.SCREENSHOTS;
const skip = () => { requestGameFullscreen = () => {}; welcomeNameScreen.classList.remove('active'); startScreen.classList.add('active'); };
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  const errors = [];
  for (const [w, h] of [[844, 390], [1440, 900]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    await ctx.route(/^https?:\/\//, r => r.abort()); // Nichts nach außen
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(`${w}: ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/favicon|Failed to load resource/.test(m.text())) errors.push(`${w}: ${m.text()}`); });
    await p.goto(URL); await p.waitForTimeout(700);
    await p.evaluate(skip);
    // Einstellungen
    await p.locator('#settingsStartBtn').click();
    await p.waitForTimeout(200);
    if (S) await p.screenshot({ path: path.join(S, `einst-${w}.png`) });
    const btns = await p.locator('#settingsGame .set-btn').evaluateAll(bs => bs.map(b => [b.textContent.trim(), b.offsetHeight, b.getAttribute('aria-pressed')]));
    assert.ok(btns.length >= 16 && btns.every(b => b[1] >= 44), JSON.stringify(btns));
    await p.locator('#settingsGame .set-btn', { hasText: 'Riesig' }).click();
    await p.locator('#settingsGame .set-btn', { hasText: '3 Gegner' }).click();
    await p.locator('#settingsGame .set-btn', { hasText: 'Viele' }).click();
    assert.equal(await p.locator('#settingsGame .set-btn[aria-pressed="true"]').count(), 6);
    const saved = await p.evaluate(() => JSON.parse(localStorage.getItem('lieberose_einstellungen_v1')));
    assert.equal(saved.gross, true); assert.equal(saved.gegner, 3);
    await p.locator('#settingsBackBtn').click();
    assert.match(await p.locator('#mainArenaName').textContent(), /🧪/);
    // Großes Spiel starten
    await p.evaluate(() => { starterActor = 'corn'; refreshMainMenu(); });
    await p.locator('#mainPlayBtn').click();
    await p.waitForTimeout(600);
    let st = await p.evaluate(() => ({ w: width, h: height, vw: viewWidth, vh: viewHeight, big: isBigWorld(), foes: Object.keys(actors).filter(n => n !== playerActor && isAlive(n)).length, me: playerActor, cam: { ...camera }, pos: { ...actors[playerActor].body.position } }));
    assert.ok(st.big && Math.abs(st.w - st.vw * 2.4) < 1 && Math.abs(st.h - st.vh * 1.2) < 1, JSON.stringify(st));
    assert.equal(st.foes, 3);
    const expX = Math.max(0, Math.min(st.w - st.vw, st.pos.x - st.vw / 2));
    assert.ok(Math.abs(st.cam.x - expX) < 2, `Kamera bei Figur ${JSON.stringify(st)}`);
    if (S) await p.screenshot({ path: path.join(S, `gross-${w}-start.png`) });
    // Figur nach rechts → Kamera folgt
    await p.evaluate(() => { cpuNextThrow = {}; for (const n in actors) cpuNextThrow[n] = Infinity; moveActor(playerActor, width * 0.8, height * 0.5); });
    await p.waitForTimeout(1500);
    st = await p.evaluate(() => ({ cam: { ...camera }, pos: { ...actors[playerActor].body.position }, vw: viewWidth, w: width, btn: parseFloat(actorBtn(playerActor).style.left), z: viewZoom() }));
    assert.ok(Math.abs(st.cam.x - Math.min(st.w - st.vw, st.pos.x - st.vw / 2)) < 15, JSON.stringify(st));
    assert.ok(Math.abs(st.btn - (st.pos.x - st.cam.x) * st.z) < 2, 'Knopf folgt Kamera');
    if (S) await p.screenshot({ path: path.join(S, `gross-${w}-rechts.png`) });
    // 👆 Wischen mit echtem Touch (CDP): Kamera schaut nach links, dann zurück
    const cdp = await ctx.newCDPSession(p);
    const camBefore = await p.evaluate(() => camera.x);
    const tp = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
    await p.evaluate(() => { aim = null; });
    const fx = w * 0.12, fy = h * 0.32; assert.equal(await p.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [fx, fy]), 'gameCanvas');
    await tp('touchStart', fx, fy);
    for (let i = 1; i <= 8; i++) { await tp('touchMove', fx + i * 40, fy); await p.waitForTimeout(16); }
    await p.waitForTimeout(100);
    const camDuring = await p.evaluate(() => camera.x);
    assert.ok(camDuring < camBefore - 150, `Wischen verschiebt (${camBefore} → ${camDuring})`);
    await tp('touchEnd');
    await p.waitForTimeout(700);
    assert.ok(Math.abs(await p.evaluate(() => camera.x) - camDuring) < 5, 'bleibt kurz stehen');
    await p.waitForTimeout(2200);
    assert.ok(Math.abs(await p.evaluate(() => camera.x) - camBefore) < 20, 'zurück zur Figur');
    // 🗺️ Mini-Karte mit der Maus antippen: schaut nach links oben, kein Wurf
    const k = await p.evaluate(() => { const k = miniKarte(); const z = viewZoom(); return { x: (k.x + 3) * z, y: (k.y + k.h / 2) * z }; });
    const thrownBefore = await p.evaluate(() => fallingBodies.length);
    await p.mouse.move(k.x, k.y); await p.mouse.down(); await p.waitForTimeout(150);
    assert.ok(await p.evaluate(() => camera.x) < 5, 'Karte links → Kamera links');
    await p.mouse.up();
    assert.equal(await p.evaluate(() => fallingBodies.length), thrownBefore, 'kein Wurf beim Karten-Tippen');
    await p.waitForTimeout(2300);
    // Bots: Wurfweite & Suchen
    await p.evaluate(() => { for (const n in actors) cpuNextThrow[n] = 0; });
    const p0 = await p.evaluate(() => Object.fromEntries(Object.keys(actors).filter(n => isAlive(n) && n !== playerActor).map(n => [n, { ...actors[n].body.position }])));
    await p.waitForTimeout(6000);
    const res = await p.evaluate((p0) => ({ moved: Object.keys(p0).filter(n => !isAlive(n) || Math.hypot(actors[n].body.position.x - p0[n].x, actors[n].body.position.y - p0[n].y) > 30).length, hits: Object.values(actors).reduce((s, a) => s + (a.hitsTaken || 0), 0), playing: isPlaying || spectating }), p0);
    console.log(`${w}: Bots bewegt ${res.moved}, Schaden gesamt ${Math.round(res.hits)}`);
    assert.ok(res.moved >= 1);
    if (S) await p.screenshot({ path: path.join(S, `gross-${w}-bots.png`) });
    // 🎯 Gegner antippen bei verschobener Kamera: richtiger Gegner, Wurf fliegt
    const info = await p.evaluate(() => {
      for (const n in actors) cpuNextThrow[n] = Infinity;
      const foe = Object.keys(actors).find(n => n !== playerActor && isAlive(n));
      if (!isAlive(playerActor)) return null;
      moveActor(playerActor, width * 0.75, height * 0.55);
      moveActor(foe, width * 0.75 + viewWidth * 0.25, height * 0.45);
      updateCamera(performance.now(), true);
      actorBtn(foe).style.pointerEvents = 'none';
      const q = actors[foe].body.position;
      return { foe, cam: camera.x, scr: worldToScreen(q.x, q.y), bodies: fallingBodies.length };
    });
    if (info) {
      assert.ok(info.cam > 300, 'Kamera ist verschoben');
      await p.evaluate(() => { aim = null; aimTarget = null; for (const n in actors) actors[n].lastThrow = -Infinity; });
      await tp('touchStart', info.scr.x, info.scr.y); await p.waitForTimeout(60); await tp('touchEnd');
      await p.waitForTimeout(250);
      const r = await p.evaluate(() => ({ ziel: aimTarget, bodies: fallingBodies.length }));
      assert.equal(r.ziel, info.foe, 'richtiger Gegner gewählt');
    }
    // Rangliste: immer normal groß und 5 Gegner
    await p.evaluate(() => { isPlaying = false; spectating = false; gameOverScreen.classList.remove('active'); chooseAndStart(starterActor || 'corn', true); });
    await p.waitForTimeout(500);
    st = await p.evaluate(() => ({ w: width, vw: viewWidth, big: isBigWorld(), cam: camera.x, foes: Object.keys(actors).filter(n => n !== playerActor && isAlive(n)).length }));
    assert.ok(!st.big && Math.abs(st.w - st.vw) < 1 && st.cam === 0 && st.foes === 5, JSON.stringify(st));
    if (S) await p.screenshot({ path: path.join(S, `rang-${w}.png`) });
    await ctx.close();
  }
  await browser.close();
  assert.deepEqual(errors, []);
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1); });
