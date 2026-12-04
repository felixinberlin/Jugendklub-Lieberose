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
  const animeCode = fs.readFileSync(path.resolve(__dirname, '../lib/anime-3.2.2.min.js'), 'utf8');
  vm.runInContext(animeCode, sandbox, { filename: 'anime-3.2.2.min.js' });
  for (const file of ['icons.js', 'cards-data.js', 'config.js', 'card-animations.js', 'state.js']) {
    const code = fs.readFileSync(path.resolve(__dirname, '../karten-sammler', file), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }
  vm.runInContext(
    'this.KARTEN_ICONS = KARTEN_ICONS; this.KARTEN_KATALOG = KARTEN_KATALOG; this.KARTEN_CONFIG = KARTEN_CONFIG; this.KartenAnim = KartenAnim; this.KartenEngine = KartenEngine;',
    sandbox
  );
  return {
    KARTEN_ICONS: sandbox.KARTEN_ICONS,
    KARTEN_CONFIG: sandbox.KARTEN_CONFIG,
    KartenAnim: sandbox.KartenAnim,
    KartenEngine: sandbox.KartenEngine,
    mockStorage
  };
}

const { KARTEN_ICONS, KARTEN_CONFIG, KartenAnim, KartenEngine, mockStorage } = loadDemoEngine();

// 1. 300-Karten-Katalog, 14 Tisch-Kombos & 9 Plätze prüfen
assert.equal(KARTEN_CONFIG.cards.length, 300, 'Expected exactly 300 cards');
assert.equal(KARTEN_CONFIG.showcaseSlots, 9, 'Expected 9 slots on 3x3 table');
assert.equal(KARTEN_CONFIG.combos.length, 14, 'Expected 14 spatial table combos');

const rarityCounts = {};
for (const c of KARTEN_CONFIG.cards) {
  rarityCounts[c.rarity] = (rarityCounts[c.rarity] || 0) + 1;
  if (c.image) {
    assert.ok(fs.existsSync(path.resolve(__dirname, '../karten-sammler', c.image)));
  } else {
    assert.ok(c.icon && KARTEN_ICONS[c.icon], `Missing SVG icon ${c.icon}`);
  }
}
assert.deepEqual(rarityCounts, { rare: 120, epic: 85, mythic: 55, secret: 25, divine: 15 });

// 2. Booster-Lebenszyklus + Reload-Recovery
let state = KartenEngine.createInitialState();
assert.equal(state.showcase.length, 9);
const starterUid = state.deskPacks[0].uid;
assert.equal(KartenEngine.pickUpPack(state, starterUid).ok, true);
assert.equal(KartenEngine.openPackInHand(state, starterUid).ok, true);
assert.equal(KartenEngine.revealNextCard(state, starterUid).ok, true);
const expected2nd = state.deskPacks[0].cards[1].uid;
KartenEngine.saveState(state, mockStorage);
const reloaded = KartenEngine.loadState(mockStorage);
assert.equal(KartenEngine.revealNextCard(reloaded, starterUid).card.uid, expected2nd);
assert.equal(KartenEngine.revealAllRemainingCards(reloaded, starterUid).ok, true);
assert.equal(KartenEngine.finishPack(reloaded, starterUid).ok, true);
assert.equal(reloaded.inventory.length, 5);

// 3. v1/v2 Migration (1-3 Plätze -> 9 Plätze)
const v1Migrated = KartenEngine.sanitizeState({
  schemaVersion: 2,
  inventory: [{ uid: 'c1', defId: 'mais', finish: 'normal', fromPack: 'starter', obtainedAt: 1 }],
  binder: { mais: 'c1' },
  showcase: ['c1', null, null]
});
assert.equal(v1Migrated.showcase.length, 9);
assert.equal(v1Migrated.showcase[0], 'c1');
assert.equal(v1Migrated.showcase[8], null);

// 4. 3×3 Positions-Kombos + Tauschen + Zurück in den Hefter
const s = KartenEngine.createInitialState();
const addInst = (uid, defId, finish = 'normal') => {
  s.inventory.push({ uid, defId, finish, fromPack: 'test', obtainedAt: 1 });
  return uid;
};

// Reihe: Kobold - Mais - Katze in Reihe 2 (Plätze 3, 4, 5)
const uKob = addInst('u1', 'kobold');
const uMai = addInst('u2', 'mais');
const uKat = addInst('u3', 'katze');
KartenEngine.placeInShowcaseSlot(s, 3, uMai);
KartenEngine.placeInShowcaseSlot(s, 4, uKob);
KartenEngine.placeInShowcaseSlot(s, 5, uKat);
assert.equal(KartenEngine.evaluateCombos(s, false).activeCombos.some(c => c.id === 'ur_fightzone'), false, 'Wrong order must NOT trigger');

const coinsBefore = s.coins;
const swapRes = KartenEngine.swapShowcaseSlots(s, 3, 4);
assert.equal(swapRes.comboResult.newlyDiscovered.some(c => c.id === 'ur_fightzone'), true, 'Swapping into exact row MUST trigger');
assert.ok(swapRes.comboResult.highlightedSlots.includes(3) && swapRes.comboResult.highlightedSlots.includes(4) && swapRes.comboResult.highlightedSlots.includes(5));
assert.equal(s.coins, coinsBefore + 180);

// Zurück in den Hefter (ohne Klonen)
const retRes = KartenEngine.returnCardToBinder(s, uKob);
assert.equal(retRes.ok, true);
assert.equal(s.showcase[3], null);
assert.equal(s.binder.kobold, uKob);

// Diagonaler Zeitsprung / Gold-Festung [0, 2, 4, 6, 8] + Voller Tisch (9 Plätze, 4+ Welten)
const s2 = KartenEngine.createInitialState();
const addInst2 = (uid, defId, finish = 'normal') => {
  s2.inventory.push({ uid, defId, finish, fromPack: 'test', obtainedAt: 1 });
  return uid;
};
KartenEngine.placeInShowcaseSlot(s2, 0, addInst2('g0', 'schatz_1', 'holo')); // Gold, Schatzkammer
KartenEngine.placeInShowcaseSlot(s2, 2, addInst2('g2', 'schatz_2', 'gold')); // Gold, Schatzkammer
KartenEngine.placeInShowcaseSlot(s2, 4, addInst2('d4', 'drache', 'shadow')); // Drache Zentrum
KartenEngine.placeInShowcaseSlot(s2, 6, addInst2('g6', 'kaktus', 'holo'));   // Gold, Pflanzen-Welt
const hortRes = KartenEngine.placeInShowcaseSlot(s2, 8, addInst2('g8', 'münz_kröte', 'gold')); // Gold, Schatzkammer
assert.ok(hortRes.comboResult.activeCombos.some(c => c.id === 'drachen_hort'), '4 corners Gold + Dragon center triggers drachen_hort');
assert.ok(hortRes.comboResult.activeCombos.some(c => c.id === 'schatten_zirkel'), '4 shiny corners triggers schatten_zirkel');

// Restliche 4 Plätze füllen mit 4+ Welten -> Voller Tisch
KartenEngine.placeInShowcaseSlot(s2, 1, addInst2('m1', 'zeus'));       // Fightzone
KartenEngine.placeInShowcaseSlot(s2, 3, addInst2('m3', 'goblin'));     // Feuer, Fightzone
KartenEngine.placeInShowcaseSlot(s2, 5, addInst2('m5', 'poseidon'));   // Mythologie
const fullRes = KartenEngine.placeInShowcaseSlot(s2, 7, addInst2('m7', 'uhr_käfer')); // Teleport & Zeit
assert.ok(fullRes.comboResult.activeCombos.some(c => c.id === 'voller_tisch'), 'All 9 slots with 4+ worlds triggers voller_tisch');
assert.equal(fullRes.comboResult.activeCombos.some(c => c.id === 'drachen_herz'), false);

// Geschützte Karten: keine freien Doppelten zum Verkaufen
assert.equal(KartenEngine.sellAllDuplicates(s2).ok, false);

// 5. Monte-Carlo-Simulation (5000 Packs pro Typ)
function seededRng(seed) {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 4294967296;
  };
}
const rng = seededRng(20261204);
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
}

// 6. Modulares 5-Schichten-Animationssystem prüfen (Base, Creature, Element, Rarity, Finish)
const motionCounts = { breathe: 0, float: 0, wings: 0, rotate: 0, morph: 0 };
for (const c of KARTEN_CONFIG.cards) {
  const layers = KartenAnim.resolveLayers(c, 'holo');
  assert.ok(layers.base && layers.base.src);
  assert.ok(motionCounts[layers.creature.id] !== undefined, `Unknown creature anim ${layers.creature.id}`);
  motionCounts[layers.creature.id]++;
  assert.equal(layers.element.id, c.element);
  assert.equal(layers.rarity.id, c.rarity);
  assert.equal(layers.finish.id, 'holo');
}
for (const [m, count] of Object.entries(motionCounts)) {
  assert.ok(count >= 5, `Expected at least 5 cards with creature motion '${m}', got ${count}`);
}
const sampleSvgHtml = KartenAnim.renderLivingStageHtml(KARTEN_CONFIG.cards.find(c => c.id === 'drache'), 'gold', { hero: true });
assert.ok(sampleSvgHtml.includes('data-living-hero="1"') && sampleSvgHtml.includes('lc-fin-gold'));
const sampleMorphHtml = KartenAnim.renderLivingStageHtml(KARTEN_CONFIG.cards.find(c => c.id === 'ranke'), 'shadow', { hero: true });
assert.ok(sampleMorphHtml.includes('lc-morph-path') && sampleMorphHtml.includes('lc-fin-shadow'));

console.log('✅ Alle 3×3-Tisch-, Drag/Swap-, 14-Kombo-, 300-Karten- & 5-Schichten-Animations-Tests bestanden!');
console.log('🎬 Kreatur-Bewegungen:', motionCounts);
