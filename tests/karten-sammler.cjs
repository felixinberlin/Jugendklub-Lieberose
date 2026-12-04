const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadDemoEngine() {
  const storeData = new Map();
  const mockStorage = {
    getItem: k => (storeData.has(k) ? storeData.get(k) : null),
    setItem: (k, v) => { storeData.set(k, String(v)); },
    removeItem: k => { storeData.delete(k); }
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
  for (const file of ['icons.js', 'cards-data.js', 'config.js', 'secret-book.js', 'card-animations.js', 'state.js', 'highscores.js']) {
    const code = fs.readFileSync(path.resolve(__dirname, '../karten-sammler', file), 'utf8');
    vm.runInContext(code, sandbox, { filename: file });
  }
  vm.runInContext(
    'this.KARTEN_ICONS = KARTEN_ICONS; this.KARTEN_KATALOG = KARTEN_KATALOG; this.KARTEN_CONFIG = KARTEN_CONFIG; this.GeheimBuch = GeheimBuch; this.KartenAnim = KartenAnim; this.KartenEngine = KartenEngine; this.KartenHighscores = KartenHighscores;',
    sandbox
  );
  return {
    KARTEN_ICONS: sandbox.KARTEN_ICONS,
    KARTEN_CONFIG: sandbox.KARTEN_CONFIG,
    GeheimBuch: sandbox.GeheimBuch,
    KartenAnim: sandbox.KartenAnim,
    KartenEngine: sandbox.KartenEngine,
    KartenHighscores: sandbox.KartenHighscores,
    mockStorage
  };
}

const { KARTEN_ICONS, KARTEN_CONFIG, GeheimBuch, KartenAnim, KartenEngine, KartenHighscores, mockStorage } = loadDemoEngine();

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

// 7. Multiversum-Lore (300 einzigartige 1-2-Satz-Geschichten ohne Wiederholungen) & Verborgenes Buch (9 Kapitel)
const uniqueLoreSet = new Set();
const uniqueSentenceSet = new Set();
let totalSentences = 0;
for (const c of KARTEN_CONFIG.cards) {
  assert.ok(typeof c.lore === 'string' && c.lore.trim().length >= 25 && c.lore.trim().length <= 230, `Bad lore length on ${c.id}: ${c.lore?.length}`);
  const sentences = c.lore.split(/(?<!\d)[.!?]+(?!\d)/).map(t => t.trim()).filter(t => t.length > 0);
  assert.ok(sentences.length >= 1 && sentences.length <= 2, `Card ${c.id} has ${sentences.length} sentences`);
  assert.equal(uniqueLoreSet.has(c.lore), false, `Duplicate lore string on ${c.id}`);
  uniqueLoreSet.add(c.lore);
  for (const s of sentences) {
    const norm = s.toLowerCase().replace(/[^a-zäöüß0-9]+/gi, ' ').trim();
    assert.equal(uniqueSentenceSet.has(norm), false, `Duplicate sentence across catalog on ${c.id}: "${s}"`);
    uniqueSentenceSet.add(norm);
    totalSentences++;
  }
}
assert.equal(uniqueLoreSet.size, 300, 'All 300 cards must have unique full lore');
assert.equal(uniqueSentenceSet.size, totalSentences, 'Zero duplicate sentences allowed across 300 cards');

const mythosCorpus = KARTEN_CONFIG.cards.map(c => c.lore).join(' ');
for (const term of ['Saat-Architekten', 'Malakor', 'Knall', 'Riss', 'Mais', 'Götter']) {
  assert.ok(mythosCorpus.includes(term), `Connected mythos must include ${term}`);
}

const bState = KartenEngine.createInitialState();
assert.equal(bState.unlockedBookChapters.length, 0);
const putCard = (uid, defId) => { bState.inventory.push({ uid, defId, finish: 'normal', fromPack: 'test', obtainedAt: 1 }); return uid; };

// Kapitel I: Katze + Mais darf NICHT freischalten; erst wenn Mais allein auf Platz 5 (index 4) bleibt, schaltet Kapitel I frei
const bMais = putCard('bm', 'mais');
const bKat = putCard('bk', 'katze');
KartenEngine.placeInShowcaseSlot(bState, 0, bKat);
KartenEngine.placeInShowcaseSlot(bState, 4, bMais);
assert.equal(bState.unlockedBookChapters.includes('cap_1'), false, 'Mais with another card must NOT unlock cap_1');
const cap1Res = KartenEngine.clearShowcaseSlot(bState, 0);
assert.equal(cap1Res.unlockedBookChapter?.id, 'cap_1', 'Mais alone on center Platz 5 unlocks cap_1');
assert.equal(cap1Res.unlockedBookChapter.minimalMaisChapter, true);
assert.equal(cap1Res.unlockedBookChapter.image, '../mais.png');

// Kapitel II-VI prüfen
KartenEngine.clearAllShowcase(bState);
KartenEngine.placeInShowcaseSlot(bState, 0, bKat);
KartenEngine.placeInShowcaseSlot(bState, 1, putCard('bmau', 'maus'));
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 2, putCard('bgur', 'gurke')).unlockedBookChapter?.id, 'cap_2');

KartenEngine.clearAllShowcase(bState);
KartenEngine.placeInShowcaseSlot(bState, 3, putCard('br1', 'ranke'));
KartenEngine.placeInShowcaseSlot(bState, 4, putCard('br2', 'pilz'));
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 5, putCard('br3', 'kaktus')).unlockedBookChapter?.id, 'cap_3');

KartenEngine.clearAllShowcase(bState);
KartenEngine.placeInShowcaseSlot(bState, 6, putCard('bt1', 'uhr_käfer'));
KartenEngine.placeInShowcaseSlot(bState, 7, putCard('bt2', 'teleport_krake'));
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 8, putCard('bt3', 'nebel_eule')).unlockedBookChapter?.id, 'cap_4');

KartenEngine.clearAllShowcase(bState);
KartenEngine.placeInShowcaseSlot(bState, 0, putCard('bd1', 'funken_fuchs'));
KartenEngine.placeInShowcaseSlot(bState, 4, putCard('bd2', 'lava_lotus'));
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 8, putCard('bd3', 'goblin')).unlockedBookChapter?.id, 'cap_5');

KartenEngine.clearAllShowcase(bState);
KartenEngine.placeInShowcaseSlot(bState, 1, putCard('bs1', 'kobold'));
KartenEngine.placeInShowcaseSlot(bState, 4, putCard('bs2', 'fledermaus'));
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 7, putCard('bs3', 'münz_kröte')).unlockedBookChapter?.id, 'cap_6');

// Kapitel VII: 6 Welten in Schöpfungs-Reihenfolge 1..6 (falsche Reihenfolge darf nicht auslösen)
KartenEngine.clearAllShowcase(bState);
const w1 = putCard('w1', 'musiala');       // Fightzone
const w2 = putCard('w2', 'weltenbaum');    // Pflanzen-Welt
const w3 = putCard('w3', 'chrono_fuchs');  // Teleport & Zeit
const w4 = putCard('w4', 'drache_1');      // Drachen-Reich
const w5 = putCard('w5', 'poseidon');      // Mythologie
const w6 = putCard('w6', 'schatz_1');      // Schatzkammer
KartenEngine.placeInShowcaseSlot(bState, 0, w2); // falsch auf 1
KartenEngine.placeInShowcaseSlot(bState, 1, w1);
KartenEngine.placeInShowcaseSlot(bState, 2, w3);
KartenEngine.placeInShowcaseSlot(bState, 3, w4);
KartenEngine.placeInShowcaseSlot(bState, 4, w5);
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 5, w6).unlockedBookChapter, null, 'Wrong world order must NOT unlock cap_7');
assert.equal(KartenEngine.swapShowcaseSlots(bState, 0, 1).unlockedBookChapter?.id, 'cap_7', 'Exact 6-world order unlocks cap_7');

// Kapitel VIII: Gegendiagonale 3 -> 5 -> 7 (Malakor / Riss-im-Spiegel -> Steinerner Golem -> Kristall-Kugel)
KartenEngine.clearAllShowcase(bState);
const m1 = putCard('mal1', 'zeit_2');
const m2 = putCard('mal2', 'myth_27');
const m3 = putCard('mal3', 'schatz_17');
KartenEngine.placeInShowcaseSlot(bState, 2, m3); // falsch oben rechts
KartenEngine.placeInShowcaseSlot(bState, 4, m2);
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 6, m1).unlockedBookChapter, null, 'Wrong anti-diagonal order must NOT unlock cap_8');
assert.equal(KartenEngine.swapShowcaseSlots(bState, 2, 6).unlockedBookChapter?.id, 'cap_8', 'Exact 3->5->7 order unlocks cap_8');

// Kapitel IX: Rechte Spalte 3 -> 6 -> 9 (Finale Offenbarung: Drachen-Ei -> Lesezeichen -> Jugendklub-Festung)
KartenEngine.clearAllShowcase(bState);
const r1 = putCard('rev1', 'drache_2');
const r2 = putCard('rev2', 'schatz_12');
const r3 = putCard('rev3', 'klub_burg');
KartenEngine.placeInShowcaseSlot(bState, 2, r1);
KartenEngine.placeInShowcaseSlot(bState, 5, r3); // falsch vertauscht
assert.equal(KartenEngine.placeInShowcaseSlot(bState, 8, r2).unlockedBookChapter, null, 'Wrong right-column order must NOT unlock cap_9');
assert.equal(KartenEngine.swapShowcaseSlots(bState, 5, 8).unlockedBookChapter?.id, 'cap_9', 'Exact 3->6->9 order unlocks cap_9');

assert.equal(GeheimBuch.CHAPTERS.length, 9);
assert.equal(bState.unlockedBookChapters.length, GeheimBuch.CHAPTERS.length);

// Geheimhaltung prüfen: weder in credits.js noch in der Spielanleitung (#helpModal) erwähnt
const creditsText = fs.readFileSync(path.resolve(__dirname, '../js/credits.js'), 'utf8');
const htmlText = fs.readFileSync(path.resolve(__dirname, '../karten-sammler/index.html'), 'utf8');
const helpStart = htmlText.indexOf('id="helpModal"');
const helpEnd = htmlText.indexOf('id="secretBookModal"');
const helpSection = htmlText.slice(helpStart, helpEnd);
assert.equal(/mysterien|faszination|geheimbuch|das buch/i.test(creditsText), false, 'Secret book must NOT appear in credits');
assert.equal(/mysterien|faszination|geheimbuch|das buch/i.test(helpSection), false, 'Secret book must NOT appear in instructions');

// 8. Sammler-Punkte, gemeinsamer Spielername (Fightzone <-> Kartensammler) & API-Handler
const scoreState = KartenEngine.createInitialState();
scoreState.inventory.push(
  { uid: 'sc1', defId: 'mais', finish: 'normal', fromPack: 'test', obtainedAt: 1 },   // rare 10 + 0 = 10
  { uid: 'sc2', defId: 'mais', finish: 'shadow', fromPack: 'test', obtainedAt: 2 },   // best finish für mais -> 10 + 75 = 85 (keine Doppelzählung!)
  { uid: 'sc3', defId: 'zeus', finish: 'gold', fromPack: 'test', obtainedAt: 3 }      // divine 350 + 35 = 385
);
scoreState.binder.mais = 'sc2';
scoreState.binder.zeus = 'sc3';
scoreState.discoveredCombos.push('center_king', 'top_row'); // 2 * 100 = 200
const colStats = KartenEngine.computeCollectionStats(scoreState);
assert.equal(colStats.uniqueCards, 2);
assert.equal(colStats.shinySpecies, 2);
assert.equal(colStats.combos, 2);
assert.equal(colStats.currentScore, 85 + 385 + 200);
assert.equal(colStats.bestScore, 670);
// Doppelten Mais verkaufen darf bestScore nicht senken!
KartenEngine.sellCardShop(scoreState, 'sc1', true);
assert.equal(KartenEngine.computeCollectionStats(scoreState).bestScore, 670);

// Gemeinsamer Spielername aus Fightzone wird übernommen & bei Namenswechsel bleiben Fightzone-Pokale erhalten!
mockStorage.setItem('lieberose_trophies_v2_reset', JSON.stringify({
  total: 12,
  solo: 10,
  team: 2,
  totalScore: 420,
  highScore: 85,
  playerName: '⚡ Blitz-Drache',
  nameChangedAt: 123456
}));
mockStorage.setItem('lieberose_public_highscores_v1', JSON.stringify([
  { name: '⚡ Blitz-Drache', score: 85, trophies: 12, actor: 'drache', date: 123456 }
]));

assert.equal(KartenHighscores.isValidNickname('Max Mustermann'), false, 'Free text must be rejected');
assert.equal(KartenHighscores.isValidNickname('⚡ Blitz-Drache'), true);
assert.equal(KartenHighscores.ensurePlayerIdentity(true), '⚡ Blitz-Drache');

KartenHighscores.recordCardScore(colStats);
let savedCardRows = KartenHighscores.loadCardScores();
assert.equal(savedCardRows.length, 1);
assert.equal(savedCardRows[0].name, '⚡ Blitz-Drache');
assert.equal(savedCardRows[0].score, 670);
assert.equal(savedCardRows[0].uniqueCards, 2);

async function runAsyncHighscoreAndApiTests() {
  const freshValidNick = '👑 Gold-Drache';
  assert.equal(KartenHighscores.isValidNickname(freshValidNick), true);
  const badChange = await KartenHighscores.changePlayerName('Freier Name 123', colStats);
  assert.equal(badChange.ok, false, 'Free text nickname change must fail');

  const okChange = await KartenHighscores.changePlayerName(freshValidNick, colStats);
  assert.equal(okChange.ok, true);
  assert.equal(KartenHighscores.getPlayerName(), freshValidNick);

  const trophyBlob = JSON.parse(mockStorage.getItem('lieberose_trophies_v2_reset'));
  assert.equal(trophyBlob.total, 12, 'Fightzone trophies preserved on rename');
  assert.equal(trophyBlob.highScore, 85, 'Fightzone highScore preserved on rename');
  assert.equal(trophyBlob.playerName, freshValidNick);
  assert.equal(KartenHighscores.loadFightzoneScores()[0].name, freshValidNick, 'Fightzone leaderboard entry synced on rename');
  assert.equal(KartenHighscores.loadCardScores()[0].name, freshValidNick, 'Card leaderboard entry synced on rename');

  // API-Handler im lokalen Modus testen (api/highscores.js)
  const apiHandler = require('../api/highscores.js');
  const callApi = async (method, opts = {}) => {
    let statusCode = 200;
    let bodyOut = null;
    const req = { method, query: opts.query || {}, body: opts.body, headers: {} };
    const res = {
      setHeader() {},
      status(code) { statusCode = code; return this; },
      json(obj) { bodyOut = obj; return this; },
      end() { return this; }
    };
    await apiHandler(req, res);
    return { statusCode, body: bodyOut };
  };

  const getSug = await callApi('GET', { query: { action: 'suggestions' } });
  assert.equal(getSug.statusCode, 200);
  assert.equal(getSug.body.suggestions.length, 5);
  assert.ok(getSug.body.suggestions.every(n => KartenHighscores.isValidNickname(n)));

  const getCards = await callApi('GET', { query: { game: 'cards' } });
  assert.equal(getCards.statusCode, 200);
  assert.equal(getCards.body.game, 'cards');
  assert.ok(Array.isArray(getCards.body.scores));

  const rejectFree = await callApi('POST', {
    body: { action: 'submit', game: 'cards', name: 'FreierText', score: 100, playerId: 'p_123456', playerSecret: 's_12345678' }
  });
  assert.equal(rejectFree.statusCode, 400);

  const rejectHugeScore = await callApi('POST', {
    body: { action: 'submit', game: 'cards', name: freshValidNick, score: 999999, playerId: 'p_123456', playerSecret: 's_12345678' }
  });
  assert.equal(rejectHugeScore.statusCode, 400);

  const acceptCardSubmit = await callApi('POST', {
    body: { action: 'submit', game: 'cards', name: freshValidNick, score: 670, uniqueCards: 2, shinyCount: 2, combos: 2, emoji: '⚡', playerId: 'p_123456', playerSecret: 's_12345678' }
  });
  assert.equal(acceptCardSubmit.statusCode, 200);
  assert.equal(acceptCardSubmit.body.ok, true);
  assert.equal(acceptCardSubmit.body.game, 'cards');

  console.log(`✅ Alle 3×3-Tisch-, Drag/Swap-, 14-Kombo-, 300-Karten- (${totalSentences} einzigartige Sätze!), 9-Kapitel-, Highscore- & API-Tests bestanden!`);
  console.log('🎬 Kreatur-Bewegungen:', motionCounts);
}

runAsyncHighscoreAndApiTests().catch(err => {
  console.error(err);
  process.exit(1);
});
