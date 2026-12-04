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
  for (const file of ['config.js', 'state.js']) {
    const code = fs.readFileSync(path.resolve(__dirname, '../karten-sammler', file), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }
  // In vm sind const-Deklarationen im lexikalischen Scope, nicht automatisch auf sandbox
  vm.runInContext('this.KARTEN_CONFIG = KARTEN_CONFIG; this.KartenEngine = KartenEngine;', sandbox);
  return { KARTEN_CONFIG: sandbox.KARTEN_CONFIG, KartenEngine: sandbox.KartenEngine, mockStorage };
}

const { KARTEN_CONFIG, KartenEngine, mockStorage } = loadDemoEngine();

// 1. Katalog-Integrität prüfen (30 Karten, 4 Packs, 5 Seltenheiten, 4 Finishes)
assert.equal(KARTEN_CONFIG.cards.length, 30, 'Expected 30 base cards');
assert.equal(KARTEN_CONFIG.packs.length, 4, 'Expected 4 pack tiers');
assert.equal(Object.keys(KARTEN_CONFIG.rarities).length, 5, 'Expected 5 rarities');
assert.equal(Object.keys(KARTEN_CONFIG.finishes).length, 4, 'Expected 4 finishes');
const uniqueIds = new Set(KARTEN_CONFIG.cards.map(c => c.id));
assert.equal(uniqueIds.size, 30, 'Card IDs must be unique');
const uniqueNums = new Set(KARTEN_CONFIG.cards.map(c => c.num));
assert.equal(uniqueNums.size, 30, 'Card numbers must be unique');

// 2. Booster-Lebenszyklus + Neuladen mitten im Öffnen (keine Neuwürfelung/Duplikate)
let state = KartenEngine.createInitialState();
assert.equal(state.deskPacks.length, 1, 'Starts with 1 free pack on desk');
const starterUid = state.deskPacks[0].uid;

let res = KartenEngine.pickUpPack(state, starterUid);
assert.equal(res.ok, true);
assert.equal(state.deskPacks[0].status, 'in_hand');

res = KartenEngine.openPackInHand(state, starterUid);
assert.equal(res.ok, true);
assert.equal(state.deskPacks[0].status, 'revealing');
assert.equal(state.deskPacks[0].cards.length, 5);

// 2 Karten aufdecken, dann speichern & neu laden
let r1 = KartenEngine.revealNextCard(state, starterUid);
let r2 = KartenEngine.revealNextCard(state, starterUid);
assert.equal(r1.ok, true);
assert.equal(r2.ok, true);
const expected3rdUid = state.deskPacks[0].cards[2].uid;
KartenEngine.saveState(state, mockStorage);

const reloaded = KartenEngine.loadState(mockStorage);
assert.equal(reloaded.deskPacks[0].status, 'revealing');
assert.equal(reloaded.deskPacks[0].revealIndex, 2);
const r3 = KartenEngine.revealNextCard(reloaded, starterUid);
assert.equal(r3.card.uid, expected3rdUid, 'Reloading mid-pack must preserve exact rolled cards');

while (KartenEngine.revealNextCard(reloaded, starterUid).ok) {}
const fin = KartenEngine.finishPack(reloaded, starterUid);
assert.equal(fin.ok, true);
assert.equal(reloaded.deskPacks.length, 0);
assert.equal(reloaded.inventory.length, 5);

// 3. Hefter & Ehren-Vitrine schützen vor Massenverkauf
const beforeCount = reloaded.inventory.length;
const firstCard = reloaded.inventory[0];
assert.equal(KartenEngine.isProtectedCard(reloaded, firstCard.uid), true, 'First copy auto-slotted in binder');
const showRes = KartenEngine.toggleShowcaseCard(reloaded, firstCard.uid);
assert.equal(showRes.ok, true);
assert.ok(KartenEngine.showcaseRatePerSec(reloaded) > 0, 'Showcase must produce coins/sec');

// Simuliere 10 Sekunden passives Einkommen + Abholen ins Sparschwein
reloaded.lastIncomeAt -= 10000;
const ticked = KartenEngine.tickPassiveIncome(reloaded, Date.now());
assert.ok(ticked > 0, 'Passive income must accrue');
if (Math.floor(reloaded.piggyBank) >= 1) {
  const prevCoins = reloaded.coins;
  const col = KartenEngine.collectPiggyBank(reloaded);
  assert.equal(col.ok, true);
  assert.ok(reloaded.coins > prevCoins);
}

// 4. Kauf einer Gold-Box & Power-Ups + Marktplatz + Doppelten-Schutz + Pleite-Schutz
reloaded.coins = 2000;
const buyGold = KartenEngine.buyPack(reloaded, 'gold', 'coins');
assert.equal(buyGold.ok, true);
assert.equal(reloaded.coins, 1450);

// Power-Ups kaufen & anwenden
const buyClover = KartenEngine.buyPowerUp(reloaded, 'clover');
const buyPolish = KartenEngine.buyPowerUp(reloaded, 'holoPolish');
const buyMagnet = KartenEngine.buyPowerUp(reloaded, 'magnet');
assert.equal(buyClover.ok, true);
assert.equal(buyPolish.ok, true);
assert.equal(buyMagnet.ok, true);

KartenEngine.pickUpPack(reloaded, buyGold.pack.uid);
KartenEngine.openPackInHand(reloaded, buyGold.pack.uid);
assert.equal(reloaded.powerUps.clover, 0, 'Clover consumed on pack open');
assert.equal(reloaded.powerUps.holoPolish, 0, 'Holo polish consumed on pack open');
const goldCards = buyGold.pack.cards;
assert.ok(goldCards.some(c => c.finish !== 'normal'), 'Holo polish guarantees shiny card');
while (KartenEngine.revealNextCard(reloaded, buyGold.pack.uid).ok) {}
KartenEngine.finishPack(reloaded, buyGold.pack.uid);

// Doppelte: geschützte Karten im Hefter/Vitrine bleiben unangetastet
const invBeforeDupes = reloaded.inventory.length;
const protectedUids = new Set([...reloaded.showcase, ...Object.values(reloaded.binder)]);
const sellDupes = KartenEngine.sellAllDuplicates(reloaded);
if (invBeforeDupes > protectedUids.size) {
  assert.equal(sellDupes.ok, true);
  for (const uid of protectedUids) {
    assert.ok(reloaded.inventory.some(c => c.uid === uid), 'Protected card must remain in inventory');
  }
}

// Marktplatz-Angebot testen (erzeugt freie Seltene Karten für 2x Selten -> Episch Tausch)
reloaded.inventory.push(
  { uid: 'test_r1', defId: 'mais', finish: 'normal', fromPack: 'starter', obtainedAt: 1 },
  { uid: 'test_r2', defId: 'katze', finish: 'normal', fromPack: 'starter', obtainedAt: 1 }
);
reloaded.binder.mais = reloaded.binder.mais || 'other_mais';
reloaded.binder.katze = reloaded.binder.katze || 'other_katze';
const tradeOffer = reloaded.marketOffers.find(o => o.kind === 'trade_2rare_for_epic');
assert.ok(tradeOffer, 'Trade offer must exist');
const tradeRes = KartenEngine.fulfillMarketOffer(reloaded, tradeOffer.id);
assert.equal(tradeRes.ok, true, 'Trade 2 rare -> 1 epic should succeed');

// Alle Bildpfade in config.js existieren im Repo-Wurzelverzeichnis
for (const c of KARTEN_CONFIG.cards) {
  if (c.image) {
    const imgPath = path.resolve(__dirname, '../karten-sammler', c.image);
    assert.ok(fs.existsSync(imgPath), `Missing image ${c.image} for card ${c.id}`);
  }
}

// Pleite-Schutz prüfen
reloaded.coins = 10;
reloaded.deskPacks = [];
assert.equal(KartenEngine.canClaimRescuePack(reloaded), true);
const rescue = KartenEngine.claimRescuePack(reloaded);
assert.equal(rescue.ok, true);
assert.equal(reloaded.deskPacks.length, 1);

// 5. Monte-Carlo-Simulation (5000 Packs pro Typ): EV darf nicht über Kaufpreis explodieren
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
  assert.ok(avgEv < packDef.price, `${packDef.name} EV (${avgEv.toFixed(1)}) must be < price (${packDef.price}) to avoid infinite loop`);
  simReport.push(`${packDef.name}: Preis ${packDef.price} 🪙, Ø Ladenwert ${avgEv.toFixed(1)} 🪙 (${((avgEv / packDef.price) * 100).toFixed(0)} %)`);
}

console.log('✅ Alle Kartensammler-Tests bestanden!');
console.log('📊 Monte-Carlo (5.000 Packs je Stufe):');
for (const line of simReport) console.log('  -', line);
