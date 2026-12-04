// ⏸️ Pause-Menü, Spieluhr und 📊 Runden-Statistik: Pause friert alles ein, Weiter ohne Wurf-Lawine,
// Neu starten, Hauptmenü ohne Belohnung, nach dem eigenen K.o. bleibt alles stehen (kein Zuschauen),
// Statistik bei Niederlage und Sieg, Knopf zum Hauptmenü.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const URL = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
const S = process.env.SCREENSHOTS;

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH });
  const errors = [];
  for (const [w, h] of [[844, 390], [1440, 900]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    await ctx.route(/^https?:\/\//, r => r.abort());
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(`${w}: ${e.message}`));
    await p.goto(URL); await p.waitForTimeout(500);
    await p.evaluate(() => { requestGameFullscreen = () => {}; welcomeNameScreen.classList.remove('active'); startScreen.classList.add('active'); starterActor = 'corn'; refreshMainMenu(); });
    const start = async () => { await p.locator('#mainPlayBtn').click(); await p.waitForTimeout(300); };
    await start();

    // ⏸️ Knopf sichtbar, groß genug; Pause friert Spieluhr und Bots ein
    const box = await p.locator('#pauseBtn').boundingBox();
    assert.ok(box && box.width >= 44 && box.height >= 44, JSON.stringify(box));
    await p.locator('#pauseBtn').click();
    assert.equal(await p.evaluate(() => isPaused && pauseScreen.classList.contains('active')), true);
    if (S) await p.screenshot({ path: path.join(S, `pause-${w}.png`) });
    const frozen = await p.evaluate(async () => {
      const t0 = spielZeit(); const pos = { ...actors[Object.keys(actors).find(n => n !== playerActor && isAlive(n))].body.position };
      const bodies = fallingBodies.length;
      await new Promise(r => setTimeout(r, 1500));
      const foe = Object.keys(actors).find(n => n !== playerActor && isAlive(n));
      return { dt: spielZeit() - t0, moved: Math.hypot(actors[foe].body.position.x - pos.x, actors[foe].body.position.y - pos.y), newBodies: fallingBodies.length - bodies };
    });
    assert.ok(frozen.dt < 5 && frozen.moved < 0.5 && frozen.newBodies <= 0, JSON.stringify(frozen));
    // Weiter: keine Wurf-Lawine (Bot-Würfe sind nicht alle gleichzeitig fällig)
    const due = await p.evaluate(() => { resumeGame(); const now = spielZeit(); return Object.keys(cpuNextThrow).filter(n => isAlive(n) && n !== playerActor && cpuNextThrow[n] <= now).length; });
    assert.ok(due <= 1, `fällige Würfe nach Pause: ${due}`);
    assert.equal(await p.evaluate(() => !isPaused && !pauseScreen.classList.contains('active')), true);

    // 🔄 Neu starten aus der Pause
    await p.locator('#pauseBtn').click();
    await p.locator('#pauseRestartBtn').click();
    assert.equal(await p.evaluate(() => isPlaying && !isPaused && !pauseScreen.classList.contains('active')), true);

    // 🏠 Zum Hauptmenü: keine Belohnung
    const coins = await p.evaluate(() => shopWallet.coins);
    await p.locator('#pauseBtn').click();
    await p.locator('#pauseHomeBtn').click();
    assert.equal(await p.evaluate(() => !isPlaying && startScreen.classList.contains('active') && !gameOverScreen.classList.contains('active')), true);
    assert.equal(await p.evaluate(() => shopWallet.coins), coins);
    assert.equal(await p.evaluate(() => getComputedStyle(pauseBtn).display), 'none', 'Pause-Knopf nur in der Runde');

    // 😵 Eigener K.o.: Runde stoppt sofort, Statistik, Hauptmenü-Knopf
    await start();
    await p.evaluate(() => {
      const foe = Object.keys(actors).find(n => n !== playerActor && isAlive(n));
      applyHit(foe, playerActor, 7, false); // ein Treffer von dir
      applyHit(playerActor, foe, 9999, false);
    });
    const after = await p.evaluate(async () => {
      const snap = () => Object.keys(actors).filter(isAlive).map(n => ({ ...actors[n].body.position }));
      const a = snap(); const bodies = fallingBodies.length;
      await new Promise(r => setTimeout(r, 1800));
      const b = snap();
      return { battle: battleRunning(), spectating, maxMove: Math.max(0, ...a.map((q, i) => Math.hypot(b[i].x - q.x, b[i].y - q.y))), bodies: fallingBodies.length - bodies };
    });
    assert.ok(!after.battle && !after.spectating && after.maxMove < 0.5 && after.bodies <= 0, JSON.stringify(after));
    await p.waitForSelector('#gameOverScreen.active');
    const lost = await p.evaluate(() => ({ title: gameOverTitle.textContent, stats: [...document.querySelectorAll('#roundStats .stat')].map(s => s.textContent), home: changeBtn.textContent }));
    assert.equal(lost.title, 'BUMM! 💥');
    assert.equal(lost.stats.length, 6, JSON.stringify(lost));
    assert.match(lost.stats[0], /6 von 6/); // 5 Gegner leben noch → Platz 6
    assert.match(lost.stats[2], /^💥7/);
    assert.match(lost.stats[4], /^🎯1/);
    assert.match(lost.home, /HAUPTMENÜ/);
    for (const id of ['restartBtn', 'changeBtn']) {
      const b = await p.locator(`#${id}`).boundingBox();
      assert.ok(b && b.height >= 44 && b.y + b.height <= h, `${id} sichtbar: ${JSON.stringify(b)}`);
    }
    if (S) await p.screenshot({ path: path.join(S, `verloren-${w}.png`) });
    await p.locator('#changeBtn').click();
    assert.equal(await p.evaluate(() => startScreen.classList.contains('active') && !gameOverScreen.classList.contains('active')), true);

    // 🏆 Sieg: Platz 1, alle K.o.s von dir
    await start();
    await p.evaluate(() => { for (const n of Object.keys(actors)) if (n !== playerActor && isAlive(n)) applyHit(n, playerActor, 9999, false); });
    await p.waitForSelector('#gameOverScreen.active');
    const won = await p.evaluate(() => ({ title: gameOverTitle.textContent, stats: [...document.querySelectorAll('#roundStats .stat')].map(s => s.textContent) }));
    assert.equal(won.title, 'SIEG! 🏆');
    assert.match(won.stats[0], /1 von 6/);
    assert.match(won.stats[5], /^💀5/);
    if (S) await p.screenshot({ path: path.join(S, `sieg-${w}.png`) });
    console.log(`${w}×${h}: Pause, Spieluhr, Neustart, Hauptmenü, Stopp nach K.o., Statistik OK`);
    await ctx.close();
  }
  await browser.close();
  assert.deepEqual(errors, []);
  console.log('PASS');
})().catch(e => { console.error(e); process.exit(1); });
