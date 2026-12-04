/**
 * ⚙️ config.js – Live-Vibecoding-Zentrale für den Kartensammler (300 Karten + 3×3 Kombo-Tisch)
 *
 * Alle Werte sind auf einen Blick veränderbar:
 * - 9 Plätze auf dem 3×3-Tisch: Plätze 1–3 (oben), 4–6 (Mitte), 7–9 (unten)
 * - 14 geheime Positions-Kombos direkt über Reihen, Spalten, Diagonalen, Kreuz & Ecken!
 */

const KARTEN_CONFIG = {
  version: '0.3-tisch3x3',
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

  showcaseSlots: 9,
  piggyBaseCap: 600,
  maxOfflineIncomeSeconds: 180,

  rarities: {
    rare:   { id: 'rare',   label: 'Selten',   color: '#60a5fa', baseValue: 8,   incomePerSec: 0.2 },
    epic:   { id: 'epic',   label: 'Episch',   color: '#c084fc', baseValue: 20,  incomePerSec: 0.5 },
    mythic: { id: 'mythic', label: 'Mythisch', color: '#ff606a', baseValue: 50,  incomePerSec: 1.1 },
    secret: { id: 'secret', label: 'Secret',   color: '#e2e8f0', baseValue: 120, incomePerSec: 2.4 },
    divine: { id: 'divine', label: 'Divine',   color: '#ffe365', baseValue: 280, incomePerSec: 5.0 }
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
    { id: 'Fightzone',       label: '🥊 Fightzone',       desc: 'Helden, Waffen & Arenen aus Lieberose (#001–#030)' },
    { id: 'Pflanzen-Welt',   label: '🌿 Pflanzen-Welt',   desc: 'Fleischfresser, Donner-Ranken & Urwälder (#031–#085)' },
    { id: 'Teleport & Zeit', label: '🌀 Teleport & Zeit', desc: 'Portale, Sanduhren & Galaxien (#086–#140)' },
    { id: 'Drachen-Reich',   label: '🐉 Drachen-Reich',   desc: 'Wyvern, Hydras & Feuer-Legenden (#141–#195)' },
    { id: 'Mythologie',      label: '⚡ Mythologie',      desc: 'Götter, Monster & alte Sagen (#196–#250)' },
    { id: 'Schatzkammer',    label: '👑 Schatzkammer',    desc: 'Tränke, Runen, Mimiks & Gold-Relikte (#251–#300)' }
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
      desc: '+25 % mehr Coins pro Sekunde aus deinem 3×3-Tisch (pro Stufe).'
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

  // 14 Geheime 3×3-Tisch-Kombos (Index 0..8 = Plätze 1..9)
  combos: [
    {
      id: 'ur_fightzone',
      name: 'Trio der ersten Stunde',
      icon: '🥊',
      patternHint: 'Reihe (1-2-3 / 4-5-6 / 7-8-9)',
      riddle: 'In einer Reihe nebeneinander: Schatz-Kobold → Wütender Mais → Wilde Katze.',
      bonusText: '+30 % Tisch-Tempo',
      incomeMultBonus: 0.30,
      rewardCoins: 180,
      rewardJewels: 3,
      matchedSlots: (slots) => {
        for (const row of [[0, 1, 2], [3, 4, 5], [6, 7, 8]]) {
          if (slots[row[0]]?.def.id === 'kobold' && slots[row[1]]?.def.id === 'mais' && slots[row[2]]?.def.id === 'katze') return row;
        }
        return null;
      }
    },
    {
      id: 'sturm_duo',
      name: 'Doppel-Sturm #10 & #19',
      icon: '⚽',
      patternHint: 'Reihe (1-2-3 / 4-5-6 / 7-8-9)',
      riddle: 'In einer Reihe: Musialla #10 links, eine Sturm-Karte ⚡ in der Mitte, Lamine Yamal #19 rechts.',
      bonusText: '+40 % Tisch-Tempo',
      incomeMultBonus: 0.40,
      rewardCoins: 250,
      rewardJewels: 4,
      matchedSlots: (slots) => {
        for (const row of [[0, 1, 2], [3, 4, 5], [6, 7, 8]]) {
          if (slots[row[0]]?.def.id === 'musiala' && slots[row[1]]?.def.element === 'sturm' && slots[row[2]]?.def.id === 'yamal') return row;
        }
        return null;
      }
    },
    {
      id: 'olymp_thron',
      name: 'Rat der Drei Brüder',
      icon: '⚡',
      patternHint: 'Reihe (1-2-3 / 4-5-6 / 7-8-9)',
      riddle: 'In einer Reihe: Hades links, Zeus in der Mitte, Poseidon rechts!',
      bonusText: '+80 % Tisch-Tempo',
      incomeMultBonus: 0.80,
      rewardCoins: 600,
      rewardJewels: 12,
      matchedSlots: (slots) => {
        for (const row of [[0, 1, 2], [3, 4, 5], [6, 7, 8]]) {
          if (slots[row[0]]?.def.id === 'hades' && slots[row[1]]?.def.id === 'zeus' && slots[row[2]]?.def.id === 'poseidon') return row;
        }
        return null;
      }
    },
    {
      id: 'spreewald_krone',
      name: 'Spreewald-Geheimnis',
      icon: '🥒',
      patternHint: 'Reihe (1-2-3 / 4-5-6 / 7-8-9)',
      riddle: 'In einer Reihe: Pflanze 🌿 – Gurke 🥒 – Pflanze 🌿.',
      bonusText: '+25 % Verkaufswert auf Natur-Karten',
      naturSellBonus: 0.25,
      rewardCoins: 160,
      rewardJewels: 3,
      matchedSlots: (slots) => {
        for (const row of [[0, 1, 2], [3, 4, 5], [6, 7, 8]]) {
          if (slots[row[0]]?.def.tags.includes('plant') && slots[row[1]]?.def.tags.includes('gurke') && slots[row[2]]?.def.tags.includes('plant')) return row;
        }
        return null;
      }
    },
    {
      id: 'drachen_herz',
      name: 'Herz des Drachenfeuers',
      icon: '🐉',
      patternHint: 'Mittelreihe 4 · 5 · 6',
      riddle: 'Ein Drache genau ins Zentrum (Platz 5), flankiert von zwei Feuer-Karten 🔥 auf Platz 4 und Platz 6!',
      bonusText: '+35 % Tisch-Tempo',
      incomeMultBonus: 0.35,
      rewardCoins: 220,
      rewardJewels: 4,
      matchedSlots: (slots) => (
        slots[3]?.def.element === 'feuer' && slots[4]?.def.tags.includes('dragon') && slots[5]?.def.element === 'feuer'
          ? [3, 4, 5]
          : null
      )
    },
    {
      id: 'zeit_portal',
      name: 'Diagonaler Zeitsprung',
      icon: '🌀',
      patternHint: 'Diagonale (1-5-9 / 3-5-7)',
      riddle: 'Diagonal über die Mitte (Platz 5): Portal – Zeit ⏳ (Platz 5) – Portal!',
      bonusText: '+45 % Tisch-Tempo',
      incomeMultBonus: 0.45,
      rewardCoins: 260,
      rewardJewels: 5,
      matchedSlots: (slots) => {
        for (const diag of [[0, 4, 8], [2, 4, 6]]) {
          if (slots[diag[0]]?.def.tags.includes('portal') && slots[diag[1]]?.def.element === 'zeit' && slots[diag[2]]?.def.tags.includes('portal')) return diag;
        }
        return null;
      }
    },
    {
      id: 'kompass_elemente',
      name: 'Kompass-Kreuz',
      icon: '🧭',
      patternHint: 'Kreuz 2 · 4 · 6 · 8',
      riddle: 'Oben (Platz 2) Sturm ⚡, Links (4) Natur 🌿, Rechts (6) Feuer 🔥, Unten (8) Gold 🪙!',
      bonusText: '+35 % Tisch-Tempo',
      incomeMultBonus: 0.35,
      rewardCoins: 240,
      rewardJewels: 5,
      matchedSlots: (slots) => (
        slots[1]?.def.element === 'sturm' &&
        slots[3]?.def.element === 'natur' &&
        slots[5]?.def.element === 'feuer' &&
        slots[7]?.def.element === 'gold'
          ? [1, 3, 5, 7]
          : null
      )
    },
    {
      id: 'drachen_hort',
      name: 'Gold-Festung der 4 Ecken',
      icon: '👑',
      patternHint: '4 Ecken (1·3·7·9) + Mitte (5)',
      riddle: 'Ein Drache im Zentrum (Platz 5) bewacht 4 Gold-Karten 🪙 in allen vier Ecken (1, 3, 7, 9)!',
      bonusText: '+500 Platz im Sparschwein',
      capBonus: 500,
      rewardCoins: 320,
      rewardJewels: 6,
      matchedSlots: (slots) => (
        slots[4]?.def.tags.includes('dragon') &&
        [0, 2, 6, 8].every(i => slots[i]?.def.element === 'gold')
          ? [0, 2, 4, 6, 8]
          : null
      )
    },
    {
      id: 'weltenbaum_wurzeln',
      name: 'Weltenbaum-Säule',
      icon: '🌳',
      patternHint: 'Spalte (1-4-7 / 2-5-8 / 3-6-9)',
      riddle: 'Senkrecht untereinander: Ein Baum oben, Natur in der Mitte, ein Pilz unten!',
      bonusText: '+300 Platz im Sparschwein',
      capBonus: 300,
      rewardCoins: 200,
      rewardJewels: 4,
      matchedSlots: (slots) => {
        for (const col of [[0, 3, 6], [1, 4, 7], [2, 5, 8]]) {
          if (slots[col[0]]?.def.tags.includes('tree') && slots[col[1]]?.def.element === 'natur' && slots[col[2]]?.def.tags.includes('fungi')) return col;
        }
        return null;
      }
    },
    {
      id: 'schatten_zirkel',
      name: 'Vier-Ecken-Prisma',
      icon: '🌈',
      patternHint: '4 Ecken 1 · 3 · 7 · 9',
      riddle: 'Lege 4 Glitzer-Karten (Holo, Goldrand oder Schatten) in alle vier Ecken (1, 3, 7, 9)!',
      bonusText: '+50 % Glitzer-Chance in neuen Packs',
      shinyLuckBonus: 0.50,
      rewardCoins: 350,
      rewardJewels: 7,
      matchedSlots: (slots) => ([0, 2, 6, 8].every(i => slots[i] && slots[i].inst.finish !== 'normal') ? [0, 2, 6, 8] : null)
    },
    {
      id: 'mythen_waechter',
      name: 'Säule der Alten Götter',
      icon: '🏛️',
      patternHint: 'Spalte (1-4-7 / 2-5-8 / 3-6-9)',
      riddle: 'Eine senkrechte Spalte aus 3 Mythologie-Karten – ganz oben mindestens Mythisch+!',
      bonusText: '+40 % Tisch-Tempo',
      incomeMultBonus: 0.40,
      rewardCoins: 300,
      rewardJewels: 6,
      matchedSlots: (slots) => {
        for (const col of [[0, 3, 6], [1, 4, 7], [2, 5, 8]]) {
          if (col.every(i => slots[i]?.def.world === 'Mythologie') && ['mythic', 'secret', 'divine'].includes(slots[col[0]].def.rarity)) {
            return col;
          }
        }
        return null;
      }
    },
    {
      id: 'zeit_uhrwerk',
      name: 'Kosmische Sanduhr',
      icon: '⏳',
      patternHint: 'Sanduhr-X (1·3·5·7·9)',
      riddle: 'Kosmos 🌌 in alle vier Ecken (1, 3, 7, 9) – eine Zeit-Karte ⏳ genau ins Zentrum (5)!',
      bonusText: '+400 Sparschwein & +25 % Tempo',
      capBonus: 400,
      incomeMultBonus: 0.25,
      rewardCoins: 300,
      rewardJewels: 5,
      matchedSlots: (slots) => (
        slots[4]?.def.element === 'zeit' && [0, 2, 6, 8].every(i => slots[i]?.def.element === 'kosmos')
          ? [0, 2, 4, 6, 8]
          : null
      )
    },
    {
      id: 'divine_dreieck',
      name: 'Magisches Dreieck',
      icon: '✨',
      patternHint: 'Dreieck 2 · 7 · 9',
      riddle: 'Drei mächtige Karten (Mythisch, Secret oder Divine) genau auf Platz 2, Platz 7 und Platz 9!',
      bonusText: '+50 % Tisch-Tempo',
      incomeMultBonus: 0.50,
      rewardCoins: 380,
      rewardJewels: 8,
      matchedSlots: (slots) => (
        [1, 6, 8].every(i => slots[i] && ['mythic', 'secret', 'divine'].includes(slots[i].def.rarity))
          ? [1, 6, 8]
          : null
      )
    },
    {
      id: 'voller_tisch',
      name: 'Meister-Tafel',
      icon: '🪑',
      patternHint: 'Alle 9 Plätze (1–9)',
      riddle: 'Belege alle 9 Tisch-Plätze mit Karten aus mindestens 4 verschiedenen Welten!',
      bonusText: '+25 % Tisch-Tempo',
      incomeMultBonus: 0.25,
      rewardCoins: 220,
      rewardJewels: 5,
      matchedSlots: (slots) => {
        if (slots.some(s => !s)) return null;
        const worlds = new Set(slots.map(s => s.def.world));
        return worlds.size >= 4 ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : null;
      }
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
