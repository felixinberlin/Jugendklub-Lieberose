/**
 * 📚 cards-data.js – Alle 300 Sammelkarten aus 6 Welten (#001–#300)
 * Mit Vorschau-Karten (hidden: false), Geheimkarten (hidden: true) und Multiversum-Texten.
 */
const KARTEN_KATALOG = [
  {
    "id": "mais",
    "num": 1,
    "name": "Wütender Mais",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "natur",
    "image": "../mais.png",
    "emoji": "🌽",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "fightzone",
      "plant"
    ],
    "hidden": false,
    "lore": "Alles begann mit einem einzigen Korn ganz allein in der Mitte auf Platz 5. Solange keine andere Karte den Tisch berührt, flüstert es den Auserwählten das erste Geheimnis zu."
  },
  {
    "id": "katze",
    "num": 2,
    "name": "Wilde Katze",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "natur",
    "image": "../katze.png",
    "emoji": "🐱",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": false,
    "lore": "Von Platz 1 aus verfolgt sie jede Bewegung über die oberste Tischreihe. Ihr Blick richtet sich direkt auf das flinke Ziel rechts neben ihr."
  },
  {
    "id": "maus",
    "num": 3,
    "name": "Krieger-Maus",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "zeit",
    "image": "../maus.png",
    "emoji": "🐭",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": false,
    "lore": "Auf Platz 2 schlüpft sie pfeilschnell zwischen Jägerin und grüner Rettung hindurch. Vor ihr liegt nur noch ein Sprung bis zum Ziel rechts oben."
  },
  {
    "id": "gurke",
    "num": 4,
    "name": "Lieberoser Turbo-Gurke",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "natur",
    "icon": "pickle",
    "emoji": "🥒",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "gurke",
      "plant",
      "lieberose"
    ],
    "hidden": false,
    "lore": "Auf Platz 3 am Ende der ersten Reihe öffnet ihr Spreewald-Turbo den Weg in die nächste Dimension. Wer die Drei von 1 bis 3 liest, hört das zweite Echo."
  },
  {
    "id": "kobold",
    "num": 5,
    "name": "Schatz-Kobold",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "gold",
    "image": "../kobold.png",
    "emoji": "🧌",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "fightzone",
      "gold"
    ],
    "hidden": false,
    "lore": "Ganz oben in der Mitte auf Platz 2 lässt er eine einzelne Goldmünze tief fallen. Sie stürzt senkrecht hinab durch das Zentrum."
  },
  {
    "id": "fledermaus",
    "num": 6,
    "name": "Nacht-Fledermaus",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "kosmos",
    "image": "../fledermaus.png",
    "emoji": "🦇",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": false,
    "lore": "Auf Platz 5 fängt ihr dunkler Flügel das Klimpern von oben im Sturzflug auf. Die Münze fällt weiter hinab in die unterste Mitte."
  },
  {
    "id": "musiala",
    "num": 7,
    "name": "Musialla #10",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "sturm",
    "image": "../goat.png",
    "emoji": "⚽",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "fightzone",
      "football"
    ],
    "hidden": false,
    "lore": "Dribbelt an drei Abwehrspielern gleichzeitig vorbei. Manche sagen, jeder Treffer in der Arena sendet ein Echo bis in andere Welten."
  },
  {
    "id": "goblin",
    "num": 8,
    "name": "Lava-Goblin",
    "world": "Fightzone",
    "rarity": "mythic",
    "element": "feuer",
    "image": "../goblin.png",
    "emoji": "👺",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": false,
    "lore": "Unten rechts auf Platz 9 schließt sein glühender Dreizack die schräge Feuerlinie. Von 1 über 5 bis 9 erwacht die alte Arena-Glut."
  },
  {
    "id": "yamal",
    "num": 9,
    "name": "Lamine Yamal #19",
    "world": "Fightzone",
    "rarity": "mythic",
    "element": "sturm",
    "image": "../yamal.png",
    "emoji": "🌟",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "fightzone",
      "football"
    ],
    "hidden": false,
    "lore": "Trifft den Winkel mit purer Sternen-Energie. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "drache",
    "num": 10,
    "name": "Feuersturm-Drache",
    "world": "Fightzone",
    "rarity": "secret",
    "element": "feuer",
    "image": "../drache.png",
    "emoji": "🐉",
    "bg": [
      "#1e1b4b",
      "#cbd5e1"
    ],
    "tags": [
      "fightzone",
      "dragon"
    ],
    "hidden": true,
    "hint": "Ein geflügelter Star aus der Fightzone, der Funken spuckt.",
    "lore": "Als vierter Funke des Multiversums flog sein Feuer direkt hinter der Zeit her. Die vierte Stelle einer sechsstufigen Reihe gehört seinen Schwingen."
  },
  {
    "id": "zeus",
    "num": 11,
    "name": "Donnergott ZEUS",
    "world": "Fightzone",
    "rarity": "divine",
    "element": "sturm",
    "image": "../zeus.png",
    "emoji": "⚡",
    "bg": [
      "#3b0764",
      "#fde047"
    ],
    "tags": [
      "fightzone",
      "myth",
      "olymp"
    ],
    "hidden": true,
    "hint": "Der Herr des Donners aus dem Olymp und der Fightzone.",
    "lore": "Das Multiversum entstand in genau sechs Schritten von Platz 1 bis Platz 6. Erst die Arena, dann Wald, Zeit, Drachen, Sagen und zuletzt der Schatz."
  },
  {
    "id": "hades",
    "num": 12,
    "name": "Schattenherr HADES",
    "world": "Fightzone",
    "rarity": "divine",
    "element": "kosmos",
    "image": "../hades.png",
    "emoji": "💀",
    "bg": [
      "#422006",
      "#fde047"
    ],
    "tags": [
      "fightzone",
      "myth",
      "olymp"
    ],
    "hidden": true,
    "hint": "Der grüne Seelenfeuer-Herrscher aus der Tiefe.",
    "lore": "Wer sechs verschiedene Welten der Reihe nach von 1 bis 6 auflegt, schließt den Kreis der Schöpfung. Jeder Platz gehört einer einzigen Welt."
  },
  {
    "id": "kaiser_gurke",
    "num": 13,
    "name": "Gold-Kaiser von Lieberose",
    "world": "Fightzone",
    "rarity": "divine",
    "element": "gold",
    "icon": "crown",
    "emoji": "👑",
    "bg": [
      "#451a03",
      "#facc15"
    ],
    "tags": [
      "gurke",
      "lieberose",
      "gold"
    ],
    "hidden": true,
    "hint": "Die höchste Krönung aus dem Jugendklub in Brandenburg!",
    "lore": "Ganz am Anfang des Multiversums stand die erste Welt der Fightzone auf Platz 1. Und am Ende aller sechs Welten wartet auf Platz 6 das verborgene Gold."
  },
  {
    "id": "stachelkeule",
    "num": 14,
    "name": "Wilde Stachelkeule",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "natur",
    "icon": "bone-mace",
    "emoji": "🏏",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "weapon"
    ],
    "hidden": false,
    "lore": "Die Lieblingswaffe der wilden Katze. Im ersten Ring des Multiversums prallen Wurfgeschosse auf funkelnde Arenawände."
  },
  {
    "id": "mais_lanze",
    "num": 15,
    "name": "Goldene Mais-Lanze",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "natur",
    "icon": "barbed-spear",
    "emoji": "🗡️",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "weapon",
      "plant"
    ],
    "hidden": false,
    "lore": "Scharf geschnitzt aus einem riesigen Maiskolben. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "kaese_wurf",
    "num": 16,
    "name": "Turbo-Käse-Geschoss",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "gold",
    "icon": "cheese-wedge",
    "emoji": "🧀",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": false,
    "lore": "Riecht so stark, dass selbst Bots ausweichen. Im ersten Ring des Multiversums prallen Wurfgeschosse auf funkelnde Arenawände."
  },
  {
    "id": "blutmond_torii",
    "num": 17,
    "name": "Samurai-Tor unter Blutmond",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "feuer",
    "icon": "pagoda",
    "emoji": "⛩️",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "arena"
    ],
    "hidden": false,
    "lore": "Hier leuchtet der rote Mond über den Dächern. Manche sagen, jeder Treffer in der Arena sendet ein Echo bis in andere Welten."
  },
  {
    "id": "zauberwald_tag",
    "num": 18,
    "name": "Lieberoser Zauberwald",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "natur",
    "icon": "forest",
    "emoji": "🌲",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "arena",
      "tree",
      "plant"
    ],
    "hidden": false,
    "lore": "Im alten Zauberwald erinnert ein leises Rascheln daran: Das erste Korn gehört ganz allein in die Tischmitte."
  },
  {
    "id": "popcorn_salve",
    "num": 19,
    "name": "Popcorn-Mega-Salve",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "feuer",
    "icon": "popcorn",
    "emoji": "🍿",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": false,
    "lore": "Fünf knallende Körner auf einmal. Manche sagen, jeder Treffer in der Arena sendet ein Echo bis in andere Welten."
  },
  {
    "id": "mini_kobolde",
    "num": 20,
    "name": "Mini-Kobold-Trio",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "gold",
    "icon": "goblin-head",
    "emoji": "🧌",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "fightzone",
      "gold"
    ],
    "hidden": false,
    "lore": "Fängt jede feindliche Bombe im Flug ab. Im ersten Ring des Multiversums prallen Wurfgeschosse auf funkelnde Arenawände."
  },
  {
    "id": "lava_dreizack",
    "num": 21,
    "name": "Glühender Lava-Dreizack",
    "world": "Fightzone",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "flaming-trident",
    "emoji": "🔱",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "weapon"
    ],
    "hidden": true,
    "hint": "Brennt drei Sekunden lang weiter nach jedem Treffer.",
    "lore": "Geschmiedet im Vulkankern der Fightzone. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "morgenstern_kugel",
    "num": 22,
    "name": "Stahl-Morgenstern",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "sturm",
    "icon": "flail",
    "emoji": "⛓️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "weapon"
    ],
    "hidden": false,
    "lore": "Schwingt an einer schweren Kette durch die Luft. Im ersten Ring des Multiversums prallen Wurfgeschosse auf funkelnde Arenawände."
  },
  {
    "id": "riesenball",
    "num": 23,
    "name": "Lenkbarer Riesenball",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "sturm",
    "icon": "soccer-ball",
    "emoji": "⚽",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "football"
    ],
    "hidden": false,
    "lore": "Rollt mitten durch gegnerische Deckungen. Manche sagen, jeder Treffer in der Arena sendet ein Echo bis in andere Welten."
  },
  {
    "id": "six_seven_jubel",
    "num": 24,
    "name": "Six-Seven-Jubel",
    "world": "Fightzone",
    "rarity": "secret",
    "element": "sturm",
    "icon": "trophy-cup",
    "emoji": "🤲",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "football"
    ],
    "hidden": true,
    "hint": "Ein legendärer Torjubel aus Workshop 2!",
    "lore": "Nur echte Fightzone-Veteranen kennen diese Handgeste. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "geister_jagd",
    "num": 25,
    "name": "Grüne Geister-Jagd",
    "world": "Fightzone",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "ghost",
    "emoji": "👻",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "fightzone"
    ],
    "hidden": true,
    "hint": "Diese Geister gehören zu einem Gott im grünen Feuer.",
    "lore": "Verfolgen jeden Sammler, bis er sich versteckt. Manche sagen, jeder Treffer in der Arena sendet ein Echo bis in andere Welten."
  },
  {
    "id": "schutzschild_gadget",
    "num": 26,
    "name": "Neon-Schutzschild",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "sturm",
    "icon": "bolt-shield",
    "emoji": "🛡️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "gadget"
    ],
    "hidden": false,
    "lore": "Blockt genau einen Volltreffer komplett ab. Im ersten Ring des Multiversums prallen Wurfgeschosse auf funkelnde Arenawände."
  },
  {
    "id": "turbo_gadget",
    "num": 27,
    "name": "Raketen-Turbo-Stern",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "zeit",
    "icon": "speedometer",
    "emoji": "🚀",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "gadget"
    ],
    "hidden": false,
    "lore": "Macht jede Figur doppelt so schnell. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "riesen_arena_karte",
    "num": 28,
    "name": "Riesen-Arena-Panorama",
    "world": "Fightzone",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "treasure-map",
    "emoji": "🗺️",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "arena"
    ],
    "hidden": false,
    "lore": "So breit, dass man nach rechts wischen muss, um alles zu sehen. Im ersten Ring des Multiversums prallen Wurfgeschosse auf funkelnde Arenawände."
  },
  {
    "id": "online_pokal",
    "num": 29,
    "name": "Lieberoser Meister-Pokal",
    "world": "Fightzone",
    "rarity": "secret",
    "element": "gold",
    "icon": "diamond-trophy",
    "emoji": "🏆",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "lieberose",
      "gold"
    ],
    "hidden": true,
    "hint": "Glänzt ganz oben in der Online-Rangliste.",
    "lore": "Das Symbol für den besten Werfer im Klub. Manche sagen, jeder Treffer in der Arena sendet ein Echo bis in andere Welten."
  },
  {
    "id": "klub_burg",
    "num": 30,
    "name": "Jugendklub-Festung",
    "world": "Fightzone",
    "rarity": "rare",
    "element": "gold",
    "icon": "castle",
    "emoji": "🏰",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "lieberose"
    ],
    "hidden": false,
    "lore": "In den ältesten Mauern des Jugendklubs steht geschrieben, dass der Anfang allein auf Platz 5 ruht."
  },
  {
    "id": "ranke",
    "num": 31,
    "name": "Donner-Ranke",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "curling-vines",
    "emoji": "🌱",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Von Platz 4 schickt sie einen grünen Funken waagerecht durch die Erde. Ihre Wurzel sucht den leuchtenden Hüter in der Mitte."
  },
  {
    "id": "kaktus",
    "num": 32,
    "name": "Kristall-Kaktus",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "gold",
    "icon": "cactus",
    "emoji": "🌵",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "plant",
      "gold"
    ],
    "hidden": false,
    "lore": "Auf Platz 6 empfängt jede Kristall-Nadel die Botschaft aus der Mitte. So schließt die Pflanzen-Reihe 4–5–6 den grünen Bund."
  },
  {
    "id": "pilz",
    "num": 33,
    "name": "Sprung-Pilz",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "mushroom",
    "emoji": "🍄",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant",
      "fungi"
    ],
    "hidden": false,
    "lore": "Genau im Herzen der zweiten Reihe auf Platz 5 fängt seine Kappe das Wurzel-Signal auf. Er leitet die Sporen weiter nach rechts."
  },
  {
    "id": "fleischi",
    "num": 34,
    "name": "Schnapp-Blume",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "natur",
    "icon": "carnivorous-plant",
    "emoji": "🪴",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Frisst am liebsten doppelte Karten zum Frühstück. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "lava_lotus",
    "num": 35,
    "name": "Lava-Lotus",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "feuer",
    "icon": "lotus-flower",
    "emoji": "🪷",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Im Mittelpunkt auf Platz 5 erblüht diese Flammenblüte nur im diagonalen Schein. Sie weist den Weg schräg weiter nach unten rechts."
  },
  {
    "id": "weltenbaum",
    "num": 36,
    "name": "Weltenbaum-Wächter",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "natur",
    "icon": "deku-tree",
    "emoji": "🌳",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": true,
    "hint": "Ein uralter Riesenbaum, dessen Blätter aus Gold bestehen.",
    "lore": "Als zweite Welt des Multiversums streckt der Wald seine Krone nach dem ersten Funken der Arena aus. Auf Platz 2 blüht sein Echo."
  },
  {
    "id": "pflanze_1",
    "num": 37,
    "name": "Moos-Golem",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "golem-head",
    "emoji": "🌿",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Bemooste Felsen, die freundlich zurückwinken. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_2",
    "num": 38,
    "name": "Glüh-Spore",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "mushroom-gills",
    "emoji": "🌿",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "plant",
      "fungi"
    ],
    "hidden": false,
    "lore": "Leuchtet nachts wie eine kleine grüne Laterne. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_3",
    "num": 39,
    "name": "Bambus-Speer",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "bamboo",
    "emoji": "🌿",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Wächst in einer Minute zwei Meter höher. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "pflanze_4",
    "num": 40,
    "name": "Sonnen-Kelch",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "feuer",
    "icon": "sunflower",
    "emoji": "🌺",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Speichert Sonnenlicht für stürmische Tage. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_5",
    "num": 41,
    "name": "Eichel-Knappe",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "acorn",
    "emoji": "🌿",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Klein, rund und mit harter Rüstung. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_6",
    "num": 42,
    "name": "Kleeblatt-Geist",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "gold",
    "icon": "clover",
    "emoji": "🌻",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "plant",
      "gold"
    ],
    "hidden": false,
    "lore": "Bringt viermal so viel Glück beim Pack-Öffnen. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "pflanze_7",
    "num": 43,
    "name": "Dornen-Rose",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "feuer",
    "icon": "dagger-rose",
    "emoji": "🌺",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Wunderschön, aber wehe, man greift unvorsichtig zu. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_8",
    "num": 44,
    "name": "Schatten-Farn",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "fern",
    "emoji": "🌿",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Versteckt sich im tiefsten Unterholz. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_9",
    "num": 45,
    "name": "Feuer-Beere",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "feuer",
    "icon": "elderberry",
    "emoji": "🌺",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Schmeckt erst süß und knallt dann wie Chili. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "pflanze_10",
    "num": 46,
    "name": "Sumpf-Ranke",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "vine-leaf",
    "emoji": "🌿",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Greift nach jedem Schuh im Moor. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_11",
    "num": 47,
    "name": "Blatt-Wirbel",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "sturm",
    "icon": "leaf-swirl",
    "emoji": "🌿",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Tanzt im Herbstwind über den Schulhof. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_12",
    "num": 48,
    "name": "Knollen-Kobold",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "seedling",
    "emoji": "🌿",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Schläft unter der Erde, bis es regnet. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "pflanze_13",
    "num": 49,
    "name": "Palmen-Schatten",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "palm-tree",
    "emoji": "🌿",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Spendet kühlen Schatten am Strand. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_14",
    "num": 50,
    "name": "Wüsten-Agave",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "gold",
    "icon": "cactus-tap",
    "emoji": "🌻",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Speichert klaren Tau in jedem Blatt. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_15",
    "num": 51,
    "name": "Distel-Wächter",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "thorny-vine",
    "emoji": "🌿",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Kein Drache landet freiwillig in diesem Gebüsch. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "pflanze_16",
    "num": 52,
    "name": "Löwenzahn-Fallschirm",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "sturm",
    "icon": "dandelion-flower",
    "emoji": "🌿",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Fliegt meilenweit mit dem kleinsten Luftzug. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_17",
    "num": 53,
    "name": "Seerosen-Floß",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "zeit",
    "icon": "water-splash",
    "emoji": "🌿",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Treibt ruhig auf dem Waldsee dahin. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_18",
    "num": 54,
    "name": "Ginkgo-Fächer",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "gold",
    "icon": "ginkgo-leaf",
    "emoji": "🌻",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "plant",
      "gold"
    ],
    "hidden": false,
    "lore": "Seine goldenen Blätter bringen Weisheit. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "pflanze_19",
    "num": 55,
    "name": "Kastanien-Igel",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "birch-trees",
    "emoji": "🌿",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Rollt den Berg hinunter und springt hoch. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_20",
    "num": 56,
    "name": "Wurzel-Labyrinth",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "natur",
    "icon": "tree-roots",
    "emoji": "🌿",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Unterirdisches Netz aller Waldpflanzen. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_21",
    "num": 57,
    "name": "Kristall-Orchidee",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "butterfly-flower",
    "emoji": "🌿",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Ihre Blüten klingen wie zarte Glasglocken. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "pflanze_22",
    "num": 58,
    "name": "Gift-Morchel",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "mushroom-cloud",
    "emoji": "🌿",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "plant",
      "fungi"
    ],
    "hidden": false,
    "lore": "Verströmt lila Nebel bei Gefahr. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_23",
    "num": 59,
    "name": "Donner-Eiche",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "sturm",
    "icon": "lightning-tree",
    "emoji": "🌿",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Zieht echte Blitze an und speichert ihre Kraft. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_24",
    "num": 60,
    "name": "Brennender Busch",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "feuer",
    "icon": "burning-tree",
    "emoji": "🌺",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Brennt Tag und Nacht, ohne je zu verbrennen. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "pflanze_25",
    "num": 61,
    "name": "Schling-Trompete",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "natur",
    "icon": "trumpet-flag",
    "emoji": "🌿",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Bläst Alarm, wenn Räuber den Wald betreten. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_26",
    "num": 62,
    "name": "Mondschein-Lilie",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "cotton-flower",
    "emoji": "🌿",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Öffnet ihre Knospe ausschließlich um Mitternacht. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_27",
    "num": 63,
    "name": "Spreewald-Sumpfkönig",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "natur",
    "icon": "swamp",
    "emoji": "🌿",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "plant",
      "gurke"
    ],
    "hidden": false,
    "lore": "Beherrscht alle Wassergräben rund um Lieberose. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "pflanze_28",
    "num": 64,
    "name": "Gold-Ananas",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "gold",
    "icon": "pineapple",
    "emoji": "🌻",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "plant",
      "gold"
    ],
    "hidden": false,
    "lore": "Trägt ihre eigene Krone direkt auf dem Kopf. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_29",
    "num": 65,
    "name": "Eisen-Bonsai",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "gold",
    "icon": "bonsai-tree",
    "emoji": "🌻",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Winzig klein, aber schwer wie ein Amboss. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_30",
    "num": 66,
    "name": "Sternen-Mohn",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "flowers",
    "emoji": "🌿",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Seine Samen glitzern wie echter Sternenstaub. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "pflanze_31",
    "num": 67,
    "name": "Kletter-Efeu",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "ladder",
    "emoji": "🌿",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Wächst in Sekundenschnelle jede Burgmauer hoch. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_32",
    "num": 68,
    "name": "Winter-Kiefer",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "zeit",
    "icon": "pine-tree",
    "emoji": "🌿",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Bleibt selbst im tiefsten Schnee leuchtend grün. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_33",
    "num": 69,
    "name": "Birken-Trio",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "circle-forest",
    "emoji": "🌿",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Drei weiße Stämme bewachen den Waldweg. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "pflanze_34",
    "num": 70,
    "name": "Heil-Kräuter-Bund",
    "world": "Pflanzen-Welt",
    "rarity": "rare",
    "element": "natur",
    "icon": "herbs-bundle",
    "emoji": "🌿",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "plant"
    ],
    "hidden": false,
    "lore": "Macht müde Entdecker sofort wieder munter. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_35",
    "num": 71,
    "name": "Nebel-Zypresse",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "zeit",
    "icon": "dead-wood",
    "emoji": "🌿",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Ihre Äste zeigen den Weg durch das Zeit-Moor. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_36",
    "num": 72,
    "name": "Bienen-Blüten-Schwarm",
    "world": "Pflanzen-Welt",
    "rarity": "epic",
    "element": "gold",
    "icon": "honeycomb",
    "emoji": "🌻",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "plant",
      "gold"
    ],
    "hidden": false,
    "lore": "Produziert flüssiges Blütengold. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "pflanze_37",
    "num": 73,
    "name": "Turbo-Ranken-Peitsche",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "sturm",
    "icon": "whip",
    "emoji": "🌿",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "plant"
    ],
    "hidden": true,
    "hint": "Schwingt blitzschnell durch die Pflanzen-Welt.",
    "lore": "Schnellt vor wie ein grüner Blitz. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_38",
    "num": 74,
    "name": "Uran-Kaktus-Riese",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "radioactive",
    "emoji": "🌿",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "plant"
    ],
    "hidden": true,
    "hint": "Ein stacheliger Wüstenriese mit Neon-Strahlung.",
    "lore": "Leuchtet neonhell in jeder dunklen Ecke. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_39",
    "num": 75,
    "name": "Drachenfrucht-Bestie",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "fangs",
    "emoji": "🌺",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "plant",
      "dragon"
    ],
    "hidden": true,
    "hint": "Eine exotische Frucht mit Drachenzähnen.",
    "lore": "Außen pinke Schuppen, innen feuriges Herz. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "pflanze_40",
    "num": 76,
    "name": "Titanen-Seerose",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "natur",
    "icon": "lotus",
    "emoji": "🌿",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "plant"
    ],
    "hidden": true,
    "hint": "Schwimmt wie eine grüne Insel auf dem Wasser.",
    "lore": "Stark genug, um einen ganzen Ritter zu tragen. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_41",
    "num": 77,
    "name": "Smaragd-Mangrove",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "natur",
    "icon": "tree-branch",
    "emoji": "🌿",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Ihre Wurzeln funkeln tiefgrün unter Wasser. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_42",
    "num": 78,
    "name": "Sporen-Orakel",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "spotted-mushroom",
    "emoji": "🌿",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "plant",
      "fungi"
    ],
    "hidden": true,
    "hint": "Ein Pilz, der die Zukunft im Hefter erahnt.",
    "lore": "Wer seine Wolke einatmet, sieht die nächste Karte voraus. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "pflanze_43",
    "num": 79,
    "name": "Solar-Mammutbaum",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "burning-forest",
    "emoji": "🌺",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": false,
    "lore": "Überragt alle Wolken im Zauberwald. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_44",
    "num": 80,
    "name": "Blutdorn-Titan",
    "world": "Pflanzen-Welt",
    "rarity": "secret",
    "element": "feuer",
    "icon": "crown-of-thorns",
    "emoji": "🌺",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "plant"
    ],
    "hidden": true,
    "hint": "Eine riesige Dornenkrone aus tiefstem Rot.",
    "lore": "Umschlingt ganze Burgen mit feuerroten Dornen. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_45",
    "num": 81,
    "name": "Platin-Ginkgo",
    "world": "Pflanzen-Welt",
    "rarity": "secret",
    "element": "gold",
    "icon": "trophy",
    "emoji": "🌻",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "plant",
      "gold"
    ],
    "hidden": true,
    "hint": "Ein schimmerndes Fächerblatt aus reinem Edelmetall.",
    "lore": "Nur ein Blatt dieses Baums ist ein kleines Vermögen wert. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "pflanze_46",
    "num": 82,
    "name": "Astral-Fleischfresser",
    "world": "Pflanzen-Welt",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "venus-flytrap",
    "emoji": "🌿",
    "bg": [
      "#1e1b4b",
      "#cbd5e1"
    ],
    "tags": [
      "plant"
    ],
    "hidden": true,
    "hint": "Eine fleischfressende Pflanze zwischen den Sternen.",
    "lore": "Schnappt sich verirrte Kometen aus dem All. Aus der zweiten Welt ranken lebendige Wurzeln bis unter den Sammlertisch."
  },
  {
    "id": "pflanze_47",
    "num": 83,
    "name": "Ewige Urwald-Königin",
    "world": "Pflanzen-Welt",
    "rarity": "divine",
    "element": "natur",
    "icon": "queen-crown",
    "emoji": "🌿",
    "bg": [
      "#3b0764",
      "#fde047"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": true,
    "hint": "Die höchste Herrscherin der gesamten Pflanzen-Welt.",
    "lore": "Lässt verdorrte Welten mit einem Atemzug wieder blühen. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "pflanze_48",
    "num": 84,
    "name": "Yggdrasil der Weltenbaum",
    "world": "Pflanzen-Welt",
    "rarity": "divine",
    "element": "zeit",
    "icon": "world",
    "emoji": "🌿",
    "bg": [
      "#422006",
      "#fde047"
    ],
    "tags": [
      "plant",
      "tree"
    ],
    "hidden": true,
    "hint": "Der legendäre Baum, der Raum und Zeit zusammenhält.",
    "lore": "Verbindet alle sechs Welten durch neun geheime Wurzeln. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "pflanze_49",
    "num": 85,
    "name": "Kosmische Gurken-Blüte",
    "world": "Pflanzen-Welt",
    "rarity": "mythic",
    "element": "gold",
    "icon": "flower-emblem",
    "emoji": "🌻",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "plant",
      "gurke"
    ],
    "hidden": true,
    "hint": "Eine blühende Legende aus fernen Gärten.",
    "lore": "Die seltene Vorfahrin aller Spreewald-Wunder. Zwischen ihren Blättern flüstert der Wind von vergessenen Samen des Multiversums."
  },
  {
    "id": "uhr_käfer",
    "num": 86,
    "name": "Tick-Tack-Käfer",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "pocket-watch",
    "emoji": "🪲",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Ganz links unten auf Platz 7 dreht sein Uhrwerk die ersten Sekunden zurück. Er wartet darauf, dass Platz 8 den Riss erweitert."
  },
  {
    "id": "teleport_krake",
    "num": 87,
    "name": "Teleport-Krake",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "zeit",
    "icon": "kraken-tentacle",
    "emoji": "🐙",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "portal",
      "time"
    ],
    "hidden": false,
    "lore": "Auf Platz 8 in der unteren Reihe greifen seine Arme gleichzeitig nach links und rechts. So spannt er die Brücke über die letzte Zeile."
  },
  {
    "id": "nebel_eule",
    "num": 88,
    "name": "Nebel-Eule",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "owl",
    "emoji": "🦉",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Auf Platz 9 am Ende der unteren Reihe erkennt ihr Nachtblick die letzte Ziffer der Zeit. Wer 7, 8 und 9 zusammen liest, hört das Ticken."
  },
  {
    "id": "chrono_fuchs",
    "num": 89,
    "name": "Chrono-Fuchs",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "fox-head",
    "emoji": "🦊",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "time"
    ],
    "hidden": true,
    "hint": "Ein schlauer Fuchs, der durch Uhrenportale springt.",
    "lore": "Als dritte Welt spannt die Zeit ihren Bogen genau zwischen Pflanzen und Drachen. Platz 3 einer langen Reihe gehört dem Uhrwerk."
  },
  {
    "id": "astronaut_katze",
    "num": 90,
    "name": "Sternen-Katze",
    "world": "Teleport & Zeit",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "astronaut-helmet",
    "emoji": "🐱",
    "bg": [
      "#1e1b4b",
      "#cbd5e1"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": true,
    "hint": "Eine Katze im Raumanzug zwischen den Planeten.",
    "lore": "Schwebt durch Galaxien auf der Suche nach Glitzer-Fischen. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_meister_baum",
    "num": 91,
    "name": "Ewiger Bonsai",
    "world": "Teleport & Zeit",
    "rarity": "secret",
    "element": "zeit",
    "icon": "sands-of-time",
    "emoji": "🎋",
    "bg": [
      "#0f172a",
      "#94a3b8"
    ],
    "tags": [
      "time",
      "tree",
      "plant"
    ],
    "hidden": true,
    "hint": "Ein Bonsai-Baum, dessen Sanduhr rückwärts rieselt.",
    "lore": "Wächst rückwärts und blüht immer genau um Mitternacht. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_1",
    "num": 92,
    "name": "Mini-Beam-Pad",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "teleport",
    "emoji": "⏳",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Beamt dich vom Schulhof direkt an den Küchentisch. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_2",
    "num": 93,
    "name": "Riss-im-Spiegel",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "mirror-mirror",
    "emoji": "🌌",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Zeigt dein Spiegelbild von vor fünf Minuten. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_3",
    "num": 94,
    "name": "Sanduhr-Wichtel",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "hourglass",
    "emoji": "⏳",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Dreht die Zeit um, sobald ein Glas leer ist. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_4",
    "num": 95,
    "name": "Sternen-Kompass",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "compass",
    "emoji": "🌌",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Zeigt nie nach Norden, sondern immer zum nächsten Schatz. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_5",
    "num": 96,
    "name": "Wurmloch-Funke",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "spiral-bloom",
    "emoji": "⏳",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Kleiner Strudel, durch den verlorene Socken wandern. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "zeit_6",
    "num": 97,
    "name": "Kometen-Bote",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "feuer",
    "icon": "comet-spark",
    "emoji": "⏳",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Fliegt mit doppelter Schallgeschwindigkeit über den Himmel. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_7",
    "num": 98,
    "name": "Uhren-Gnom",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "clockwork",
    "emoji": "⏳",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Ölt heimlich alle Zahnräder des Universums. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_8",
    "num": 99,
    "name": "Mond-Springer",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "crescent-blade",
    "emoji": "🌌",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Hüpft mit einem Satz von Krater zu Krater. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_9",
    "num": 100,
    "name": "Dimensions-Schlüssel",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "gold",
    "icon": "boss-key",
    "emoji": "⏳",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "portal",
      "gold"
    ],
    "hidden": false,
    "lore": "Passt in Türen, die gar keine Wände haben. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_10",
    "num": 101,
    "name": "Blink-Chamäleon",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "chameleon-glyph",
    "emoji": "⏳",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Verschwindet und taucht zwei Meter weiter wieder auf. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_11",
    "num": 102,
    "name": "Kuckucks-Zeitreise",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "cuckoo-clock",
    "emoji": "⏳",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Ruft immer zur vollen Stunde ein anderes Jahrhundert aus. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "zeit_12",
    "num": 103,
    "name": "Schwerkraft-Ballon",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "planet-core",
    "emoji": "🌌",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Lässt schwere Dinge federleicht schweben. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_13",
    "num": 104,
    "name": "Sprung-Tor-Wächter",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "portal",
    "emoji": "⏳",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Kontrolliert jede Teleport-Fahrkarte. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_14",
    "num": 105,
    "name": "Zukunfts-Brille",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "binoculars",
    "emoji": "⏳",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Zeigt zehn Sekunden voraus, welche Karte kommt. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "zeit_15",
    "num": 106,
    "name": "Stoppuhr-Läufer",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "sturm",
    "icon": "stopwatch",
    "emoji": "⏳",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Friert die Sekunden ein, um Erster zu werden. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_16",
    "num": 107,
    "name": "Galaxie-Schnecke",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "snail",
    "emoji": "🌌",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Trägt einen ganzen Spiralnebel als Schneckenhaus. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_17",
    "num": 108,
    "name": "Echo-Kristall",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "crystal-cluster",
    "emoji": "🌌",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Wiederholt deine Worte noch eine Stunde später. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_18",
    "num": 109,
    "name": "Rückwärts-Pfeil",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "backward-time",
    "emoji": "⏳",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Fliegt zurück in den Köcher, nachdem er getroffen hat. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_19",
    "num": 110,
    "name": "Silber-Ufo",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "ufo",
    "emoji": "🌌",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Landet nachts heimlich auf dem Lieberoser Fußballplatz. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_20",
    "num": 111,
    "name": "Sternen-Fährmann",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "solar-time",
    "emoji": "🌌",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Rudert zwischen Mond und Mars hin und her. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_21",
    "num": 112,
    "name": "Blaues Magie-Portal",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "zeit",
    "icon": "magic-portal",
    "emoji": "⏳",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Verbindet die Schatzkammer mit dem Zauberwald. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_22",
    "num": 113,
    "name": "Zeit-Bomben-Wecker",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "feuer",
    "icon": "time-bomb",
    "emoji": "⏳",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Explodiert in drei Sekunden – oder schon gestern. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_23",
    "num": 114,
    "name": "Vortex-Falke",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "sturm",
    "icon": "vortex",
    "emoji": "⏳",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Stürzt aus einem Wirbelsturm direkt auf sein Ziel. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "zeit_24",
    "num": 115,
    "name": "Nebel-Turm-Uhr",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "zeit",
    "icon": "clock-tower",
    "emoji": "⏳",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "time"
    ],
    "hidden": false,
    "lore": "Schlägt 13 Uhr, wenn ein geheimes Pack erscheint. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_25",
    "num": 116,
    "name": "Prisma-Reisender",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "prism",
    "emoji": "🌌",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Teilt ein Portal in sieben bunte Farben auf. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_26",
    "num": 117,
    "name": "Meteor-Reiter",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "feuer",
    "icon": "burning-meteor",
    "emoji": "⏳",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Surft auf glühenden Weltraum-Felsen. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "zeit_27",
    "num": 118,
    "name": "Dimensionen-Schrank",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "zeit",
    "icon": "closed-doors",
    "emoji": "⏳",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Hinten im Schrank beginnt eine neue Welt. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_28",
    "num": 119,
    "name": "Quanten-Eichhörnchen",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "zeit",
    "icon": "squirrel",
    "emoji": "⏳",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Ist an zwei Bäumen gleichzeitig. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_29",
    "num": 120,
    "name": "Astral-Komet",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "evil-comet",
    "emoji": "🌌",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Hinterlässt einen Schweif aus blauem Glitzer. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_30",
    "num": 121,
    "name": "Sonnen-Kalender",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "gold",
    "icon": "aztec-calendar-sun",
    "emoji": "⏳",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "time",
      "gold"
    ],
    "hidden": false,
    "lore": "Bestimmt die Glückstage im ganzen Jahr. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_31",
    "num": 122,
    "name": "Raumzeit-Ritter",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "zeit",
    "icon": "orbital",
    "emoji": "⏳",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Rüstung aus gehärtetem Sternenlicht. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_32",
    "num": 123,
    "name": "Zeitschleifen-Kobold",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "gold",
    "icon": "extra-time",
    "emoji": "⏳",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "time",
      "gold"
    ],
    "hidden": false,
    "lore": "Öffnet ein und dasselbe Geschenk zweimal. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "zeit_33",
    "num": 124,
    "name": "Schwarzes-Loch-Katze",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "alarm-clock",
    "emoji": "🌌",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "portal"
    ],
    "hidden": true,
    "hint": "Eine Katze mit tiefer kosmischer Anziehungskraft.",
    "lore": "Schluckt doppelte Karten und schnurrt zufrieden. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_34",
    "num": 125,
    "name": "Chrono-Ritter-Lord",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "heavy-timer",
    "emoji": "⏳",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "time"
    ],
    "hidden": true,
    "hint": "Schwingt die Klinge der ewigen Zeit.",
    "lore": "Hält das Schwert zwischen Vergangenheit und Zukunft. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_35",
    "num": 126,
    "name": "Hyper-Portal-Ring",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "door-watcher",
    "emoji": "⏳",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Groß genug für ganze Drachenschwärme. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "zeit_36",
    "num": 127,
    "name": "Sternen-Explosion",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "exploding-planet",
    "emoji": "⏳",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Geburt eines völlig neuen Karten-Sets. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_37",
    "num": 128,
    "name": "Paradoxon-Zwillinge",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "gemini",
    "emoji": "⏳",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "time"
    ],
    "hidden": true,
    "hint": "Zwei identische Reisende aus verschiedenen Zeiten.",
    "lore": "Die eine kommt an, bevor die andere losfliegt. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_38",
    "num": 129,
    "name": "Eis-Kometen-Geist",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "crystal-eye",
    "emoji": "🌌",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Frostiger Besucher aus dem äußeren Gürtel. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "zeit_39",
    "num": 130,
    "name": "Dimensions-Drache",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "dragon-spiral",
    "emoji": "⏳",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "portal",
      "dragon"
    ],
    "hidden": true,
    "hint": "Ein Drache, der sich selbst durch Portale jagt.",
    "lore": "Sein Schweif verschwindet in einem Wurmloch. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_40",
    "num": 131,
    "name": "Uhrwerk-Phönix",
    "world": "Teleport & Zeit",
    "rarity": "mythic",
    "element": "gold",
    "icon": "gear-hammer",
    "emoji": "⏳",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "time",
      "gold"
    ],
    "hidden": false,
    "lore": "Besteht aus tausend goldenen Federn und Zahnrädern. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_41",
    "num": 132,
    "name": "Zeit-Krone",
    "world": "Teleport & Zeit",
    "rarity": "secret",
    "element": "gold",
    "icon": "alien-stare",
    "emoji": "⏳",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "time",
      "gold"
    ],
    "hidden": true,
    "hint": "Eine goldene Krone voller Sanduhren.",
    "lore": "Wer sie trägt, altert keine Sekunde. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "zeit_42",
    "num": 133,
    "name": "Unendlichkeits-Tor",
    "world": "Teleport & Zeit",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "infinity",
    "emoji": "🌌",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "portal"
    ],
    "hidden": true,
    "hint": "Ein gewaltiges Tor mit dem Zeichen der Unendlichkeit.",
    "lore": "Führt in jede nur denkbare Parallelwelt. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_43",
    "num": 134,
    "name": "Galaxie-Schöpfer-Hand",
    "world": "Teleport & Zeit",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "hand",
    "emoji": "🌌",
    "bg": [
      "#1e1b4b",
      "#cbd5e1"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": true,
    "hint": "Erschafft neue Planeten mit einem Fingerschnipp.",
    "lore": "Formt ganze Sonnensysteme aus Sternenstaub. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_44",
    "num": 135,
    "name": "Chronos der Zeit-Titan",
    "world": "Teleport & Zeit",
    "rarity": "divine",
    "element": "zeit",
    "icon": "player-time",
    "emoji": "⏳",
    "bg": [
      "#3b0764",
      "#fde047"
    ],
    "tags": [
      "time",
      "myth"
    ],
    "hidden": true,
    "hint": "Der höchste Titan aller Uhren und Zeitalter.",
    "lore": "Herr über jede Sekunde, Stunde und Epoche. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "zeit_45",
    "num": 136,
    "name": "Omega-Teleport-Gott",
    "world": "Teleport & Zeit",
    "rarity": "divine",
    "element": "kosmos",
    "icon": "orbital-rays",
    "emoji": "🌌",
    "bg": [
      "#422006",
      "#fde047"
    ],
    "tags": [
      "portal"
    ],
    "hidden": true,
    "hint": "Die mächtigste Teleport-Karte im gesamten Spiel.",
    "lore": "Ist überall gleichzeitig – am Tisch, im Hefter und im All. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "zeit_46",
    "num": 137,
    "name": "Welten-Sprung-Kristall",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "crystal-growth",
    "emoji": "⏳",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Speichert Koordinaten von sieben geheimen Inseln. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_47",
    "num": 138,
    "name": "Laser-Stern-Bote",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "sturm",
    "icon": "star-formation",
    "emoji": "⏳",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Bringt Nachrichten mit Lichtgeschwindigkeit. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "zeit_48",
    "num": 139,
    "name": "Mondlicht-Schlüssel",
    "world": "Teleport & Zeit",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "moon-bats",
    "emoji": "🌌",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "portal"
    ],
    "hidden": false,
    "lore": "Öffnet nur nachts das geheime Hefter-Fach. Wer genau hinhört, vernimmt zwischen den Sekunden das Knistern fremder Zeitalter."
  },
  {
    "id": "zeit_49",
    "num": 140,
    "name": "Raketen-Pinguin",
    "world": "Teleport & Zeit",
    "rarity": "rare",
    "element": "zeit",
    "icon": "rocket",
    "emoji": "⏳",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "kosmos"
    ],
    "hidden": false,
    "lore": "Startet direkt vom Nordpol in den Orbit. In der dritten Welt verschwimmen Gestern und Morgen zu schimmernden Portalen."
  },
  {
    "id": "portal_phönix",
    "num": 141,
    "name": "Portal-Phönix",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "3d-glasses",
    "emoji": "🐦‍🔥",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "portal",
      "dragon"
    ],
    "hidden": true,
    "hint": "Ein feuriger Vogel, der aus Sternenstaub schlüpft.",
    "lore": "Schlüpft aus brennenden Sternenstaub-Packs. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_1",
    "num": 142,
    "name": "Roter Feuer-Welpe",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "dragon-head",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Niest kleine Funken, wenn er kichert. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_2",
    "num": 143,
    "name": "Gesprenkeltes Drachen-Ei",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "gold",
    "icon": "cosmic-egg",
    "emoji": "🐲",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Wackelt schon verdächtig in der Schale. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_3",
    "num": 144,
    "name": "Smaragd-Wyvern",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "natur",
    "icon": "dragonfly",
    "emoji": "🐉",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Gleitflug über den Baumwipfeln des Zauberwalds. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "drache_4",
    "num": 145,
    "name": "Wasser-Seedrache",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "zeit",
    "icon": "sea-dragon",
    "emoji": "🐉",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Lässt hohe Wellen in der Bucht tanzen. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_5",
    "num": 146,
    "name": "Stachel-Schwanz-Drache",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "spiked-dragon-head",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Seine Schwanzspitze schlägt Funken wie Stahl. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_6",
    "num": 147,
    "name": "Drachen-Schuppen-Panzer",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "gold",
    "icon": "dorsal-scales",
    "emoji": "🐲",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Undurchdringlich für normale Bomben. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "drache_7",
    "num": 148,
    "name": "Rauch-Krähen-Lindwurm",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "campfire",
    "emoji": "🐉",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Vernebelt das ganze Tal mit weißem Dampf. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_8",
    "num": 149,
    "name": "Eis-Zahn-Drache",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "zeit",
    "icon": "ice-bolt",
    "emoji": "🐉",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Friert Wasserfälle im Sturzflug ein. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_9",
    "num": 150,
    "name": "Höhlen-Kralle",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "claw-slashes",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Hinterlässt tiefe Kratzer im Granit. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_10",
    "num": 151,
    "name": "Drachen-Flügel-Bote",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "sturm",
    "icon": "feathered-wing",
    "emoji": "🐉",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Liefert geheime Briefe über fünf Berge. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_11",
    "num": 152,
    "name": "Kleiner Gold-Drache",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "gold",
    "icon": "dragon-orb",
    "emoji": "🐲",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": false,
    "lore": "Sammelt am liebsten einzelne glänzende Münzen. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_12",
    "num": 153,
    "name": "Lava-Salamander",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "gecko",
    "emoji": "🐉",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Schläft am liebsten direkt am Vulkanrand. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_13",
    "num": 154,
    "name": "Donner-Echse",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "sturm",
    "icon": "dinosaur-rex",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Ihr Gebrüll klingt wie ein Gewitter. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_14",
    "num": 155,
    "name": "Wolken-Schlange",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "sturm",
    "icon": "alien-egg",
    "emoji": "🐉",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Schlängelt sich lautlos durch weiße Wolken. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_15",
    "num": 156,
    "name": "Schatten-Klaue",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "circle-claws",
    "emoji": "🐉",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Jagd erst, wenn alle Sterne scheinen. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "drache_16",
    "num": 157,
    "name": "Dino-Fossil-Drache",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "gold",
    "icon": "dinosaur-bones",
    "emoji": "🐲",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Aus grauer Vorzeit wieder erwacht. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_17",
    "num": 158,
    "name": "Drachen-Ei-Nest",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "egg-clutch",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Drei Eier glühen gemeinsam im warmen Sand. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_18",
    "num": 159,
    "name": "Kupfer-Flügel",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "gold",
    "icon": "curly-wing",
    "emoji": "🐲",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Glänzt rötlich in der Abendsonne. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "drache_19",
    "num": 160,
    "name": "Funken-Atem",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "ember-shot",
    "emoji": "🐉",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Kleiner Feuerstoß mit großem Knall. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_20",
    "num": 161,
    "name": "Riesen-Schuppen-Knacker",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "bestial-fangs",
    "emoji": "🐉",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Beißt selbst harte Goldkisten auf. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_21",
    "num": 162,
    "name": "Zwillings-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "feuer",
    "icon": "double-dragon",
    "emoji": "🐉",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Zwei Köpfe streiten darüber, wer zuerst speit. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_22",
    "num": 163,
    "name": "Drachen-Schiff-Rammbock",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "zeit",
    "icon": "drakkar-dragon",
    "emoji": "🐉",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Fährt mit knisternden Segeln über jedes Meer. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_23",
    "num": 164,
    "name": "Grüne Hydra",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "natur",
    "icon": "hydra",
    "emoji": "🐉",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "dragon",
      "myth"
    ],
    "hidden": false,
    "lore": "Für jeden abgeschlagenen Kopf wachsen zwei neue. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_24",
    "num": 165,
    "name": "Drachen-Atem-Inferno",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "feuer",
    "icon": "dragon-breath",
    "emoji": "🐉",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Verwandelt das Feld in ein Flammenmeer. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_25",
    "num": 166,
    "name": "Sturm-Schwingen-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "sturm",
    "icon": "angel-wings",
    "emoji": "🐉",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Jeder Flügelschlag erzeugt einen Wirbelwind. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_26",
    "num": 167,
    "name": "Kristall-Schuppen-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "alien-fire",
    "emoji": "🐉",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Bricht das Sonnenlicht in Regenbogenfarben. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_27",
    "num": 168,
    "name": "Smaragd-Drachenkugel",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "gold",
    "icon": "dragon-balls",
    "emoji": "🐲",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": false,
    "lore": "Sieben davon sollen jeden Wunsch erfüllen. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "drache_28",
    "num": 169,
    "name": "Knochen-Lindwurm",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "fanged-skull",
    "emoji": "🐉",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Bewacht den alten Drachen-Friedhof. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_29",
    "num": 170,
    "name": "Magma-Panzer-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "feuer",
    "icon": "volcano",
    "emoji": "🐉",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Aus seinem Rücken sprudelt echte Lava. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_30",
    "num": 171,
    "name": "Nordlicht-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "evil-wings",
    "emoji": "🐉",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Seine Flügel schimmern grün und violett. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "drache_31",
    "num": 172,
    "name": "Vulkan-Flamme",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "feuer",
    "icon": "inferno-bomb",
    "emoji": "🐉",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Glüht stärker als tausend Lagerfeuer. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_32",
    "num": 173,
    "name": "Gold-Hort-Wächter",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "gold",
    "icon": "dragon-shield",
    "emoji": "🐲",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": false,
    "lore": "Schläft auf einem Berg aus 10.000 Goldmünzen. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_33",
    "num": 174,
    "name": "Säbelzahn-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "feuer",
    "icon": "tiger",
    "emoji": "🐉",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Flink wie ein Tiger und stark wie ein Drache. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_34",
    "num": 175,
    "name": "Sternen-Wyvern",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "arrow-wings",
    "emoji": "🐉",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Jagt nachts durch das Milchstraßen-Tal. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_35",
    "num": 176,
    "name": "Eisen-Drache",
    "world": "Drachen-Reich",
    "rarity": "epic",
    "element": "gold",
    "icon": "metal-golem-head",
    "emoji": "🐲",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Sein Herz ist ein glühender Hochofen. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_36",
    "num": 177,
    "name": "Rubin-Drache",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "axe-swing",
    "emoji": "🐉",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Rot wie ein geschliffener Edelstein. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "drache_37",
    "num": 178,
    "name": "Diamant-Drache",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "gold",
    "icon": "cut-diamond",
    "emoji": "🐲",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Drache aus härtestem Diamant.",
    "lore": "Unzerstörbar und unbezahlbar. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_38",
    "num": 179,
    "name": "Kometen-Drache",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "bat-wing",
    "emoji": "🐉",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": true,
    "hint": "Kommt direkt von einem leuchtenden Schweifstern.",
    "lore": "Stürzt aus dem Weltall auf den Sammler-Tisch. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_39",
    "num": 180,
    "name": "Sieben-Köpfe-Hydra",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "natur",
    "icon": "snake",
    "emoji": "🐉",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "dragon",
      "myth"
    ],
    "hidden": false,
    "lore": "Sieben brüllende Köpfe bewachen den Sumpf. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "drache_40",
    "num": 181,
    "name": "Phönix-Drachen-Bastard",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "fire-ace",
    "emoji": "🐉",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Halb Feuervogel, halb fliegender Drache. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_41",
    "num": 182,
    "name": "Donnerkeil-Drache",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "sturm",
    "icon": "lightning-flame",
    "emoji": "🐉",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": true,
    "hint": "Seine Zunge ist ein reiner Hochspannungsblitz.",
    "lore": "Speit pure gelbe Elektrizität. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_42",
    "num": 183,
    "name": "Schatten-Nacht-Drache",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "moon",
    "emoji": "🐉",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": true,
    "hint": "Man hört nur das Rauschen seiner schwarzen Flügel.",
    "lore": "Unsichtbar vor einem sternenlosen Himmel. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "drache_43",
    "num": 184,
    "name": "Ur-Drache der Wälder",
    "world": "Drachen-Reich",
    "rarity": "mythic",
    "element": "natur",
    "icon": "evil-tree",
    "emoji": "🐉",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "dragon",
      "plant"
    ],
    "hidden": false,
    "lore": "Moos und Bäume wachsen direkt auf seinem Rücken. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_44",
    "num": 185,
    "name": "Goldener Kaiser-Drache",
    "world": "Drachen-Reich",
    "rarity": "secret",
    "element": "gold",
    "icon": "batwing-emblem",
    "emoji": "🐲",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": true,
    "hint": "Trägt eine Krone und beherrscht das Gold-Reich.",
    "lore": "Der reichste Sammler unter allen Drachen. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_45",
    "num": 186,
    "name": "Galaxie-Sternen-Drache",
    "world": "Drachen-Reich",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "galaxy",
    "emoji": "🐉",
    "bg": [
      "#1e1b4b",
      "#cbd5e1"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": true,
    "hint": "Sein Atem malt neue Sternbilder in den Himmel.",
    "lore": "Atmet keine Flammen, sondern funkelnde Sterne. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "drache_46",
    "num": 187,
    "name": "Blutmond-Drache",
    "world": "Drachen-Reich",
    "rarity": "secret",
    "element": "feuer",
    "icon": "big-egg",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#94a3b8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": true,
    "hint": "Schläft tief unter der Samurai-Arena.",
    "lore": "Erwacht nur, wenn der Mond blutrot leuchtet. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_47",
    "num": 188,
    "name": "Platin-Wyrm",
    "world": "Drachen-Reich",
    "rarity": "secret",
    "element": "gold",
    "icon": "diamond-hard",
    "emoji": "🐲",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": true,
    "hint": "Glänzt heller als jede andere Schuppe.",
    "lore": "Spiegelt jedes Licht wie ein polierter Tresor. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_48",
    "num": 189,
    "name": "Vortex-Zeit-Drache",
    "world": "Drachen-Reich",
    "rarity": "secret",
    "element": "zeit",
    "icon": "bird-claw",
    "emoji": "🐉",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "dragon",
      "time"
    ],
    "hidden": true,
    "hint": "Ein Drache aus den Tiefen der vierten Dimension.",
    "lore": "Fliegt gleichzeitig vorwärts und rückwärts durch die Zeit. Sandkörner rieseln rückwärts durch verborgene Risse."
  },
  {
    "id": "drache_49",
    "num": 190,
    "name": "Bahamut der Drachenkönig",
    "world": "Drachen-Reich",
    "rarity": "divine",
    "element": "gold",
    "icon": "crenel-crown",
    "emoji": "🐲",
    "bg": [
      "#022c22",
      "#34d399"
    ],
    "tags": [
      "dragon",
      "gold"
    ],
    "hidden": true,
    "hint": "Der allerhöchste König des Drachen-Reichs.",
    "lore": "Alle Drachen verneigen sich vor seinem goldenen Brüllen. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_50",
    "num": 191,
    "name": "Tiamat die Fünf-Farben-Königin",
    "world": "Drachen-Reich",
    "rarity": "divine",
    "element": "feuer",
    "icon": "flame-claws",
    "emoji": "🐉",
    "bg": [
      "#3b0764",
      "#fde047"
    ],
    "tags": [
      "dragon",
      "myth"
    ],
    "hidden": true,
    "hint": "Eine göttliche Drachenkönigin mit fünffacher Macht.",
    "lore": "Vereinigt Feuer, Eis, Sturm, Gift und Kosmos in einem Körper. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_51",
    "num": 192,
    "name": "Schwarzer Ur-Feuer-Drache",
    "world": "Drachen-Reich",
    "rarity": "divine",
    "element": "kosmos",
    "icon": "candle-flame",
    "emoji": "🐉",
    "bg": [
      "#422006",
      "#fde047"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": true,
    "hint": "Geboren aus einem explodierenden Stern.",
    "lore": "Die seltenste Drachen-Legende der gesamten Sammlung. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "drache_52",
    "num": 193,
    "name": "Lava-Ei-Schlüpfling",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "egg-pod",
    "emoji": "🐉",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Noch ganz klein, aber schon mächtig heiß. Ihre uralten Schuppen bewahren Erinnerungen an das erste Feuer der Schöpfung."
  },
  {
    "id": "drache_53",
    "num": 194,
    "name": "Glut-Schnapper",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "feuer",
    "icon": "fire-iris",
    "emoji": "🐉",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Knackt glühende Kohlen wie Nüsse. Hoch über der vierten Welt kreisen Drachen durch Aschewolken und Sternenstaub."
  },
  {
    "id": "drache_54",
    "num": 195,
    "name": "Wind-Gleiter",
    "world": "Drachen-Reich",
    "rarity": "rare",
    "element": "sturm",
    "icon": "kite",
    "emoji": "🐉",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "dragon"
    ],
    "hidden": false,
    "lore": "Nutzt jeden Aufwind bis in die Wolken. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "sturm_hirsch",
    "num": 196,
    "name": "Sturm-Hirsch",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "sturm",
    "icon": "stag-head",
    "emoji": "🦌",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Sein Geweih leuchtet hell vor jedem Gewitter. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "poseidon",
    "num": 197,
    "name": "Poseidon Herr der Meere",
    "world": "Mythologie",
    "rarity": "divine",
    "element": "zeit",
    "icon": "magic-trident",
    "emoji": "🏛️",
    "bg": [
      "#451a03",
      "#facc15"
    ],
    "tags": [
      "myth",
      "olymp"
    ],
    "hidden": true,
    "hint": "Bruder von Zeus und Hades – mit dem großen Meeres-Dreizack.",
    "lore": "Aus der fünften Welt der Mythologie blickt er auf Platz 5 zurück zu Fightzone, Wald, Zeit und Drachen – und voraus zum sechsten Schatz."
  },
  {
    "id": "myth_2",
    "num": 198,
    "name": "Pegasus das Flügelross",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "sturm",
    "icon": "pegasus",
    "emoji": "⚡",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Galoppiert über den Wolken des Olymp. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "myth_3",
    "num": 199,
    "name": "Medusa Schlangenblick",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "medusa-head",
    "emoji": "🏛️",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Schlangenhaare und ein gefährlicher Blick.",
    "lore": "Wer ihr direkt in die Augen blickt, erstarrt zu Stein. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_4",
    "num": 200,
    "name": "Minotaurus im Labyrinth",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "feuer",
    "icon": "minotaur",
    "emoji": "🏛️",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Bewacht den Irrgarten aus alten Steinmauern. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_5",
    "num": 201,
    "name": "Greif des Königs",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "gold",
    "icon": "griffin-symbol",
    "emoji": "🏺",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Halb Adler, halb Löwe – stolz und furchtlos. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "myth_6",
    "num": 202,
    "name": "Ägyptische Sphinx",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "gold",
    "icon": "egyptian-sphinx",
    "emoji": "🏺",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Stellt knifflige Rätsel mitten in der Wüste.",
    "lore": "Lässt nur den durch, der ihr Rätsel löst. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_7",
    "num": 203,
    "name": "Anubis der Schakal",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "anubis",
    "emoji": "🏛️",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Wiegt jedes gute Herz mit einer goldenen Feder ab. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_8",
    "num": 204,
    "name": "Zyklop Einauge",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "feuer",
    "icon": "cyclops",
    "emoji": "🏛️",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Schmiedet riesige Donnerkeile in seiner Höhle. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "myth_9",
    "num": 205,
    "name": "Zentaur Bogenschütze",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "natur",
    "icon": "centaur",
    "emoji": "🏛️",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Treffsicher im vollen Galopp durch den Wald. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_10",
    "num": 206,
    "name": "Kraken aus der Tiefe",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "squid",
    "emoji": "🏛️",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Meeresungeheuer aus tausend Metern Tiefe.",
    "lore": "Seine acht Arme ziehen ganze Schiffe hinab. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_11",
    "num": 207,
    "name": "Donnergott Thor",
    "world": "Mythologie",
    "rarity": "divine",
    "element": "sturm",
    "icon": "thor-hammer",
    "emoji": "⚡",
    "bg": [
      "#3b0764",
      "#fde047"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Schwingt den mächtigsten Kriegshammer des Nordens.",
    "lore": "Sein Hammer kehrt nach jedem Wurf in die Hand zurück. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "myth_12",
    "num": 208,
    "name": "Odin der Allvater",
    "world": "Mythologie",
    "rarity": "divine",
    "element": "kosmos",
    "icon": "viking-helmet",
    "emoji": "🏛️",
    "bg": [
      "#422006",
      "#fde047"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Nordischer Göttervater mit Raben auf den Schultern.",
    "lore": "Zwei kluge Raben berichten ihm aus jeder Welt. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_13",
    "num": 209,
    "name": "Valküre Himmelsreiterin",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "sturm",
    "icon": "acid-shield",
    "emoji": "⚡",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Führt die tapfersten Helden in die goldene Halle. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_14",
    "num": 210,
    "name": "Fenrir der Riesenwolf",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "wolf-head",
    "emoji": "🏛️",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "So riesig, dass seine Kiefer Himmel und Erde berühren. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "myth_15",
    "num": 211,
    "name": "Zerberus Drei-Kopf-Hund",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "feuer",
    "icon": "hound",
    "emoji": "🏛️",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Bewacht das Tor der Unterwelt gleich mit drei Schnauzen. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_16",
    "num": 212,
    "name": "Athena Göttin der Weisheit",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "gold",
    "icon": "spartan-helmet",
    "emoji": "🏺",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (GOLD).",
    "lore": "Immer mit einer Eule und dem goldenen Schild dabei. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_17",
    "num": 213,
    "name": "Apollo Sonnenwagen",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "feuer",
    "icon": "sun",
    "emoji": "🏛️",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (FEUER).",
    "lore": "Zieht jeden Morgen die leuchtende Sonne über den Himmel. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "myth_18",
    "num": 214,
    "name": "Ra der Sonnengott",
    "world": "Mythologie",
    "rarity": "secret",
    "element": "gold",
    "icon": "sun-radiations",
    "emoji": "🏺",
    "bg": [
      "#1e1b4b",
      "#cbd5e1"
    ],
    "tags": [
      "myth",
      "gold"
    ],
    "hidden": true,
    "hint": "Herrscher über das alte Sonnenreich am Nil.",
    "lore": "Trägt die glühende Sonnenscheibe auf dem Kopf. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_19",
    "num": 215,
    "name": "Bastet Katzen-Göttin",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "gold",
    "icon": "cat",
    "emoji": "🏺",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (GOLD).",
    "lore": "Beschützt alle Hauskatzen und Sammler-Hefte. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_20",
    "num": 216,
    "name": "Horus Falkenauge",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "sturm",
    "icon": "horus",
    "emoji": "⚡",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (STURM).",
    "lore": "Sein Auge sieht jede noch so winzige Geheimkarte. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "myth_21",
    "num": 217,
    "name": "Einhorn der Quelle",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "natur",
    "icon": "unicorn",
    "emoji": "🏛️",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (NATUR).",
    "lore": "Reinigt klares Wasser mit seinem Horn. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_22",
    "num": 218,
    "name": "Meerjungfrau-Lied",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "zeit",
    "icon": "mermaid",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Singt im Korallenriff geheimnisvolle Melodien. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_23",
    "num": 219,
    "name": "Sensenmann des Schattens",
    "world": "Mythologie",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "grim-reaper",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#94a3b8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Trägt eine lange Sense unter dem dunklen Umhang.",
    "lore": "Erscheint leise, wenn eine Kiste komplett geleert ist. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "myth_24",
    "num": 220,
    "name": "Eis-Riese Jötunn",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "zeit",
    "icon": "ice-golem",
    "emoji": "🏛️",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (ZEIT).",
    "lore": "Bringt Frost und Schnee über die Gipfel. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_25",
    "num": 221,
    "name": "Feuer-Dämon Surtur",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "diablo-skull",
    "emoji": "🏛️",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Der große Feuerriese aus dem Reich Muspelheim.",
    "lore": "Sein Flammenschwert leuchtet heller als ein Vulkan. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_26",
    "num": 222,
    "name": "Engel der Morgenröte",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "gold",
    "icon": "angel-outfit",
    "emoji": "🏺",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (GOLD).",
    "lore": "Schützt deine wertvollsten Karten vor Verlust. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "myth_27",
    "num": 223,
    "name": "Steinerner Golem",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "natur",
    "icon": "stone-block",
    "emoji": "🏛️",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Aus Lehm und alten Runen zum Leben erweckt. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_28",
    "num": 224,
    "name": "Wald-Satyr mit Flöte",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "natur",
    "icon": "pan-flute",
    "emoji": "🏛️",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Spielt fröhliche Lieder für die Bäume. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_29",
    "num": 225,
    "name": "Harpyie Sturmwind",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "sturm",
    "icon": "harpy",
    "emoji": "⚡",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Stibitzt gerne unbewachte Goldmünzen. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "myth_30",
    "num": 226,
    "name": "Sirenen-Muschel",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "zeit",
    "icon": "music-spell",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Klingt nach weitem Ozean und Abenteuern. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_31",
    "num": 227,
    "name": "Nixe vom Mühlenteich",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "natur",
    "icon": "water-drop",
    "emoji": "🏛️",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Schaut neugierig aus den Seerosen hervor. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_32",
    "num": 228,
    "name": "Kobold-Schmied Loki",
    "world": "Mythologie",
    "rarity": "secret",
    "element": "feuer",
    "icon": "jester-hat",
    "emoji": "🏛️",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Der berühmte Gestaltwandler und Streichespieler.",
    "lore": "Stellt jeder Karte heimlich ein Bein – oder hilft ihr. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "myth_33",
    "num": 229,
    "name": "Valkyren-Schild",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "gold",
    "icon": "shield-reflect",
    "emoji": "🏺",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Mit silbernen Runen verziert. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_34",
    "num": 230,
    "name": "Spartaner-Helm",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "feuer",
    "icon": "spartan",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Roter Helmbusch für echte Kämpfer. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_35",
    "num": 231,
    "name": "Trojanisches Holzpferd",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "natur",
    "icon": "trojan-horse",
    "emoji": "🏛️",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (NATUR).",
    "lore": "Von außen ein Geschenk – innen stecken fünf Helden. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "myth_36",
    "num": 232,
    "name": "Pandoras Geheim-Büchse",
    "world": "Mythologie",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "chest",
    "emoji": "🏛️",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Eine kleine Truhe voller Überraschungen.",
    "lore": "Vorsicht: Einmal geöffnet, fliegen alle Wunder heraus. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_37",
    "num": 233,
    "name": "Medusas Spiegelschild",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "gold",
    "icon": "alien-skull",
    "emoji": "🏺",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Lenkt jeden Versteinerungsblick einfach ab. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_38",
    "num": 234,
    "name": "Ikarus Sonnen-Flügel",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "feuer",
    "icon": "sunbeams",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Nicht zu nah an die Sonne fliegen. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "myth_39",
    "num": 235,
    "name": "Achilles Fersen-Blitz",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "sturm",
    "icon": "lightning-saber",
    "emoji": "⚡",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (STURM).",
    "lore": "Unverwundbar – bis auf eine winzige Stelle. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_40",
    "num": 236,
    "name": "Hermes Flügel-Schuhe",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "zeit",
    "icon": "american-football-helmet",
    "emoji": "🏛️",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (ZEIT).",
    "lore": "Überbringt Botschaften schneller als der Wind. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_41",
    "num": 237,
    "name": "Herkules Löwen-Mut",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "gold",
    "icon": "lion",
    "emoji": "🏺",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (GOLD).",
    "lore": "Meistert gleich zwölf unmögliche Aufgaben. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "myth_42",
    "num": 238,
    "name": "Nessie vom tiefen See",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "natur",
    "icon": "waves",
    "emoji": "🏛️",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (NATUR).",
    "lore": "Taucht nur auf, wenn niemand eine Kamera bereithält. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_43",
    "num": 239,
    "name": "Yeti Schneemensch",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "zeit",
    "icon": "sasquatch",
    "emoji": "🏛️",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Hinterlässt riesige Fußspuren im Pulverschnee. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_44",
    "num": 240,
    "name": "Werwolf im Vollmond",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "werewolf",
    "emoji": "🏛️",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (KOSMOS).",
    "lore": "Heult dem Nachthimmel entgegen. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "myth_45",
    "num": 241,
    "name": "Vampir-Graf",
    "world": "Mythologie",
    "rarity": "epic",
    "element": "feuer",
    "icon": "vampire-dracula",
    "emoji": "🏛️",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (FEUER).",
    "lore": "Trinkt am liebsten roten Traubensaft. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_46",
    "num": 242,
    "name": "Geister-Pirat",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "pirate-skull",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Sucht bis heute nach seiner vergrabenen Kiste. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_47",
    "num": 243,
    "name": "Pharao Tutanchamun",
    "world": "Mythologie",
    "rarity": "secret",
    "element": "gold",
    "icon": "ankh",
    "emoji": "🏺",
    "bg": [
      "#0f172a",
      "#94a3b8"
    ],
    "tags": [
      "myth",
      "gold"
    ],
    "hidden": true,
    "hint": "Der goldene Pharao unter den Pyramiden.",
    "lore": "Seine goldene Maske strahlt tausend Jahre lang. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "myth_48",
    "num": 244,
    "name": "Leviathan Weltenschlange",
    "world": "Mythologie",
    "rarity": "divine",
    "element": "zeit",
    "icon": "sea-serpent",
    "emoji": "🏛️",
    "bg": [
      "#422006",
      "#fde047"
    ],
    "tags": [
      "myth",
      "dragon"
    ],
    "hidden": true,
    "hint": "Das riesigste Meereswesen aller alten Sagen.",
    "lore": "Umschlingt alle Ozeane der Welt von Pol zu Pol. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_49",
    "num": 245,
    "name": "Atlas der Himmelsträger",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "sturm",
    "icon": "atlas",
    "emoji": "⚡",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (STURM).",
    "lore": "Trägt das gesamte Himmelsgewölbe auf den Schultern. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_50",
    "num": 246,
    "name": "Banshee Nebelschrei",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "screaming",
    "emoji": "🏛️",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Kündigt seltene Funde mit einem Schrei an. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "myth_51",
    "num": 247,
    "name": "Dryade Baumgeist",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "natur",
    "icon": "elf-ear",
    "emoji": "🏛️",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "myth",
      "plant"
    ],
    "hidden": false,
    "lore": "Lebt mitten in der Rinde alter Eichen. Jede alte Sage erzählt ein weiteres Bruchstück derselben großen Geschichte."
  },
  {
    "id": "myth_52",
    "num": 248,
    "name": "Feuer-Salamander-Geist",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "feuer",
    "icon": "flame-tunnel",
    "emoji": "🏛️",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": false,
    "lore": "Tanzt fröhlich mitten in glühender Asche. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "myth_53",
    "num": 249,
    "name": "Skarabäus Glückskäfer",
    "world": "Mythologie",
    "rarity": "rare",
    "element": "gold",
    "icon": "scarab-beetle",
    "emoji": "🏺",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "myth",
      "gold"
    ],
    "hidden": false,
    "lore": "Wälzt eine goldene Kugel vor sich her. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "myth_54",
    "num": 250,
    "name": "Heimdall Brückenwächter",
    "world": "Mythologie",
    "rarity": "mythic",
    "element": "sturm",
    "icon": "american-shield",
    "emoji": "⚡",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "myth"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Mythologie (STURM).",
    "lore": "Wacht am Ende der Regenbogenbrücke Bifröst. Aus der fünften Welt blicken Götter und Fabelwesen über die Grenzen der Karten hinweg."
  },
  {
    "id": "funken_fuchs",
    "num": 251,
    "name": "Funken-Fuchs",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "feuer",
    "icon": "fox-tail",
    "emoji": "🦊",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "treasure"
    ],
    "hidden": false,
    "lore": "Oben links auf Platz 1 setzt seine brennende Pfote die erste Glutspur. Seine Fährte zieht schräg hinab zur Mitte."
  },
  {
    "id": "münz_kröte",
    "num": 252,
    "name": "Münz-Kröte",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "frog",
    "emoji": "🐸",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Auf Platz 8 unter dem Zentrum schluckt sie den fallenden Goldtaler mit tiefem Quaken. Die mittlere Säule 2–5–8 klingt wie ein Tresor."
  },
  {
    "id": "schatz_mimik",
    "num": 253,
    "name": "Gold-Truhen-Mimik",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "gold",
    "icon": "3d-hammer",
    "emoji": "🧰",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Sieht aus wie eine Schatztruhe, schnappt aber freundlich zurück!",
    "lore": "Sieht aus wie eine Gold-Box, schnappt aber freundlich zurück. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_1",
    "num": 254,
    "name": "Kleiner Münzbeutel",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "coins",
    "emoji": "🪙",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Klimpert fröhlich bei jedem Schritt. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_2",
    "num": 255,
    "name": "Silber-Taler-Stapel",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "coins-pile",
    "emoji": "🪙",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Glänzt frisch poliert auf dem Tisch. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_3",
    "num": 256,
    "name": "Heil-Trank Fläschchen",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "feuer",
    "icon": "potion-ball",
    "emoji": "💎",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "alchemy"
    ],
    "hidden": false,
    "lore": "Leuchtet erdbeerrot und füllt Energie auf. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_4",
    "num": 257,
    "name": "Blauer Mana-Trank",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "zeit",
    "icon": "bubbling-flask",
    "emoji": "💎",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "alchemy"
    ],
    "hidden": false,
    "lore": "Sprudelt wie blaue Limonade. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_5",
    "num": 258,
    "name": "Grüner Glücks-Trank",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "natur",
    "icon": "cauldron",
    "emoji": "💎",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "alchemy"
    ],
    "hidden": false,
    "lore": "Verbessert das Händchen beim Pack-Ziehen. Grünes Leben pulsiert durch das Multiversum."
  },
  {
    "id": "schatz_6",
    "num": 259,
    "name": "Rubin-Ring",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "feuer",
    "icon": "diamond-ring",
    "emoji": "💎",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Ein roter Stein in massivem Gold. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_7",
    "num": 260,
    "name": "Smaragd-Amulett",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "natur",
    "icon": "double-necklace",
    "emoji": "💎",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Funkelt geheimnisvoll unter der Lampe. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_8",
    "num": 261,
    "name": "Diamant-Schliff",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "diamonds",
    "emoji": "💎",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Wirft hundert bunte Lichtpunkte an die Decke. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "schatz_9",
    "num": 262,
    "name": "Alte Schatz-Karte",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "scroll-unfurled",
    "emoji": "🪙",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Ein großes rotes X markiert das Versteck. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_10",
    "num": 263,
    "name": "Zauber-Stab der Funken",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "sturm",
    "icon": "crystal-wand",
    "emoji": "💎",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "magic"
    ],
    "hidden": false,
    "lore": "Versprüht kleine Sternen-Funken beim Schwingen. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_11",
    "num": 264,
    "name": "Runen-Stein Fehu",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "rune-stone",
    "emoji": "🪙",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "rune",
      "gold"
    ],
    "hidden": false,
    "lore": "Das alte Zeichen für Reichtum und Gold. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_12",
    "num": 265,
    "name": "Verzaubertes Lesezeichen",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "zeit",
    "icon": "bookmark",
    "emoji": "💎",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "book"
    ],
    "hidden": false,
    "lore": "Merkt sich sofort deine Lieblingsseite im Hefter. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_13",
    "num": 266,
    "name": "Gold-Kelch",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "chalice-drops",
    "emoji": "🪙",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Randvoll mit funkelnden Juwelen. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_14",
    "num": 267,
    "name": "Magischer Bücher-Turm",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "book-pile",
    "emoji": "💎",
    "bg": [
      "#3f2e18",
      "#eab308"
    ],
    "tags": [
      "book"
    ],
    "hidden": false,
    "lore": "Jedes Buch enthält eine geheime Kartenliste. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "schatz_15",
    "num": 268,
    "name": "Schmiede-Amboss",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "feuer",
    "icon": "anvil",
    "emoji": "💎",
    "bg": [
      "#14532d",
      "#22c55e"
    ],
    "tags": [
      "craft"
    ],
    "hidden": false,
    "lore": "Hier bekommen Karten ihren Goldrand. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_16",
    "num": 269,
    "name": "Spitzhacke des Bergmanns",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "gold",
    "icon": "mining",
    "emoji": "🪙",
    "bg": [
      "#1e3a8a",
      "#60a5fa"
    ],
    "tags": [
      "gold"
    ],
    "hidden": false,
    "lore": "Schlägt Edelsteine direkt aus dem Fels. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_17",
    "num": 270,
    "name": "Kristall-Kugel",
    "world": "Schatzkammer",
    "rarity": "rare",
    "element": "kosmos",
    "icon": "crystal-ball",
    "emoji": "💎",
    "bg": [
      "#0f172a",
      "#38bdf8"
    ],
    "tags": [
      "magic"
    ],
    "hidden": false,
    "lore": "Zeigt dir, welcher Bot gerade gute Preise zahlt. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "schatz_18",
    "num": 271,
    "name": "Silber-Schlüsselbund",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "keyring",
    "emoji": "💎",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "treasure"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (ZEIT).",
    "lore": "Öffnet jede normale Vorhängeschloss-Box. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_19",
    "num": 272,
    "name": "Alchemie-Kessel",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "natur",
    "icon": "boiling-bubbles",
    "emoji": "💎",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "alchemy"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (NATUR).",
    "lore": "Darin brodeln drei geheime Zutaten. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_20",
    "num": 273,
    "name": "Glücks-Würfel",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "gold",
    "icon": "dice-six-faces-six",
    "emoji": "🪙",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Zeigt fast immer eine Sechs. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_21",
    "num": 274,
    "name": "Goldener Kompass",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "gold",
    "icon": "gold-bar",
    "emoji": "🪙",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Führt dich direkt zum nächsten Geheimfach. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_22",
    "num": 275,
    "name": "Magischer Federkiel",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "zeit",
    "icon": "quill-ink",
    "emoji": "💎",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "book"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (ZEIT).",
    "lore": "Schreibt von selbst die Namen neuer Karten auf. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_23",
    "num": 276,
    "name": "Blitz-Batterie",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "sturm",
    "icon": "battery-100",
    "emoji": "💎",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "gadget"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (STURM).",
    "lore": "Lädt jede Power-Up-Maschine blitzschnell auf. Elektrische Blitze springen zwischen den Karten über."
  },
  {
    "id": "schatz_24",
    "num": 277,
    "name": "Karos-Diamant-Ass",
    "world": "Schatzkammer",
    "rarity": "secret",
    "element": "gold",
    "icon": "card-ace-diamonds",
    "emoji": "🪙",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Eine besonders seltene Secret-Karte aus Schatzkammer.",
    "lore": "Eine klassische Glückskarte aus dem Spielzimmer. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_25",
    "num": 278,
    "name": "Saphir-Krone",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "zeit",
    "icon": "tiara",
    "emoji": "💎",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (ZEIT).",
    "lore": "Kühlt die Gedanken beim Handeln auf dem Markt. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_26",
    "num": 279,
    "name": "Gold-Barren-Tresor",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "gold",
    "icon": "big-diamond-ring",
    "emoji": "🪙",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Schwerer als ein ganzes Regal voller Steine. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_27",
    "num": 280,
    "name": "Brennendes Zauberbuch",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "feuer",
    "icon": "burning-book",
    "emoji": "💎",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "book"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (FEUER).",
    "lore": "Seine Seiten schlagen sich von allein um. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_28",
    "num": 281,
    "name": "Sturm-Foliant",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "sturm",
    "icon": "book-storm",
    "emoji": "💎",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "book"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (STURM).",
    "lore": "Knistert vor lauter gespeicherten Blitzen. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_29",
    "num": 282,
    "name": "Vogel-Zepter",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "gold",
    "icon": "bird-scepter",
    "emoji": "🪙",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Zeichen eines echten Basar-Händlers. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_30",
    "num": 283,
    "name": "Doppel-Ring-Sphäre",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "double-ringed-orb",
    "emoji": "💎",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "magic"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (KOSMOS).",
    "lore": "Hält seltene Holo-Energie im Gleichgewicht. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_31",
    "num": 284,
    "name": "Fliegende Gold-Münze",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "gold",
    "icon": "gold-mine",
    "emoji": "🪙",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Verdoppelt ihren Wert im richtigen Moment. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_32",
    "num": 285,
    "name": "Alchemisten-Waage",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "gold",
    "icon": "scales",
    "emoji": "🪙",
    "bg": [
      "#065f46",
      "#34d399"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Misst jeden fairen Tausch aufs Gramm genau. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_33",
    "num": 286,
    "name": "Regenbogen-Prisma-Juwel",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "gems",
    "emoji": "💎",
    "bg": [
      "#1e1b4b",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (KOSMOS).",
    "lore": "Leuchtet in allen fünf Seltenheitsfarben. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_34",
    "num": 287,
    "name": "Königliche Schatzkiste",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "gold",
    "icon": "open-treasure-chest",
    "emoji": "🪙",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Randvoll mit alten Münzen und Perlen. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_35",
    "num": 288,
    "name": "Kometen-Schmiedehammer",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "feuer",
    "icon": "warhammer",
    "emoji": "💎",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "craft"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (FEUER).",
    "lore": "Schmiedet Waffen aus Sterneneisen. Heiße Funken verbinden diese Welt mit fernen Sternen."
  },
  {
    "id": "schatz_36",
    "num": 289,
    "name": "Stein der Weisen",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "feuer",
    "icon": "black-book",
    "emoji": "💎",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "alchemy",
      "gold"
    ],
    "hidden": true,
    "hint": "Das berühmteste Geheimnis aller Alchemisten!",
    "lore": "Verwandelt einfache Steine in funkelndes Gold. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_37",
    "num": 290,
    "name": "Endlos-Sparschwein",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "gold",
    "icon": "piggy-bank",
    "emoji": "🪙",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Es passt immer noch eine Münze mehr hinein. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_38",
    "num": 291,
    "name": "Diamant-Herz-Relikt",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "gold",
    "icon": "crowned-heart",
    "emoji": "🪙",
    "bg": [
      "#78350f",
      "#fbbf24"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Schenkt der ganzen Vitrine neue Energie. Goldener Schimmer zeigt denen den Weg, die aufmerksam lesen."
  },
  {
    "id": "schatz_39",
    "num": 292,
    "name": "Schatten-Magie-Buch",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "spell-book",
    "emoji": "💎",
    "bg": [
      "#7f1d1d",
      "#ef4444"
    ],
    "tags": [
      "book"
    ],
    "hidden": true,
    "hint": "Ein schwarzes Zauberbuch voller geheimer Runen.",
    "lore": "Nur bei Vollmond lesbar. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_40",
    "num": 293,
    "name": "Gold-Golem Koloss",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "gold",
    "icon": "robot-golem",
    "emoji": "🪙",
    "bg": [
      "#881337",
      "#fb7185"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (GOLD).",
    "lore": "Ein wandelnder Tresor auf zwei Beinen. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_41",
    "num": 294,
    "name": "Glitzer-Holo-Zauberstab",
    "world": "Schatzkammer",
    "rarity": "mythic",
    "element": "kosmos",
    "icon": "sparkles",
    "emoji": "💎",
    "bg": [
      "#0c4a6e",
      "#f43f5e"
    ],
    "tags": [
      "magic"
    ],
    "hidden": true,
    "hint": "Ein Geheimnis aus Schatzkammer (KOSMOS).",
    "lore": "Verzaubert jede Karte mit Regenbogen-Glanz. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "schatz_42",
    "num": 295,
    "name": "Krone der Fünf Farben",
    "world": "Schatzkammer",
    "rarity": "secret",
    "element": "gold",
    "icon": "book-aura",
    "emoji": "🪙",
    "bg": [
      "#0f172a",
      "#94a3b8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Eine majestätische Krone über alle Seltenheiten.",
    "lore": "Vereint Selten, Episch, Mythisch, Secret und Divine. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_43",
    "num": 296,
    "name": "Ewiger Tresor-Schlüssel",
    "world": "Schatzkammer",
    "rarity": "secret",
    "element": "zeit",
    "icon": "skeleton-key",
    "emoji": "💎",
    "bg": [
      "#090d16",
      "#e2e8f0"
    ],
    "tags": [
      "gold",
      "portal"
    ],
    "hidden": true,
    "hint": "Schließt jede verschlossene Tür der Sammlung auf.",
    "lore": "Öffnet das geheime Fach im Sammelhefter. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_44",
    "num": 297,
    "name": "Kosmischer Wunsch-Kelch",
    "world": "Schatzkammer",
    "rarity": "secret",
    "element": "kosmos",
    "icon": "star-swirl",
    "emoji": "💎",
    "bg": [
      "#18181b",
      "#38bdf8"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Ein Kelch gefüllt mit flüssigem Sternenlicht.",
    "lore": "Ein Schluck bringt pures Sammler-Glück. Sternenstaub markiert den Pfad zwischen sechs Welten."
  },
  {
    "id": "schatz_45",
    "num": 298,
    "name": "Der Große Gold-Schatz",
    "world": "Schatzkammer",
    "rarity": "divine",
    "element": "gold",
    "icon": "book-cover",
    "emoji": "🪙",
    "bg": [
      "#022c22",
      "#34d399"
    ],
    "tags": [
      "gold"
    ],
    "hidden": true,
    "hint": "Die größte, glänzendste Schatzkiste der Welt.",
    "lore": "Das ultimative Ziel jedes Händlers und Sammlers. Tief in der sechsten Welt liegen Runen, Tränke und Schlüssel aus allen Zeitaltern verborgen."
  },
  {
    "id": "schatz_46",
    "num": 299,
    "name": "Göttliches All-Buch",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "kosmos",
    "icon": "bookmarklet",
    "emoji": "💎",
    "bg": [
      "#7c2d12",
      "#fb923c"
    ],
    "tags": [
      "book"
    ],
    "hidden": true,
    "hint": "Das heilige Sammelbuch aller sechs Welten.",
    "lore": "Kennt alle 300 Karten auswendig. Gold glänzt hier nicht nur für Münzen – manche Relikte bewahren Geheimnisse für Auserwählte."
  },
  {
    "id": "schatz_47",
    "num": 300,
    "name": "Smaragd-Krone des Glücks",
    "world": "Schatzkammer",
    "rarity": "epic",
    "element": "natur",
    "icon": "deshret-red-crown",
    "emoji": "💎",
    "bg": [
      "#312e81",
      "#a855f7"
    ],
    "tags": [
      "gold",
      "plant"
    ],
    "hidden": true,
    "hint": "Grünes Glück vereint mit höchstem Gold.",
    "lore": "Multipliziert das Glück bei jeder neuen Gold-Box. Grünes Leben pulsiert durch das Multiversum."
  }
];
