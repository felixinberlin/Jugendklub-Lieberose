/**
 * ⚙️ config.js – Live-Vibecoding-Zentrale für den Kartensammler (300 Karten + Geheim-Kombos)
 *
 * Alle Werte sind auf einen Blick veränderbar:
 * - Startgeld & Gratis-Schutz (damit niemand pleite steckenbleibt)
 * - 4 Booster-Pack-Stufen (inkl. Gold-Box & God-Box)
 * - 5 Seltenheiten (wie in The Fightzone) + 4 Glitzer-Varianten
 * - 300 Grund-Karten aus KARTEN_KATALOG (cards-data.js)
 * - 12 geheime Positions-Kombos (6 auf dem Tisch, 6 im Buch-Runenkreis)
 */

const KARTEN_CONFIG = {
  version: '0.2-300cards',
  storageKey: 'lieberose_kartensammler_v1',

  features: {
    passiveIncomeEnabled: true,
    shopSellEnabled: true,
    marketEnabled: true,
    powerUpsEnabled: true
  },

  startCoins: 550,
  startJewels: 20,
  starterFreePacks: ['starter', 'rare'],
  rescueMinCoins: 100,
  jewelExchange: { jewels: 10, coins: 400 },

  showcaseSlots: 3,
  bookRuneSlots: 4,
  piggyBaseCap: 400,
  maxOfflineIncomeSeconds: 180,

  rarities: {
    rare:   { id: 'rare',   label: 'Selten',   color: '#60a5fa', baseValue: 8,   incomePerSec: 0.3 },
    epic:   { id: 'epic',   label: 'Episch',   color: '#c084fc', baseValue: 20,  incomePerSec: 0.8 },
    mythic: { id: 'mythic', label: 'Mythisch', color: '#ff606a', baseValue: 50,  incomePerSec: 1.8 },
    secret: { id: 'secret', label: 'Secret',   color: '#e2e8f0', baseValue: 120, incomePerSec: 3.5 },
    divine: { id: 'divine', label: 'Divine',   color: '#ffe365', baseValue: 280, incomePerSec: 7.0 }
  },

  finishes: {
    normal: { id: 'normal', label: 'Standard',         icon: '🃏', valueMult: 1.0, incomeMult: 1.0 },
    holo:   { id: 'holo',   label: 'Regenbogen-Holo',  icon: '🌈', valueMult: 1.6, incomeMult: 1.5 },
    gold:   { id: 'gold',   label: 'Goldrand',         icon: '✨', valueMult: 2.2, incomeMult: 2.0 },
    shadow: { id: 'shadow', label: 'Schatten-Glitzer', icon: '🔮', valueMult: 3.0, incomeMult: 2.8 }
  },

  elements: {
    natur:  { id: 'natur',  label: 'Natur',  icon: '🌿', color: '#22c55e' },
    feuer:  { id: 'feuer',  label: 'Feuer',  icon: '🔥', color: '#ef4444' },
    sturm:  { id: 'sturm',  label: 'Sturm',  icon: '⚡', color: '#eab308' },
    zeit:   { id: 'zeit',   label: 'Zeit',   icon: '⏳', color: '#38bdf8' },
    kosmos: { id: 'kosmos', label: 'Kosmos', icon: '🌌', color: '#a855f7' },
    gold:   { id: 'gold',   label: 'Gold',   icon: '🪙', color: '#f59e0b' }
  },

  worlds: [
    { id: 'Fightzone',       label: '🥊 Fightzone',     desc: 'Helden, Waffen & Arenen aus Lieberose (#001–#030)' },
    { id: 'Pflanzen-Welt',   label: '🌿 Pflanzen-Welt', desc: 'Fleischfresser, Donner-Ranken & Urwälder (#031–#085)' },
    { id: 'Teleport & Zeit', label: '🌀 Teleport & Zeit', desc: 'Portale, Sanduhren & Galaxien (#086–#140)' },
    { id: 'Drachen-Reich',   label: '🐉 Drachen-Reich', desc: 'Wyvern, Hydras & Feuer-Legenden (#141–#195)' },
    { id: 'Mythologie',      label: '⚡ Mythologie',    desc: 'Götter, Monster & alte Sagen (#196–#250)' },
    { id: 'Schatzkammer',    label: '👑 Schatzkammer',  desc: 'Tränke, Runen, Mimiks & Gold-Relikte (#251–#300)' }
  ],

  packs: [
    {
      id: 'starter',
      name: 'Starter-Pack',
      icon: '📦',
      theme: 'normal',
      price: 100,
      currency: 'coins',
      cardsPerPack: 5,
      luckLabel: '1× Glück',
      desc: 'Günstiger Einstieg aus allen 300 Karten.',
      rarityWeights: { rare: 74, epic: 20, mythic: 5, secret: 0.9, divine: 0.1 },
      finishWeights: { normal: 84, holo: 10, gold: 4.5, shadow: 1.5 },
      guaranteedMinRarity: null,
      guaranteedShiny: false
    },
    {
      id: 'rare',
      name: 'Seltenes Pack',
      icon: '💙',
      theme: 'rare',
      price: 220,
      currency: 'coins',
      cardsPerPack: 5,
      luckLabel: '1,5× Glück',
      desc: 'Mindestens 1× Episch oder besser garantiert!',
      rarityWeights: { rare: 58, epic: 30, mythic: 9.5, secret: 2.0, divine: 0.5 },
      finishWeights: { normal: 76, holo: 15, gold: 6.5, shadow: 2.5 },
      guaranteedMinRarity: 'epic',
      guaranteedShiny: false
    },
    {
      id: 'gold',
      name: 'Gold-Box',
      icon: '👑',
      theme: 'gold',
      price: 550,
      currency: 'coins',
      cardsPerPack: 6,
      luckLabel: '2,5× Glück',
      desc: '6 Karten · Mindestens 1× Mythisch+ & extra Holo-Chance!',
      rarityWeights: { rare: 35, epic: 40, mythic: 18, secret: 5.5, divine: 1.5 },
      finishWeights: { normal: 55, holo: 25, gold: 15, shadow: 5 },
      guaranteedMinRarity: 'mythic',
      guaranteedShiny: false
    },
    {
      id: 'god',
      name: 'God-Box',
      icon: '✨',
      theme: 'god',
      price: 1500,
      currency: 'coins',
      altPriceJewels: 25,
      cardsPerPack: 7,
      luckLabel: '4,5× Glück',
      desc: '7 Karten · Mindestens 1× Secret/Divine + garantierte Glitzer-Karte!',
      rarityWeights: { rare: 15, epic: 38, mythic: 30, secret: 12, divine: 5 },
      finishWeights: { normal: 35, holo: 30, gold: 23, shadow: 12 },
      guaranteedMinRarity: 'secret',
      guaranteedShiny: true
    }
  ],

  powerUps: [
    {
      id: 'clover',
      name: 'Glücks-Kleeblatt',
      icon: '🍀',
      price: 180,
      maxCharges: 5,
      type: 'consumable',
      desc: 'Verdoppelt beim nächsten Pack die Chance auf Secret, Divine & Glitzer!'
    },
    {
      id: 'holoPolish',
      name: 'Holo-Politur',
      icon: '🌈',
      price: 260,
      maxCharges: 5,
      type: 'consumable',
      desc: 'Macht eine Karte im nächsten Pack garantiert glitzernd (Holo/Gold/Schatten)!'
    },
    {
      id: 'magnet',
      name: 'Münz-Magnet',
      icon: '🧲',
      price: 350,
      maxLevel: 5,
      type: 'upgrade',
      bonusPerLevel: 0.25,
      desc: '+25 % mehr Coins pro Sekunde aus deiner Ehren-Vitrine (pro Stufe).'
    },
    {
      id: 'piggy',
      name: 'Gold-Sparschwein',
      icon: '🐷',
      price: 300,
      maxLevel: 5,
      type: 'upgrade',
      capBonusPerLevel: 350,
      desc: '+350 Coins mehr Platz im Sparschwein, damit nichts überläuft.'
    }
  ],

  cards: typeof KARTEN_KATALOG !== 'undefined' ? KARTEN_KATALOG : [],

  // 12 Geheime Positions-Kombos (genaue Plätze entscheiden!)
  combos: [
    // --- 6 TISCH-KOMBOS: [0: Links, 1: Mitte, 2: Rechts] ---
    {
      id: 'ur_fightzone',
      name: 'Trio der ersten Stunde',
      icon: '🥊',
      where: 'table',
      riddle: 'Tisch: Links der Schatz-Kobold, in der Mitte der Wütende Mais, rechts die Wilde Katze.',
      bonusText: '+30 % Vitrine-Tempo',
      incomeMultBonus: 0.30,
      rewardCoins: 180,
      rewardJewels: 3,
      match: (slots) => slots[0]?.def.id === 'kobold' && slots[1]?.def.id === 'mais' && slots[2]?.def.id === 'katze'
    },
    {
      id: 'sturm_duo',
      name: 'Doppel-Sturm #10 & #19',
      icon: '⚽',
      where: 'table',
      riddle: 'Tisch: Musialla #10 links, Yamal #19 rechts – dazwischen eine beliebige Sturm-Karte ⚡!',
      bonusText: '+40 % Vitrine-Tempo',
      incomeMultBonus: 0.40,
      rewardCoins: 250,
      rewardJewels: 4,
      match: (slots) => slots[0]?.def.id === 'musiala' && slots[1]?.def.element === 'sturm' && slots[2]?.def.id === 'yamal'
    },
    {
      id: 'drachen_herz',
      name: 'Feuer-Zange um den Drachen',
      icon: '🐉',
      where: 'table',
      riddle: 'Tisch: Ein Drache genau in der Mitte – links und rechts je eine Feuer-Karte 🔥!',
      bonusText: '+35 % Vitrine-Tempo',
      incomeMultBonus: 0.35,
      rewardCoins: 220,
      rewardJewels: 4,
      match: (slots) => slots[0]?.def.element === 'feuer' && slots[1]?.def.tags.includes('dragon') && slots[2]?.def.element === 'feuer'
    },
    {
      id: 'spreewald_krone',
      name: 'Spreewald-Geheimnis',
      icon: '🥒',
      where: 'table',
      riddle: 'Tisch: Eine Gurken-Karte in der Mitte – eingerahmt von zwei Pflanzen 🌿 links und rechts!',
      bonusText: '+25 % Verkaufswert auf Natur-Karten',
      naturSellBonus: 0.25,
      rewardCoins: 160,
      rewardJewels: 3,
      match: (slots) => slots[0]?.def.tags.includes('plant') && slots[1]?.def.tags.includes('gurke') && slots[2]?.def.tags.includes('plant')
    },
    {
      id: 'zeit_portal',
      name: 'Zwillings-Portal-Sprung',
      icon: '🌀',
      where: 'table',
      riddle: 'Tisch: Links und rechts je eine Portal-Karte – in der Mitte eine Zeit-Karte ⏳!',
      bonusText: '+45 % Vitrine-Tempo',
      incomeMultBonus: 0.45,
      rewardCoins: 260,
      rewardJewels: 5,
      match: (slots) => slots[0]?.def.tags.includes('portal') && slots[1]?.def.element === 'zeit' && slots[2]?.def.tags.includes('portal')
    },
    {
      id: 'olymp_thron',
      name: 'Rat der Drei Brüder',
      icon: '⚡',
      where: 'table',
      riddle: 'Tisch: Hades links, Zeus genau auf dem Thron in der Mitte, Poseidon rechts!',
      bonusText: '+80 % Vitrine-Tempo',
      incomeMultBonus: 0.80,
      rewardCoins: 600,
      rewardJewels: 12,
      match: (slots) => slots[0]?.def.id === 'hades' && slots[1]?.def.id === 'zeus' && slots[2]?.def.id === 'poseidon'
    },

    // --- 6 BUCH-RUNENKREIS-KOMBOS: [0: Nord ⬆️, 1: West ⬅️, 2: Ost ➡️, 3: Süd ⬇️] ---
    {
      id: 'weltenbaum_wurzeln',
      name: 'Krone & Wurzeln',
      icon: '🌳',
      where: 'book',
      riddle: 'Buch-Runen: Ein Baum im Norden ⬆️, Natur in West ⬅️ & Ost ➡️, ein Pilz im Süden ⬇️.',
      bonusText: '+300 Platz im Sparschwein',
      capBonus: 300,
      rewardCoins: 200,
      rewardJewels: 4,
      match: (slots) =>
        slots[0]?.def.tags.includes('tree') &&
        slots[1]?.def.element === 'natur' &&
        slots[2]?.def.element === 'natur' &&
        slots[3]?.def.tags.includes('fungi')
    },
    {
      id: 'kompass_elemente',
      name: 'Kompass der Vier Elemente',
      icon: '🧭',
      where: 'book',
      riddle: 'Buch-Runen: Sturm im Norden ⬆️, Natur im Westen ⬅️, Feuer im Osten ➡️, Gold im Süden ⬇️.',
      bonusText: '+35 % Vitrine-Tempo',
      incomeMultBonus: 0.35,
      rewardCoins: 240,
      rewardJewels: 5,
      match: (slots) =>
        slots[0]?.def.element === 'sturm' &&
        slots[1]?.def.element === 'natur' &&
        slots[2]?.def.element === 'feuer' &&
        slots[3]?.def.element === 'gold'
    },
    {
      id: 'drachen_hort',
      name: 'Wächter des Goldhorts',
      icon: '👑',
      where: 'book',
      riddle: 'Buch-Runen: Ein Drache im Norden ⬆️ bewacht drei Gold-Karten 🪙 in West, Ost und Süd.',
      bonusText: '+500 Platz im Sparschwein',
      capBonus: 500,
      rewardCoins: 300,
      rewardJewels: 6,
      match: (slots) =>
        slots[0]?.def.tags.includes('dragon') &&
        slots[1]?.def.element === 'gold' &&
        slots[2]?.def.element === 'gold' &&
        slots[3]?.def.element === 'gold'
    },
    {
      id: 'schatten_zirkel',
      name: 'Vierfacher Glitzer-Zirkel',
      icon: '🌈',
      where: 'book',
      riddle: 'Buch-Runen: Lege vier beliebige Glitzer-Karten (Holo, Goldrand oder Schatten) auf alle 4 Runenplätze!',
      bonusText: '+50 % Glitzer-Chance in neuen Packs',
      shinyLuckBonus: 0.50,
      rewardCoins: 350,
      rewardJewels: 7,
      match: (slots) => slots.every(s => s && s.inst.finish !== 'normal')
    },
    {
      id: 'mythen_waechter',
      name: 'Sagen-Kreis',
      icon: '🏛️',
      where: 'book',
      riddle: 'Buch-Runen: 4 Mythologie-Karten auf allen Plätzen – im Norden eine Mythisch+, Secret oder Divine!',
      bonusText: '+40 % Vitrine-Tempo',
      incomeMultBonus: 0.40,
      rewardCoins: 320,
      rewardJewels: 6,
      match: (slots) =>
        slots.every(s => s && s.def.world === 'Mythologie') &&
        ['mythic', 'secret', 'divine'].includes(slots[0].def.rarity)
    },
    {
      id: 'zeit_uhrwerk',
      name: 'Uhrwerk der Dimensionen',
      icon: '⏳',
      where: 'book',
      riddle: 'Buch-Runen: Kosmos 🌌 in Nord & Süd – Zeit ⏳ in West & Ost!',
      bonusText: '+400 Sparschwein & +25 % Tempo',
      capBonus: 400,
      incomeMultBonus: 0.25,
      rewardCoins: 280,
      rewardJewels: 5,
      match: (slots) =>
        slots[0]?.def.element === 'kosmos' &&
        slots[1]?.def.element === 'zeit' &&
        slots[2]?.def.element === 'zeit' &&
        slots[3]?.def.element === 'kosmos'
    }
  ],

  npcNames: [
    '🤖 Bot FeuerDrache 🔥',
    '🤖 Bot GlitzerKatze 🐱',
    '🤖 Bot GoldKobold 🪙',
    '🤖 Bot TurboGurke 🥒',
    '🤖 Bot ChronoFuchs ⏳',
    '🤖 Bot SternenMaus 🐭',
    '🤖 Bot LavaGoblin 👺',
    '🤖 Bot BonsaiKönig 🌳'
  ]
};
