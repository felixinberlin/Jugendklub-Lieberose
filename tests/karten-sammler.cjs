const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadDemoEngine() {
  const storeData = new Map();
  const mockStorage = {
    getItem: k => (storeData.has(k) ? storeData.get(k) : null),
    setItem: (k, v) => { storeData.set(k, String(v)); }
  };
  const sandbox = {
    console,
    Math,
    Date,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    JSON,
    localStorage: mockStorage,
    window: {}
  };
  vm.createContext(sandbox);
  for (const file of ['icons.js', 'cards-data.js', 'config.js', 'state.js']) {
    const code = fs.readFileSync(path.resolve(__dirname, '../karten-sammler', file), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }
  vm.runInContext(
    'this.KARTEN_ICONS = KARTEN_ICONS; this.KARTEN_KATALOG = KARTEN_KATALOG; this.KARTEN_CONFIG = KARTEN_CONFIG; this.KartenEngine = KartenEngine;',
    sandbox
  );
  return {
    KARTEN_ICONS: sandbox.KARTEN_ICONS,
    KARTEN_CONFIG: sandbox.KARTEN_CONFIG,
    KartenEngine: sandbox.KartenEngine,
    mockStorage
  };
}

const { KARTEN_ICONS, KARTEN_CONFIG, KartenEngine, mockStorage } = loadDemoEngine();

// 1. 300-Karten-Katalog, Open-Source-Icons, 6 Welten & Geheimkarten prüfen
assert.equal(KARTEN_CONFIG.cards.length, 300, 'Expected exactly 300 cards');
assert.equal(KARTEN_CONFIG.packs.length, 4, 'Expected 4 pack tiers');
assert.equal(KARTEN_CONFIG.combos.length, 12, 'Expected 12 secret position combos');
assert.equal(Object.keys(KARTEN_CONFIG.rarities).length, 5, 'Expected 5 rarities');
assert.equal(Object.keys(KARTEN_CONFIG.finishes).length, 4, 'Expected 4 finishes');

const rarityCounts = {};
const worldCounts = {};
let hiddenCount = 0;
let previewCount = 0;
let svgCardCount = 0;
let pngCardCount = 0;
const uniqueIds = new Set();
const uniqueNums = new Set();

for (const c of KARTEN_CONFIG.cards) {
  assert.ok(!uniqueIds.has(c.id), `Duplicate card id ${c.id}`);
  assert.ok(!uniqueNums.has(c.num), `Duplicate card num ${c.num}`);
  uniqueIds.add(c.id);
  uniqueNums.add(c.num);
  rarityCounts[c.rarity] = (rarityCounts[c.rarity] || 0) + 1;
  worldCounts[c.world] = (worldCounts[c.world] || 0) + 1;
  if (c.hidden) hiddenCount++;
  else previewCount++;
  if (c.image) {
    const imgPath = path.resolve(__dirname, '../karten-sammler', c.image);
    assert.ok(fs.existsSync(imgPath), `Missing image ${c.image} for card ${c.id}`);
    pngCardCount++;
  } else {
    assert.ok(c.icon && KARTEN_ICONS[c.icon], `Missing SVG icon ${c.icon} for card ${c.id}`);
    svgCardCount++;
  }
}

assert.deepEqual(rarityCounts, { rare: 120, epic: 85, mythic: 55, secret: 25, divine: 15 });
assert.equal(Object.keys(worldCounts).length, 6);
assert.equal(pngCardCount, 11);
assert.equal(svgCardCount, 289);
assert.ok(hiddenCount >= 90 && previewCount >= 180, `Expected mix of hidden (${hiddenCount}) and preview (${previewCount})`);

// 2. Booster-Lebenszyklus + Neuladen mitten im Öffnen + alle restlichen aufdecken
let state = KartenEngine.createInitialState();
assert.equal(state.deskPacks.length, 2, 'Starts with 2 free packs on desk');
const starterUid = state.deskPacks[0].uid;

assert.equal(KartenEngine.pickUpPack(state, starterUid).ok, true);
assert.equal(state.deskPacks[0].status, 'in_hand');
assert.equal(KartenEngine.openPackInHand(state, starterUid).ok, true);
assert.equal(state.deskPacks[0].status, 'revealing');
assert.equal(state.deskPacks[0].cards.length, 5);

const r1 = KartenEngine.revealNextCard(state, starterUid);
const r2 = KartenEngine.revealNextCard(state, starterUid);
assert.equal(r1.ok, true);
assert.equal(r2.ok, true);
const expected3rdUid = state.deskPacks[0].cards[2].uid;
KartenEngine.saveState(state, mockStorage);

const reloaded = KartenEngine.loadState(mockStorage);
assert.equal(reloaded.deskPacks[0].status, 'revealing');
assert.equal(reloaded.deskPacks[0].revealIndex, 2);
const r3 = KartenEngine.revealNextCard(reloaded, starterUid);
assert.equal(r3.card.uid, expected3rdUid, 'Reloading mid-pack must preserve exact rolled cards');

const rest = KartenEngine.revealAllRemainingCards(reloaded, starterUid);
assert.equal(rest.ok, true);
assert.equal(rest.revealed.length, 2);
assert.equal(KartenEngine.finishPack(reloaded, starterUid).ok, true);
assert.equal(reloaded.inventory.length, 5);

// 3. v1-Speicherstand-Migration prüfen
const v1Raw = {
  schemaVersion: 1,
  nextUid: 50,
  coins: 333,
  jewels: 9,
  inventory: [{ uid: 'c1', defId: 'mais', finish: 'normal', fromPack: 'starter', obtainedAt: 1 }],
  binder: { mais: 'c1' },
  showcase: ['c1']
};
const migrated = KartenEngine.sanitizeState(v1Raw);
assert.deepEqual(migrated.showcase, ['c1', null, null]);
assert.deepEqual(migrated.bookRuneSlots, [null, null, null, null]);

// 4. Geheime Positions-Kombos (falsche Position = nein, richtige Position = ja + einmalige Belohnung)
const comboState = KartenEngine.createInitialState();
const addInst = (uid, defId, finish = 'normal') => {
  comboState.inventory.push({ uid, defId, finish, fromPack: 'test', obtainedAt: 1 });
  return uid;
};

// Tisch-Kombo: ur_fightzone (kobold links, mais mitte, katze rechts)
const uKobold = addInst('u_kob', 'kobold');
const uMais = addInst('u_mai', 'mais');
const uKatze = addInst('u_kat', 'katze');
KartenEngine.placeInShowcaseSlot(comboState, 0, uMais);
KartenEngine.placeInShowcaseSlot(comboState, 1, uKobold);
KartenEngine.placeInShowcaseSlot(comboState, 2, uKatze);
assert.equal(KartenEngine.evaluateCombos(comboState, false).activeCombos.some(c => c.id === 'ur_fightzone'), false, 'Wrong slot order must NOT trigger');

const coinsBefore = comboState.coins;
const jewelsBefore = comboState.jewels;
KartenEngine.placeInShowcaseSlot(comboState, 0, uKobold);
const resCombo = KartenEngine.placeInShowcaseSlot(comboState, 1, uMais);
assert.equal(resCombo.comboResult.newlyDiscovered.some(c => c.id === 'ur_fightzone'), true, 'Exact slot order MUST trigger');
assert.equal(comboState.coins, coinsBefore + 180);
assert.equal(comboState.jewels, jewelsBefore + 3);

// Einmalige Belohnung: nochmaliges Legen darf nicht doppelt auszahlen
KartenEngine.clearShowcaseSlot(comboState, 0);
const resRepeat = KartenEngine.placeInShowcaseSlot(comboState, 0, uKobold);
assert.equal(resRepeat.comboResult.newlyDiscovered.length, 0);
assert.equal(comboState.coins, coinsBefore + 180);

// Buch-Runen-Kombo: drachen_hort (Drache Nord, 3x Gold in West/Ost/Süd)
const uDragon = addInst('u_drg', 'drache', 'holo');
const uG1 = addInst('u_g1', 'kaktus', 'gold');
const uG2 = addInst('u_g2', 'münz_kröte', 'shadow');
const uG3 = addInst('u_g3', 'kobold', 'holo');
KartenEngine.placeInBookRuneSlot(comboState, 0, uDragon);
KartenEngine.placeInBookRuneSlot(comboState, 1, uG1);
KartenEngine.placeInBookRuneSlot(comboState, 2, uG2);
const resRune = KartenEngine.placeInBookRuneSlot(comboState, 3, uG3);
const activeIds = resRune.comboResult.activeCombos.map(c => c.id);
assert.ok(activeIds.includes('drachen_hort'), 'drachen_hort book combo should trigger');
assert.ok(activeIds.includes('schatten_zirkel'), 'schatten_zirkel (4 shiny cards) should also trigger');
assert.ok(KartenEngine.piggyCap(comboState) >= KARTEN_CONFIG.piggyBaseCap + 500, 'Cap bonus from book combo applied');

// Alle geschützten Karten (Hefter, Tisch, Buch-Runen) dürfen bei sellAllDuplicates nicht verkauft werden
const sellNone = KartenEngine.sellAllDuplicates(comboState);
assert.equal(sellNone.ok, false);

// 5. Monte-Carlo-Simulation (5000 Packs pro Typ)
function seededRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
const rng = seededRng(20261204);
const simReport = [];
for (const packDef of KARTEN_CONFIG.packs) {
  let totalValue = 0;
  const N = 5000;
  for (let i = 0; i < N; i++) {
    const dummyState = { nextUid: 1, powerUps: { clover: 0, holoPolish: 0 } };
    const { cards } = KartenEngine.rollPackCards(packDef, dummyState, rng);
    for (const c of cards) totalValue += KartenEngine.cardSellValue(c);
  }
  const avgEv = totalValue / N;
  assert.ok(avgEv < packDef.price, `${packDef.name} EV (${avgEv.toFixed(1)}) must be < price (${packDef.price})`);
  simReport.push(`${packDef.name}: Preis ${packDef.price} 🪙, Ø Ladenwert ${avgEv.toFixed(1)} 🪙 (${((avgEv / packDef.price) * 100).toFixed(0)} %)`);
}

console.log('✅ Alle 300-Karten-, Geheim-Kombo- & Ökonomie-Tests bestanden!');
console.log('📊 Monte-Carlo (5.000 Packs je Stufe):');
for (const line of simReport) console.log('  -', line);
