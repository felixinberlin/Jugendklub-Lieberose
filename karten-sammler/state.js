/**
 * 🧠 state.js – Reine Spiellogik, Boostersystem, Hefter, geheime Kombos, Marktplatz & Speicher
 *
 * Wichtige Prinzipien:
 * - Booster-Lebenszyklus: stored -> in_hand -> revealing -> completed
 *   Karten werden beim Öffnen EINMAL erzeugt und gespeichert (Neuladen verliert nichts).
 * - CardDefinition (KARTEN_CONFIG.cards) getrennt von CardInstance (im Inventar).
 * - 12 geheime Positions-Kombos auf dem Tisch (3 Plätze) und im Buch-Runenkreis (4 Plätze).
 * - Karten im Hefter, in der Tisch-Vitrine oder im Buch-Runenkreis sind vor Massenverkauf geschützt!
 */

const KartenEngine = (() => {
  const RARITY_ORDER = ['rare', 'epic', 'mythic', 'secret', 'divine'];

  let _defMapCache = null;
  function cardDefMap() {
    if (_defMapCache && Object.keys(_defMapCache).length === KARTEN_CONFIG.cards.length) return _defMapCache;
    const map = Object.create(null);
    for (const c of KARTEN_CONFIG.cards) map[c.id] = c;
    _defMapCache = map;
    return map;
  }

  function packDefMap() {
    const map = Object.create(null);
    for (const p of KARTEN_CONFIG.packs) map[p.id] = p;
    return map;
  }

  function powerUpDefMap() {
    const map = Object.create(null);
    for (const u of KARTEN_CONFIG.powerUps) map[u.id] = u;
    return map;
  }

  function weightedPick(weightObj, rng = Math.random) {
    const entries = Object.entries(weightObj).filter(([, w]) => w > 0);
    const total = entries.reduce((sum, [, w]) => sum + w, 0);
    if (!entries.length || total <= 0) return null;
    let roll = Math.max(0, Math.min(1 - Number.EPSILON, rng())) * total;
    for (const [key, w] of entries) {
      roll -= w;
      if (roll < 0) return key;
    }
    return entries[entries.length - 1][0];
  }

  function makeUid(prefix, state) {
    state.nextUid = (state.nextUid || 1) + 1;
    return `${prefix}_${state.nextUid}_${Math.floor(Math.random() * 9000 + 1000)}`;
  }

  function rarityRank(r) {
    return RARITY_ORDER.indexOf(r);
  }

  function slotEntries(state, uidArray) {
    const defs = cardDefMap();
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));
    return uidArray.map(uid => {
      if (!uid) return null;
      const inst = byUid.get(uid);
      if (!inst || !defs[inst.defId]) return null;
      return { inst, def: defs[inst.defId] };
    });
  }

  function evaluateCombos(state, awardDiscovery = false) {
    const tableSlots = slotEntries(state, state.showcase || [null, null, null]);
    const bookSlots = slotEntries(state, state.bookRuneSlots || [null, null, null, null]);
    const activeCombos = [];
    const newlyDiscovered = [];
    if (!Array.isArray(state.discoveredCombos)) state.discoveredCombos = [];

    let totalIncomeMultiplier = 1;
    let extraPiggyCap = 0;
    let extraShinyLuck = 0;
    let naturSellMult = 1;

    for (const combo of KARTEN_CONFIG.combos) {
      const targetSlots = combo.where === 'table' ? tableSlots : bookSlots;
      let matched = false;
      try {
        matched = Boolean(combo.match(targetSlots));
      } catch (e) {
        matched = false;
      }
      if (matched) {
        activeCombos.push(combo);
        if (combo.incomeMultBonus) totalIncomeMultiplier += combo.incomeMultBonus;
        if (combo.capBonus) extraPiggyCap += combo.capBonus;
        if (combo.shinyLuckBonus) extraShinyLuck += combo.shinyLuckBonus;
        if (combo.naturSellBonus) naturSellMult += combo.naturSellBonus;

        if (awardDiscovery && !state.discoveredCombos.includes(combo.id)) {
          state.discoveredCombos.push(combo.id);
          state.coins += combo.rewardCoins || 0;
          state.jewels += combo.rewardJewels || 0;
          newlyDiscovered.push(combo);
        }
      }
    }

    return {
      activeCombos,
      newlyDiscovered,
      totalIncomeMultiplier: Number(totalIncomeMultiplier.toFixed(2)),
      extraPiggyCap,
      extraShinyLuck,
      naturSellMult
    };
  }

  function cardSellValue(instance, state = null) {
    const def = cardDefMap()[instance.defId];
    if (!def) return 0;
    const r = KARTEN_CONFIG.rarities[def.rarity];
    const f = KARTEN_CONFIG.finishes[instance.finish] || KARTEN_CONFIG.finishes.normal;
    let mult = f.valueMult;
    if (state && def.element === 'natur') {
      const info = evaluateCombos(state, false);
      mult *= info.naturSellMult;
    }
    return Math.max(1, Math.round(r.baseValue * mult));
  }

  function cardIncomePerSec(instance) {
    const def = cardDefMap()[instance.defId];
    if (!def) return 0;
    const r = KARTEN_CONFIG.rarities[def.rarity];
    const f = KARTEN_CONFIG.finishes[instance.finish] || KARTEN_CONFIG.finishes.normal;
    return Number((r.incomePerSec * f.incomeMult).toFixed(2));
  }

  function packBestRarity(pack) {
    if (!pack || !Array.isArray(pack.cards) || !pack.cards.length) return 'rare';
    const defs = cardDefMap();
    let best = 'rare';
    for (const c of pack.cards) {
      const r = defs[c.defId]?.rarity || 'rare';
      if (rarityRank(r) > rarityRank(best)) best = r;
    }
    return best;
  }

  function rollPackCards(packDef, state, rng = Math.random) {
    const useClover = (state.powerUps.clover || 0) > 0;
    const useHolo = (state.powerUps.holoPolish || 0) > 0;
    if (useClover) state.powerUps.clover--;
    if (useHolo) state.powerUps.holoPolish--;

    const comboInfo = state.inventory ? evaluateCombos(state, false) : { extraShinyLuck: 0 };

    const rWeights = { ...packDef.rarityWeights };
    if (useClover) {
      rWeights.secret = (rWeights.secret || 0) * 2.2;
      rWeights.divine = (rWeights.divine || 0) * 2.5;
      rWeights.mythic = (rWeights.mythic || 0) * 1.4;
    }

    const fWeights = { ...packDef.finishWeights };
    const shinyBoost = (useClover ? 1.8 : 1) * (1 + (comboInfo.extraShinyLuck || 0));
    if (shinyBoost > 1) {
      fWeights.holo = (fWeights.holo || 0) * shinyBoost;
      fWeights.gold = (fWeights.gold || 0) * shinyBoost;
      fWeights.shadow = (fWeights.shadow || 0) * shinyBoost;
    }

    const cardsByRarity = Object.create(null);
    for (const r of RARITY_ORDER) {
      cardsByRarity[r] = KARTEN_CONFIG.cards.filter(c => c.rarity === r);
    }

    const pulled = [];
    for (let i = 0; i < packDef.cardsPerPack; i++) {
      let rarity = weightedPick(rWeights, rng);
      if (i === packDef.cardsPerPack - 1 && packDef.guaranteedMinRarity) {
        if (rarityRank(rarity) < rarityRank(packDef.guaranteedMinRarity)) {
          const eligible = {};
          for (const r of RARITY_ORDER) {
            if (rarityRank(r) >= rarityRank(packDef.guaranteedMinRarity)) {
              eligible[r] = rWeights[r] || 1;
            }
          }
          rarity = weightedPick(eligible, rng);
        }
      }
      const pool = cardsByRarity[rarity] && cardsByRarity[rarity].length ? cardsByRarity[rarity] : KARTEN_CONFIG.cards;
      const chosenDef = pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))];

      let finish = weightedPick(fWeights, rng);
      const forceShinySlot = i === packDef.cardsPerPack - 1 && (packDef.guaranteedShiny || useHolo);
      if (forceShinySlot && finish === 'normal') {
        finish = weightedPick({ holo: fWeights.holo || 1, gold: fWeights.gold || 1, shadow: fWeights.shadow || 1 }, rng);
      }

      pulled.push({
        uid: makeUid('card', state),
        defId: chosenDef.id,
        finish,
        fromPack: packDef.id,
        obtainedAt: Date.now()
      });
    }

    // Seltene Karten zum Schluss aufdecken für mehr Spannung!
    pulled.sort((a, b) => {
      const defs = cardDefMap();
      const diff = rarityRank(defs[a.defId].rarity) - rarityRank(defs[b.defId].rarity);
      if (diff !== 0) return diff;
      const fOrder = ['normal', 'holo', 'gold', 'shadow'];
      return fOrder.indexOf(a.finish) - fOrder.indexOf(b.finish);
    });

    return { cards: pulled, usedClover: useClover, usedHolo: useHolo };
  }

  function generateMarketOffers(state, rng = Math.random) {
    const offers = [];
    const names = [...KARTEN_CONFIG.npcNames].sort(() => rng() - 0.5);
    const elements = Object.keys(KARTEN_CONFIG.elements);
    const defs = KARTEN_CONFIG.cards;

    const el1 = elements[Math.floor(rng() * elements.length)];
    offers.push({
      id: makeUid('mkt', state),
      kind: 'buy_element',
      npcName: names[0],
      element: el1,
      multiplier: 1.6,
      title: `Sucht ${KARTEN_CONFIG.elements[el1].icon} ${KARTEN_CONFIG.elements[el1].label}-Karten`,
      desc: 'Zahlt +60 % mehr als der normale Laden!'
    });

    const wantedPool = defs.filter(d => d.rarity === 'rare' || d.rarity === 'epic');
    const wantedDef = wantedPool[Math.floor(rng() * wantedPool.length)] || defs[0];
    offers.push({
      id: makeUid('mkt', state),
      kind: 'buy_specific',
      npcName: names[1],
      defId: wantedDef.id,
      multiplier: 1.85,
      bonusJewels: wantedDef.rarity === 'rare' ? 1 : 3,
      title: `Kauft ${wantedDef.emoji} ${wantedDef.name}`,
      desc: `Zahlt +85 % Coins + ${wantedDef.rarity === 'rare' ? 1 : 3} 💎 extra!`
    });

    const epicPool = defs.filter(d => d.rarity === 'epic');
    const rewardEpic = epicPool[Math.floor(rng() * epicPool.length)] || defs[0];
    offers.push({
      id: makeUid('mkt', state),
      kind: 'trade_2rare_for_epic',
      npcName: names[2],
      rewardDefId: rewardEpic.id,
      title: `Tauscht 2× Selten → ${rewardEpic.emoji} ${rewardEpic.name}`,
      desc: 'Gib 2 freie Seltene Karten (nicht im Hefter/Tisch/Runen!) ab und bekomme eine Epische Karte.'
    });

    offers.push({
      id: makeUid('mkt', state),
      kind: 'buy_shiny',
      npcName: names[3],
      multiplier: 1.7,
      title: 'Kauft Glitzer-Varianten (Holo/Gold/Schatten)',
      desc: 'Zahlt +70 % auf jede glitzernde Karte!'
    });

    return offers;
  }

  function createInitialState() {
    const state = {
      schemaVersion: 2,
      nextUid: 1,
      coins: KARTEN_CONFIG.startCoins,
      jewels: KARTEN_CONFIG.startJewels,
      piggyBank: 0,
      lastIncomeAt: Date.now(),
      lastFreeRescueAt: 0,
      deskPacks: [],
      inventory: [],
      binder: {},
      showcase: [null, null, null],
      bookRuneSlots: [null, null, null, null],
      discoveredCombos: [],
      powerUps: {
        clover: 0,
        holoPolish: 0,
        magnet: 0,
        piggy: 0
      },
      marketOffers: [],
      stats: {
        packsOpened: 0,
        totalSoldCoins: 0,
        totalPassiveCoins: 0,
        tradesDone: 0
      }
    };
    for (const packId of KARTEN_CONFIG.starterFreePacks) {
      state.deskPacks.push({
        uid: makeUid('pack', state),
        packId,
        status: 'stored',
        revealIndex: 0,
        cards: null,
        boostInfo: null,
        boughtAt: Date.now()
      });
    }
    state.marketOffers = generateMarketOffers(state);
    return state;
  }

  function sanitizeFixedSlots(rawArr, size, validUids) {
    const out = new Array(size).fill(null);
    if (!Array.isArray(rawArr)) return out;
    const seen = new Set();
    for (let i = 0; i < size && i < rawArr.length; i++) {
      const uid = rawArr[i];
      if (typeof uid === 'string' && validUids.has(uid) && !seen.has(uid)) {
        out[i] = uid;
        seen.add(uid);
      }
    }
    return out;
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== 'object' || (raw.schemaVersion !== 1 && raw.schemaVersion !== 2)) {
      return createInitialState();
    }
    const base = createInitialState();
    base.deskPacks = [];
    base.nextUid = Number.isSafeInteger(raw.nextUid) && raw.nextUid > 0 ? raw.nextUid : 100;
    base.coins = Number.isSafeInteger(raw.coins) && raw.coins >= 0 ? raw.coins : KARTEN_CONFIG.startCoins;
    base.jewels = Number.isSafeInteger(raw.jewels) && raw.jewels >= 0 ? raw.jewels : KARTEN_CONFIG.startJewels;
    base.piggyBank = typeof raw.piggyBank === 'number' && raw.piggyBank >= 0 ? raw.piggyBank : 0;
    base.lastIncomeAt = Number.isSafeInteger(raw.lastIncomeAt) ? raw.lastIncomeAt : Date.now();
    base.lastFreeRescueAt = Number.isSafeInteger(raw.lastFreeRescueAt) ? raw.lastFreeRescueAt : 0;

    const defs = cardDefMap();
    const packs = packDefMap();

    base.inventory = Array.isArray(raw.inventory)
      ? raw.inventory.filter(c => c && typeof c.uid === 'string' && defs[c.defId] && KARTEN_CONFIG.finishes[c.finish])
      : [];

    const validUids = new Set(base.inventory.map(c => c.uid));

    base.binder = {};
    if (raw.binder && typeof raw.binder === 'object') {
      for (const [defId, uid] of Object.entries(raw.binder)) {
        if (defs[defId] && validUids.has(uid)) base.binder[defId] = uid;
      }
    }

    base.showcase = sanitizeFixedSlots(raw.showcase, KARTEN_CONFIG.showcaseSlots, validUids);
    base.bookRuneSlots = sanitizeFixedSlots(raw.bookRuneSlots, KARTEN_CONFIG.bookRuneSlots, validUids);

    const validComboIds = new Set(KARTEN_CONFIG.combos.map(c => c.id));
    base.discoveredCombos = Array.isArray(raw.discoveredCombos)
      ? [...new Set(raw.discoveredCombos.filter(id => validComboIds.has(id)))]
      : [];

    base.deskPacks = Array.isArray(raw.deskPacks)
      ? raw.deskPacks.filter(p => p && typeof p.uid === 'string' && packs[p.packId] && ['stored', 'in_hand', 'revealing'].includes(p.status))
      : [];

    if (raw.powerUps && typeof raw.powerUps === 'object') {
      for (const k of ['clover', 'holoPolish', 'magnet', 'piggy']) {
        const val = raw.powerUps[k];
        base.powerUps[k] = Number.isSafeInteger(val) && val >= 0 ? val : 0;
      }
    }

    if (Array.isArray(raw.marketOffers) && raw.marketOffers.length) {
      base.marketOffers = raw.marketOffers;
    }

    if (raw.stats && typeof raw.stats === 'object') {
      for (const k of ['packsOpened', 'totalSoldCoins', 'totalPassiveCoins', 'tradesDone']) {
        base.stats[k] = Number.isSafeInteger(raw.stats[k]) && raw.stats[k] >= 0 ? raw.stats[k] : 0;
      }
    }

    return base;
  }

  function loadState(storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store) return createInitialState();
    try {
      const raw = JSON.parse(store.getItem(KARTEN_CONFIG.storageKey) || 'null');
      return sanitizeState(raw);
    } catch (e) {
      return createInitialState();
    }
  }

  function saveState(state, storage) {
    const store = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    if (!store) return false;
    try {
      store.setItem(KARTEN_CONFIG.storageKey, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  function piggyCap(state) {
    const comboInfo = evaluateCombos(state, false);
    return KARTEN_CONFIG.piggyBaseCap + (state.powerUps.piggy || 0) * 350 + comboInfo.extraPiggyCap;
  }

  function showcaseRatePerSec(state) {
    if (!KARTEN_CONFIG.features.passiveIncomeEnabled) return 0;
    const byUid = new Map(state.inventory.map(c => [c.uid, c]));
    let total = 0;
    for (const uid of state.showcase) {
      if (!uid) continue;
      const card = byUid.get(uid);
      if (card) total += cardIncomePerSec(card);
    }
    const magnetMult = 1 + (state.powerUps.magnet || 0) * 0.25;
    const comboInfo = evaluateCombos(state, false);
    return Number((total * magnetMult * comboInfo.totalIncomeMultiplier).toFixed(2));
  }

  function tickPassiveIncome(state, now = Date.now()) {
    const rate = showcaseRatePerSec(state);
    if (!rate || !state.lastIncomeAt) {
      state.lastIncomeAt = now;
      return 0;
    }
    const elapsedSec = Math.min(
      KARTEN_CONFIG.maxOfflineIncomeSeconds,
      Math.max(0, (now - state.lastIncomeAt) / 1000)
    );
    state.lastIncomeAt = now;
    if (elapsedSec <= 0) return 0;
    const cap = piggyCap(state);
    const prev = state.piggyBank;
    state.piggyBank = Math.min(cap, prev + elapsedSec * rate);
    return state.piggyBank - prev;
  }

  function collectPiggyBank(state) {
    const whole = Math.floor(state.piggyBank);
    if (whole <= 0) return { ok: false, gained: 0, msg: 'Das Sparschwein sammelt noch Münzen!' };
    state.piggyBank -= whole;
    state.coins += whole;
    state.stats.totalPassiveCoins += whole;
    return { ok: true, gained: whole, msg: `+${whole} 🪙 aus dem Sparschwein eingesammelt!` };
  }

  function buyPack(state, packId, currencyMode = 'coins') {
    const packDef = packDefMap()[packId];
    if (!packDef) return { ok: false, msg: 'Unbekanntes Pack.' };
    if (state.deskPacks.length >= 12) {
      return { ok: false, msg: 'Auf deinem Tisch liegen schon 12 Packs! Öffne erst ein paar.' };
    }

    if (currencyMode === 'jewels' && packDef.altPriceJewels) {
      if (state.jewels < packDef.altPriceJewels) {
        return { ok: false, msg: `Dir fehlen Juwelen (${packDef.altPriceJewels} 💎 nötig).` };
      }
      state.jewels -= packDef.altPriceJewels;
    } else {
      if (state.coins < packDef.price) {
        return { ok: false, msg: `Nicht genug Coins (${packDef.price} 🪙 nötig).` };
      }
      state.coins -= packDef.price;
    }

    const packInstance = {
      uid: makeUid('pack', state),
      packId: packDef.id,
      status: 'stored',
      revealIndex: 0,
      cards: null,
      boostInfo: null,
      boughtAt: Date.now()
    };
    state.deskPacks.push(packInstance);
    return { ok: true, pack: packInstance, msg: `${packDef.icon} ${packDef.name} liegt jetzt auf deinem Tisch!` };
  }

  function canClaimRescuePack(state) {
    return state.coins < KARTEN_CONFIG.rescueMinCoins && state.deskPacks.length === 0;
  }

  function claimRescuePack(state) {
    if (!canClaimRescuePack(state)) {
      return { ok: false, msg: 'Du hast noch Coins oder Packs auf dem Tisch!' };
    }
    const packInstance = {
      uid: makeUid('pack', state),
      packId: 'starter',
      status: 'stored',
      revealIndex: 0,
      cards: null,
      boostInfo: null,
      boughtAt: Date.now()
    };
    state.deskPacks.push(packInstance);
    state.lastFreeRescueAt = Date.now();
    return { ok: true, pack: packInstance, msg: '🎁 Gratis-Trost-Pack liegt auf deinem Tisch! Viel Glück!' };
  }

  function activePack(state) {
    return state.deskPacks.find(p => p.status === 'in_hand' || p.status === 'revealing') || null;
  }

  function pickUpPack(state, packUid) {
    const busy = activePack(state);
    if (busy && busy.uid !== packUid) {
      return { ok: false, msg: 'Öffne erst das Pack in deiner Hand zu Ende!' };
    }
    const target = state.deskPacks.find(p => p.uid === packUid);
    if (!target) return { ok: false, msg: 'Dieses Pack liegt nicht mehr auf dem Tisch.' };
    if (target.status === 'stored') target.status = 'in_hand';
    return { ok: true, pack: target };
  }

  function putBackPack(state, packUid) {
    const target = state.deskPacks.find(p => p.uid === packUid);
    if (!target || target.status !== 'in_hand') return { ok: false };
    target.status = 'stored';
    return { ok: true };
  }

  function openPackInHand(state, packUid, rng = Math.random) {
    const target = state.deskPacks.find(p => p.uid === packUid);
    if (!target) return { ok: false, msg: 'Pack nicht gefunden.' };
    if (target.status === 'revealing') return { ok: true, pack: target };
    const packDef = packDefMap()[target.packId];
    if (!target.cards) {
      const rolled = rollPackCards(packDef, state, rng);
      target.cards = rolled.cards;
      target.boostInfo = { usedClover: rolled.usedClover, usedHolo: rolled.usedHolo };
    }
    target.status = 'revealing';
    target.revealIndex = 0;
    return { ok: true, pack: target };
  }

  function revealNextCard(state, packUid) {
    const target = state.deskPacks.find(p => p.uid === packUid);
    if (!target || target.status !== 'revealing' || !Array.isArray(target.cards)) {
      return { ok: false, msg: 'Kein offenes Pack gefunden.' };
    }
    if (target.revealIndex >= target.cards.length) {
      return { ok: false, done: true, pack: target };
    }
    const card = target.cards[target.revealIndex];
    const alreadyHadDef = state.inventory.some(c => c.defId === card.defId);
    state.inventory.push(card);
    if (!state.binder[card.defId]) {
      state.binder[card.defId] = card.uid;
    }
    target.revealIndex++;
    const done = target.revealIndex >= target.cards.length;
    const def = cardDefMap()[card.defId];
    return {
      ok: true,
      card,
      isNewDef: !alreadyHadDef,
      wasHidden: Boolean(!alreadyHadDef && def && def.hidden),
      index: target.revealIndex,
      total: target.cards.length,
      done,
      pack: target
    };
  }

  function revealAllRemainingCards(state, packUid) {
    const revealed = [];
    let res = revealNextCard(state, packUid);
    while (res.ok) {
      revealed.push(res);
      res = revealNextCard(state, packUid);
    }
    return { ok: revealed.length > 0, revealed };
  }

  function finishPack(state, packUid) {
    const idx = state.deskPacks.findIndex(p => p.uid === packUid);
    if (idx === -1) return { ok: false };
    const pack = state.deskPacks[idx];
    if (pack.status !== 'revealing' || !pack.cards || pack.revealIndex < pack.cards.length) {
      return { ok: false, msg: 'Zieh erst alle Karten aus dem Pack!' };
    }
    state.deskPacks.splice(idx, 1);
    state.stats.packsOpened++;
    return { ok: true };
  }

  function isProtectedCard(state, cardUid) {
    if ((state.showcase || []).includes(cardUid)) return true;
    if ((state.bookRuneSlots || []).includes(cardUid)) return true;
    return Object.values(state.binder).includes(cardUid);
  }

  function toggleBinderCard(state, cardUid) {
    const card = state.inventory.find(c => c.uid === cardUid);
    if (!card) return { ok: false, msg: 'Karte nicht gefunden.' };
    if (state.binder[card.defId] === cardUid) {
      delete state.binder[card.defId];
      return { ok: true, inBinder: false, msg: 'Aus dem Hefter genommen (liegt im Inventar).' };
    }
    state.binder[card.defId] = cardUid;
    return { ok: true, inBinder: true, msg: 'In deinen Hefter einsortiert!' };
  }

  function placeInSlotArray(state, arrKey, slotCount, slotIndex, cardUid) {
    if (slotIndex < 0 || slotIndex >= slotCount) return { ok: false, msg: 'Ungültiger Platz.' };
    const card = state.inventory.find(c => c.uid === cardUid);
    if (!card) return { ok: false, msg: 'Karte nicht gefunden.' };
    const arr = state[arrKey];
    const existingIdx = arr.indexOf(cardUid);
    if (existingIdx !== -1 && existingIdx !== slotIndex) {
      arr[existingIdx] = null;
    }
    arr[slotIndex] = cardUid;
    const comboResult = evaluateCombos(state, true);
    return { ok: true, comboResult };
  }

  function placeInShowcaseSlot(state, slotIndex, cardUid) {
    const res = placeInSlotArray(state, 'showcase', KARTEN_CONFIG.showcaseSlots, slotIndex, cardUid);
    if (!res.ok) return res;
    const label = ['Links', 'Mitte', 'Rechts'][slotIndex];
    const discovered = res.comboResult.newlyDiscovered;
    const msg = discovered.length
      ? `🎉 GEHEIM-KOMBO ENTDECKT: ${discovered[0].icon} ${discovered[0].name} (+${discovered[0].rewardCoins} 🪙, +${discovered[0].rewardJewels} 💎)!`
      : `Karte auf Tisch-Platz ${slotIndex + 1} (${label}) gelegt!`;
    return { ok: true, msg, comboResult: res.comboResult };
  }

  function clearShowcaseSlot(state, slotIndex) {
    if (slotIndex < 0 || slotIndex >= KARTEN_CONFIG.showcaseSlots) return { ok: false };
    state.showcase[slotIndex] = null;
    return { ok: true, msg: 'Tisch-Platz geleert.' };
  }

  function placeInBookRuneSlot(state, slotIndex, cardUid) {
    const res = placeInSlotArray(state, 'bookRuneSlots', KARTEN_CONFIG.bookRuneSlots, slotIndex, cardUid);
    if (!res.ok) return res;
    const label = ['Nord ⬆️', 'West ⬅️', 'Ost ➡️', 'Süd ⬇️'][slotIndex];
    const discovered = res.comboResult.newlyDiscovered;
    const msg = discovered.length
      ? `🎉 RUNEN-KOMBO ENTDECKT: ${discovered[0].icon} ${discovered[0].name} (+${discovered[0].rewardCoins} 🪙, +${discovered[0].rewardJewels} 💎)!`
      : `Karte in Buch-Runenplatz ${label} gesteckt!`;
    return { ok: true, msg, comboResult: res.comboResult };
  }

  function clearBookRuneSlot(state, slotIndex) {
    if (slotIndex < 0 || slotIndex >= KARTEN_CONFIG.bookRuneSlots) return { ok: false };
    state.bookRuneSlots[slotIndex] = null;
    return { ok: true, msg: 'Buch-Runenplatz geleert.' };
  }

  function toggleShowcaseCard(state, cardUid) {
    const idx = state.showcase.indexOf(cardUid);
    if (idx !== -1) return clearShowcaseSlot(state, idx);
    const freeIdx = state.showcase.findIndex(u => !u);
    if (freeIdx === -1) {
      return { ok: false, msg: `Alle ${KARTEN_CONFIG.showcaseSlots} Tisch-Plätze sind voll! Wähle Platz 1, 2 oder 3.` };
    }
    return placeInShowcaseSlot(state, freeIdx, cardUid);
  }

  function removeCardFromAllSlots(state, cardUid) {
    const idx = state.inventory.findIndex(c => c.uid === cardUid);
    if (idx === -1) return null;
    const [removed] = state.inventory.splice(idx, 1);
    if (state.binder[removed.defId] === cardUid) {
      delete state.binder[removed.defId];
    }
    const sIdx = state.showcase.indexOf(cardUid);
    if (sIdx !== -1) state.showcase[sIdx] = null;
    const bIdx = state.bookRuneSlots.indexOf(cardUid);
    if (bIdx !== -1) state.bookRuneSlots[bIdx] = null;
    return removed;
  }

  function sellCardShop(state, cardUid, force = false) {
    const card = state.inventory.find(c => c.uid === cardUid);
    if (!card) return { ok: false, msg: 'Karte nicht im Inventar.' };
    if (!force && isProtectedCard(state, cardUid)) {
      return { ok: false, needsConfirm: true, msg: 'Diese Karte steckt in deinem Hefter, auf dem Tisch oder im Runenkreis!' };
    }
    const price = cardSellValue(card, state);
    removeCardFromAllSlots(state, cardUid);
    state.coins += price;
    state.stats.totalSoldCoins += price;
    return { ok: true, gained: price, msg: `Im Laden für ${price} 🪙 verkauft!` };
  }

  function getSellableDuplicates(state) {
    return state.inventory.filter(c => !isProtectedCard(state, c.uid));
  }

  function sellAllDuplicates(state) {
    const free = getSellableDuplicates(state);
    if (!free.length) {
      return { ok: false, count: 0, gained: 0, msg: 'Keine freien Doppelten zum Verkaufen (Hefter, Tisch & Runen sind geschützt)!' };
    }
    let gained = 0;
    for (const c of free) {
      gained += cardSellValue(c, state);
      removeCardFromAllSlots(state, c.uid);
    }
    state.coins += gained;
    state.stats.totalSoldCoins += gained;
    return { ok: true, count: free.length, gained, msg: `${free.length} freie Karten für ${gained} 🪙 verkauft!` };
  }

  function matchingCardsForOffer(state, offer) {
    const defs = cardDefMap();
    const free = getSellableDuplicates(state);
    if (offer.kind === 'buy_element') {
      return free.filter(c => defs[c.defId].element === offer.element);
    }
    if (offer.kind === 'buy_specific') {
      return free.filter(c => c.defId === offer.defId);
    }
    if (offer.kind === 'buy_shiny') {
      return free.filter(c => c.finish !== 'normal');
    }
    if (offer.kind === 'trade_2rare_for_epic') {
      return free.filter(c => defs[c.defId].rarity === 'rare');
    }
    return [];
  }

  function fulfillMarketOffer(state, offerId, cardUid = null, rng = Math.random) {
    const idx = state.marketOffers.findIndex(o => o.id === offerId);
    if (idx === -1) return { ok: false, msg: 'Dieses Angebot ist abgelaufen.' };
    const offer = state.marketOffers[idx];
    const candidates = matchingCardsForOffer(state, offer);

    if (offer.kind === 'trade_2rare_for_epic') {
      if (candidates.length < 2) {
        return { ok: false, msg: 'Du brauchst 2 freie Seltene Karten (außerhalb von Hefter, Tisch & Runen)!' };
      }
      const chosen = candidates.slice(0, 2);
      for (const c of chosen) removeCardFromAllSlots(state, c.uid);
      const newCard = {
        uid: makeUid('card', state),
        defId: offer.rewardDefId,
        finish: rng() < 0.2 ? 'holo' : 'normal',
        fromPack: 'trade',
        obtainedAt: Date.now()
      };
      state.inventory.push(newCard);
      if (!state.binder[newCard.defId]) state.binder[newCard.defId] = newCard.uid;
      state.stats.tradesDone++;
      state.marketOffers.splice(idx, 1, ...generateMarketOffers(state, rng).slice(0, 1));
      const rewardDef = cardDefMap()[newCard.defId];
      return { ok: true, tradedCard: newCard, msg: `Getauscht! ${rewardDef.emoji} ${rewardDef.name} ist jetzt bei dir!` };
    }

    if (!candidates.length) {
      return { ok: false, msg: 'Keine passende freie Karte außerhalb von Hefter, Tisch & Runen!' };
    }
    const targetCard = cardUid ? candidates.find(c => c.uid === cardUid) : candidates[0];
    if (!targetCard) return { ok: false, msg: 'Diese Karte passt nicht zum Angebot.' };

    const coins = Math.round(cardSellValue(targetCard, state) * (offer.multiplier || 1.5));
    const jewels = offer.bonusJewels || 0;
    removeCardFromAllSlots(state, targetCard.uid);
    state.coins += coins;
    state.jewels += jewels;
    state.stats.totalSoldCoins += coins;
    state.stats.tradesDone++;
    state.marketOffers.splice(idx, 1, ...generateMarketOffers(state, rng).slice(0, 1));
    return {
      ok: true,
      gainedCoins: coins,
      gainedJewels: jewels,
      msg: `Verkauft an ${offer.npcName} für ${coins} 🪙${jewels ? ` + ${jewels} 💎` : ''}!`
    };
  }

  function refreshMarketOffers(state, rng = Math.random) {
    state.marketOffers = generateMarketOffers(state, rng);
    return { ok: true, msg: 'Neue Computer-Sammler haben den Marktplatz betreten!' };
  }

  function buyPowerUp(state, powerUpId) {
    const def = powerUpDefMap()[powerUpId];
    if (!def) return { ok: false, msg: 'Unbekanntes Power-Up.' };
    const current = state.powerUps[powerUpId] || 0;
    if (def.type === 'consumable' && current >= def.maxCharges) {
      return { ok: false, msg: `Maximal ${def.maxCharges} Ladungen gleichzeitig möglich.` };
    }
    if (def.type === 'upgrade' && current >= def.maxLevel) {
      return { ok: false, msg: 'Maximale Stufe bereits erreicht!' };
    }
    const price = def.type === 'upgrade' ? def.price * (current + 1) : def.price;
    if (state.coins < price) {
      return { ok: false, msg: `Nicht genug Coins (${price} 🪙 nötig).` };
    }
    state.coins -= price;
    state.powerUps[powerUpId] = current + 1;
    return { ok: true, msg: `${def.icon} ${def.name} aktiviert!` };
  }

  function exchangeJewelsForCoins(state) {
    const { jewels, coins } = KARTEN_CONFIG.jewelExchange;
    if (state.jewels < jewels) {
      return { ok: false, msg: `Du brauchst ${jewels} 💎 zum Tauschen.` };
    }
    state.jewels -= jewels;
    state.coins += coins;
    return { ok: true, msg: `${jewels} 💎 gegen ${coins} 🪙 getauscht!` };
  }

  return {
    RARITY_ORDER,
    cardDefMap,
    packDefMap,
    powerUpDefMap,
    cardSellValue,
    cardIncomePerSec,
    packBestRarity,
    evaluateCombos,
    createInitialState,
    sanitizeState,
    loadState,
    saveState,
    piggyCap,
    showcaseRatePerSec,
    tickPassiveIncome,
    collectPiggyBank,
    buyPack,
    canClaimRescuePack,
    claimRescuePack,
    activePack,
    pickUpPack,
    putBackPack,
    openPackInHand,
    revealNextCard,
    revealAllRemainingCards,
    finishPack,
    isProtectedCard,
    toggleBinderCard,
    placeInShowcaseSlot,
    clearShowcaseSlot,
    placeInBookRuneSlot,
    clearBookRuneSlot,
    toggleShowcaseCard,
    sellCardShop,
    getSellableDuplicates,
    sellAllDuplicates,
    matchingCardsForOffer,
    fulfillMarketOffer,
    refreshMarketOffers,
    buyPowerUp,
    exchangeJewelsForCoins,
    rollPackCards
  };
})();
