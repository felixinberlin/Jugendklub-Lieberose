/**
 * ⚙️ config.js – Live-Vibecoding-Zentrale für den Kartensammler
 *
 * Alle Werte sind auf einen Blick veränderbar:
 * - Startgeld & Gratis-Schutz (damit niemand pleite steckenbleibt)
 * - 4 Booster-Pack-Stufen (inkl. Gold-Box & God-Box)
 * - 5 Seltenheiten (wie in The Fightzone) + 4 Glitzer-Varianten
 * - 30 Grund-Karten (Fightzone-Helden + Pflanzenmonster + Zeitreise/Magie)
 * - Power-Ups, Vitrine (Geld pro Sekunde) & Bot-Marktplatz
 */

const KARTEN_CONFIG = {
  version: '0.1-demo',
  storageKey: 'lieberose_kartensammler_v1',

  // Schalter für die Entscheidungs-Runde mit den Kindern
  features: {
    passiveIncomeEnabled: true, // Vitrine: Karten machen Coins pro Sekunde
    shopSellEnabled: true,      // Laden: Direkter Ankauf gegen Coins
    marketEnabled: true,        // Marktplatz: Simulierte Computer-Sammler (Bots)
    powerUpsEnabled: true       // Power-Ups zum Kaufen
  },

  startCoins: 450,
  startJewels: 15,
  starterFreePacks: ['starter'],
  rescueMinCoins: 100,
  jewelExchange: { jewels: 10, coins: 400 },

  // Ehren-Vitrine (Geld pro Sekunde)
  showcaseSlots: 3,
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
    normal: { id: 'normal', label: 'Standard',        icon: '🃏', valueMult: 1.0, incomeMult: 1.0 },
    holo:   { id: 'holo',   label: 'Regenbogen-Holo', icon: '🌈', valueMult: 1.6, incomeMult: 1.5 },
    gold:   { id: 'gold',   label: 'Goldrand',        icon: '✨', valueMult: 2.2, incomeMult: 2.0 },
    shadow: { id: 'shadow', label: 'Schatten-Glitzer',icon: '🔮', valueMult: 3.0, incomeMult: 2.8 }
  },

  elements: {
    natur:  { id: 'natur',  label: 'Natur',  icon: '🌿', color: '#22c55e' },
    feuer:  { id: 'feuer',  label: 'Feuer',  icon: '🔥', color: '#ef4444' },
    sturm:  { id: 'sturm',  label: 'Sturm',  icon: '⚡', color: '#eab308' },
    zeit:   { id: 'zeit',   label: 'Zeit',   icon: '⏳', color: '#38bdf8' },
    kosmos: { id: 'kosmos', label: 'Kosmos', icon: '🌌', color: '#a855f7' },
    gold:   { id: 'gold',   label: 'Gold',   icon: '🪙', color: '#f59e0b' }
  },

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
      desc: 'Günstiger Einstieg für neue Sammler mit 5 Karten.',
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

  // 30 Grund-Karten: Kombination aus Fightzone-Stars & neuen Pflanzen/Fabel/Zeitreise-Ideen
  cards: [
    // --- SELTEN (10) ---
    { id: 'mais', name: 'Wütender Mais', num: 1, rarity: 'rare', element: 'natur', world: 'Fightzone', image: '../mais.png', emoji: '🌽', bg: ['#14532d', '#eab308'], lore: 'Verteilt knuspriges Popcorn im ganzen Garten.' },
    { id: 'katze', name: 'Wilde Katze', num: 2, rarity: 'rare', element: 'natur', world: 'Fightzone', image: '../katze.png', emoji: '🐱', bg: ['#7c2d12', '#f97316'], lore: 'Schwingt ihre Stachelkeule blitzschnell.' },
    { id: 'maus', name: 'Krieger-Maus', num: 3, rarity: 'rare', element: 'zeit', world: 'Fightzone', image: '../maus.png', emoji: '🐭', bg: ['#1e3a8a', '#60a5fa'], lore: 'Flitzt in jedes Versteck, bevor jemand blinzelt.' },
    { id: 'ranke', name: 'Donner-Ranke', num: 4, rarity: 'rare', element: 'natur', world: 'Pflanzen-Welt', emoji: '🌱⚡', bg: ['#064e3b', '#4ade80'], lore: 'Eine Pflanze, die kleine Blitze aus Blättern schießt.' },
    { id: 'gurke', name: 'Lieberoser Turbo-Gurke', num: 5, rarity: 'rare', element: 'natur', world: 'Spreewald', emoji: '🥒🚀', bg: ['#14532d', '#22c55e'], lore: 'Eingelegt in geheimer Raketen-Limonade.' },
    { id: 'kaktus', name: 'Kristall-Kaktus', num: 6, rarity: 'rare', element: 'gold', world: 'Wüste', emoji: '🌵💎', bg: ['#1e293b', '#38bdf8'], lore: 'Seine Stacheln funkeln wie kleine Diamanten.' },
    { id: 'pilz', name: 'Sprung-Pilz', num: 7, rarity: 'rare', element: 'natur', world: 'Zauberwald', emoji: '🍄✨', bg: ['#581c87', '#f472b6'], lore: 'Katapultiert Sammler hoch bis in die Baumkronen.' },
    { id: 'funken_fuchs', name: 'Funken-Fuchs', num: 8, rarity: 'rare', element: 'feuer', world: 'Zauberwald', emoji: '🦊🔥', bg: ['#7f1d1d', '#fb923c'], lore: 'Hinterlässt glühende Pfotenabdrücke im Gras.' },
    { id: 'uhr_käfer', name: 'Tick-Tack-Käfer', num: 9, rarity: 'rare', element: 'zeit', world: 'Zeitreise', emoji: '🪲⏳', bg: ['#0f172a', '#0ea5e9'], lore: 'Kann jede Uhr um drei Sekunden zurückdrehen.' },
    { id: 'münz_kröte', name: 'Münz-Kröte', num: 10, rarity: 'rare', element: 'gold', world: 'Schatz-See', emoji: '🐸🪙', bg: ['#713f12', '#facc15'], lore: 'Quakt besonders laut, wenn eine Gold-Box in der Nähe ist.' },

    // --- EPISCH (8) ---
    { id: 'kobold', name: 'Schatz-Kobold', num: 11, rarity: 'epic', element: 'gold', world: 'Fightzone', image: '../kobold.png', emoji: '🧌', bg: ['#14532d', '#facc15'], lore: 'Bewacht seinen Goldsack mit gezackter Klinge.' },
    { id: 'fledermaus', name: 'Nacht-Fledermaus', num: 12, rarity: 'epic', element: 'kosmos', world: 'Fightzone', image: '../fledermaus.png', emoji: '🦇', bg: ['#312e81', '#a855f7'], lore: 'Segelt lautlos unter dem roten Blutmond.' },
    { id: 'musiala', name: 'GOAT #10', num: 13, rarity: 'epic', element: 'sturm', world: 'Fightzone', image: '../goat.png', emoji: '⚽', bg: ['#0f172a', '#eab308'], lore: 'Dribbelt an drei Abwehrspielern gleichzeitig vorbei.' },
    { id: 'fleischi', name: 'Schnapp-Blume', num: 14, rarity: 'epic', element: 'natur', world: 'Pflanzen-Welt', emoji: '🪴🦷', bg: ['#065f46', '#a3e635'], lore: 'Frisst am liebsten doppelte Karten zum Frühstück.' },
    { id: 'teleport_krake', name: 'Teleport-Krake', num: 15, rarity: 'epic', element: 'zeit', world: 'Zeitreise', emoji: '🐙🌀', bg: ['#1e1b4b', '#38bdf8'], lore: 'Jeder Arm greift in eine andere Dimension.' },
    { id: 'lava_lotus', name: 'Lava-Lotus', num: 16, rarity: 'epic', element: 'feuer', world: 'Vulkan-Garten', emoji: '🪷🔥', bg: ['#7c2d12', '#ef4444'], lore: 'Blüht nur dort, wo echte Magma-Steine glühen.' },
    { id: 'nebel_eule', name: 'Nebel-Eule', num: 17, rarity: 'epic', element: 'kosmos', world: 'Zauberwald', emoji: '🦉🌙', bg: ['#1e293b', '#c084fc'], lore: 'Sieht die seltensten Karten schon durch die Verpackung.' },
    { id: 'sturm_hirsch', name: 'Sturm-Hirsch', num: 18, rarity: 'epic', element: 'sturm', world: 'Zauberwald', emoji: '🦌⚡', bg: ['#172554', '#facc15'], lore: 'Sein Geweih leuchtet vor jedem Gewitter.' },

    // --- MYTHISCH (6) ---
    { id: 'goblin', name: 'Lava-Goblin', num: 19, rarity: 'mythic', element: 'feuer', world: 'Fightzone', image: '../goblin.png', emoji: '👺', bg: ['#7f1d1d', '#f97316'], lore: 'Schleudert seinen glühenden Dreizack durch die Arena.' },
    { id: 'yamal', name: 'Gold-Stürmer #19', num: 20, rarity: 'mythic', element: 'sturm', world: 'Fightzone', image: '../yamal.png', emoji: '🌟', bg: ['#7f1d1d', '#facc15'], lore: 'Trifft den Winkel mit purer Sternen-Energie.' },
    { id: 'chrono_fuchs', name: 'Chrono-Fuchs', num: 21, rarity: 'mythic', element: 'zeit', world: 'Zeitreise', emoji: '🦊⏳', bg: ['#0c4a6e', '#f43f5e'], lore: 'Springt durch Portale von gestern nach morgen.' },
    { id: 'weltenbaum', name: 'Weltenbaum-Wächter', num: 22, rarity: 'mythic', element: 'natur', world: 'Pflanzen-Welt', emoji: '🌳👑', bg: ['#052e16', '#fbbf24'], lore: 'Jedes Blatt auf seiner Krone ist eine echte Goldmünze.' },
    { id: 'portal_phönix', name: 'Portal-Phönix', num: 23, rarity: 'mythic', element: 'feuer', world: 'Magie-Welt', emoji: '🐦‍🔥🌀', bg: ['#881337', '#fb923c'], lore: 'Schlüpft aus brennenden Sternenstaub-Packs.' },
    { id: 'schatz_mimik', name: 'Gold-Truhen-Mimik', num: 24, rarity: 'mythic', element: 'gold', world: 'Schatz-Kammer', emoji: '🧰💎', bg: ['#78350f', '#fde047'], lore: 'Sieht aus wie eine Gold-Box, schnappt aber freundlich zurück.' },

    // --- SECRET (3) ---
    { id: 'drache', name: 'Feuersturm-Drache', num: 25, rarity: 'secret', element: 'feuer', world: 'Fightzone', image: '../drache.png', emoji: '🐉', bg: ['#0f172a', '#ef4444'], lore: 'Seine Flügel schlagen Funken über den gesamten Nachthimmel.' },
    { id: 'astronaut_katze', name: 'Sternen-Katze', num: 26, rarity: 'secret', element: 'kosmos', world: 'Weltall', emoji: '🐱🪐', bg: ['#090d16', '#e2e8f0'], lore: 'Schwebt durch Galaxien auf der Suche nach Glitzer-Fischen.' },
    { id: 'zeit_meister_baum', name: 'Ewiger Bonsai', num: 27, rarity: 'secret', element: 'zeit', world: 'Zeitreise', emoji: '🎋🕰️', bg: ['#18181b', '#38bdf8'], lore: 'Wächst rückwärts und blüht immer genau um Mitternacht.' },

    // --- DIVINE (3) ---
    { id: 'zeus', name: 'Donnergott ZEUS', num: 28, rarity: 'divine', element: 'sturm', world: 'Fightzone', image: '../zeus.png', emoji: '⚡', bg: ['#422006', '#fde047'], lore: 'Lässt goldene Blitze direkt auf den Sammler-Tisch regnen.' },
    { id: 'hades', name: 'Schattenherr HADES', num: 29, rarity: 'divine', element: 'kosmos', world: 'Fightzone', image: '../hades.png', emoji: '💀', bg: ['#022c22', '#34d399'], lore: 'Hütet grünes Seelenfeuer und die seltensten Karten der Welt.' },
    { id: 'kaiser_gurke', name: 'Gold-Kaiser von Lieberose', num: 30, rarity: 'divine', element: 'gold', world: 'Jugendklub', emoji: '👑🥒✨', bg: ['#451a03', '#facc15'], lore: 'Die sagenumwobene Hauptkarte aus dem Herzen Brandenburgs!' }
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
