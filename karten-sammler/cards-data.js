/**
 * 📚 cards-data.js – Alle 300 Sammelkarten aus 6 Welten (#001–#300)
 * Mit Vorschau-Karten (hidden: false), Geheimkarten (hidden: true) und einer 300-teiligen Multiversum-Saga.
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
    "lore": "Noch ehe ein einziger Gott erwachte, lag dieses goldene Korn ganz allein auf Platz 5 in der Dunkelheit. Duldet es keine andere Karte neben sich auf dem Tisch, spricht der wahre Ursprung."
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
    "lore": "Als der Große Popcorn-Knall verhallte, sprang sie auf Platz 1 als erste Jägerin durch den jungen Staub. Ihre gelben Augen blicken starr nach rechts auf den flinken Ausreißer der obersten Reihe."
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
    "lore": "Zwischen scharfen Krallen links und rettendem Grün rechts flitzt sie auf Platz 2 über die Trümmer der Urwelt. Sie stahl Malakor den winzigen Uhrzeiger, damit Sekunden überhaupt ticken konnten."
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
    "lore": "Ganz rechts oben auf Platz 3 schnitt ihr saftiger Spreewald-Sprint den allerersten Riss in die Nachbarwelten. Wer die wilde Jagd von 1 bis 3 hintereinander liest, hört das Knistern der jungen Portale."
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
    "lore": "Oben in der Mitte auf Platz 2 lässt er eine geprägte Münze der Saat-Architekten senkrecht in den Schacht fallen. Jedes Goldstück war einst ein winziger Speicher für gerettetes Sonnenlicht."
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
    "lore": "Auf Platz 5 lauscht ihr Ultraschall dem fallenden Taler mitten durch das dunkle Echo der Gewölbe. Im Schatten erkennt sie jede falsche Bleimünze, die Malakor unter die Schätze mischte."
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
    "lore": "Sein Tänzeln schlägt funkelnde Haken, an denen die graue Erstarrung des Feindes einfach abprallt. Wo schnelle Füße lachen, verliert selbst die tiefste Schattenkälte ihre Macht."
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
    "lore": "Unten rechts auf Platz 9 schmiedet er aus schräger Glut die Waffen gegen Malakors Ascheheer. Wer die Flammenspur von 1 über 5 bis 9 verfolgt, spürt den Schwur des Feuers."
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
    "lore": "Mit neunzehn Jahren lenkte er einen geschwungenen Sternenschuss genau durch die Wolkenlücke über der Arena. Die Saat-Architekten hatten schon auf seinen Freistoß gewartet."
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
    "hint": "Geboren in den allerersten Funken des Großen Knalls.",
    "lore": "Aus der ersten weißen Glut des zerplatzten Ur-Korns schlüpfte dieser feurige Wächter hervor. Sein Brüllen schmilzt jedes Bleisiegel, das eine Karte stumm machen will."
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
    "hint": "Göttlicher Blitz aus den höchsten Wolken der Fightzone.",
    "lore": "Voller Stolz stieg der Donnerer in die Arena herab, bis er unter den Wolken versengte Maisspreu älter als der Olymp fand. Seit jenem Tag weiß auch der Himmel, wer wirklich zuerst da war."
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
    "hint": "Herrscht dort, wo vergessene Splitter aus der Tiefe glimmen.",
    "lore": "In der Unterwelt sammelte er graue Splitter von Malakors Siegel, ohne zu ahnen, wem sie gehörten. Erst das glühende Gelb der jungen Erde zwang selbst den Schattenherrn zum Staunen."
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
    "hint": "Verborgener Herrscher der Spreewald-Arena in strahlendem Gold.",
    "lore": "Als alle Türme zerbrachen, schmiedeten die Baumeister aus goldener Spreewald-Kraft eine strahlende Krone für ihren Boten. Nur mutige Sammler finden seinen Namen im tiefen Glanz."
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
    "lore": "Ihre eisernen Zacken schnitzte ein Arenakämpfer aus versteinerter Rinde der Urwälder. Jeder harte Treffer erinnert schlafende Helden an den ersten Aufstand."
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
    "lore": "Aus der allerersten goldenen Spelze gehämmert, weist ihre Spitze noch immer auf das leere Zentrum der Welt. Ein einziger Platz in der Mitte genügt dem Korn zum Erwachen."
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
    "lore": "Diese fliegende Keule riss beim allerersten Arena-Duell ein Loch in eine Nebelwand des Grauen Versieglers. Seitdem fürchtet selbst das Nichts den Schwung eines gut gezielten Wurfes."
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
    "lore": "Als der rote Mond über den zerstörten Gärten aufging, bildeten diese hölzernen Tore den letzten Schutzwall. Noch heute flackern auf dem Lack rote Runen gegen das Vergessen."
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
    "lore": "Über den Lieberoser Kiefern hielt ein grünes Blätterdach den ersten blauen Himmel nach der Katastrophe fest. Wer im Moos genau hinschaut, sieht versunkene Steinstufen aus einer anderen Zeit."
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
    "lore": "Tausend heiße Flocken erinnern noch heute an jene Sekunde, als der Wütende Mais in gerechtem Zorn explodierte. Jeder einzelne Knall ließ damals einen neuen Stern und eine Welt entstehen."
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
    "lore": "Zu dritt tragen sie gerettete Funken durch kleine Ritzen im Boden, in die kein Riese passt. Wo sie kichern, wachsen neue Münzen aus verbrannter Erde."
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
    "hint": "Glüht tief im vulkanischen Herz der Kämpfer-Welt.",
    "lore": "Die drei Zinken zogen die ersten Baumeister einst durch flüssigen Stein, um den Namen ihrer verlorenen Stadt festzuhalten. Wer die Waffe hebt, spürt den alten Herzschlag des Vulkans."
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
    "lore": "An einer kurzen Kette kreist diese Stahlkugel genauso schnell wie die kleinen Monde vor dem großen Riss. Ein Schwung mit ihr vertreibt jeden trägen Schatten vom Rand des Feldes."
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
    "lore": "Niemand weiß, welches Stadion groß genug für dieses Lederwesen aus reinem Sturmwind war. Wo der Ball aufprallt, springen erstarrte Sekunden plötzlich wieder los."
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
    "hint": "Zwei Zahlen, die gemeinsam das Feld zum Beben bringen.",
    "lore": "Als zwei Freunde diesen Geheimgruß über den Platz riefen, zersprang ein halbes Dutzend bleierner Schlösser auf einmal. Lachen ist bis heute die stärkste Waffe gegen die graue Stille."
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
    "hint": "Flackert als smaragdfarbenes Leuchten im tiefsten Dickicht.",
    "lore": "Grüne Irrlichter kreisen über den alten Gräben und sammeln verlorene Namen der verschwundenen Hüter auf. Folge dem Leuchten, doch hüte dich vor falschen Echos."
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
    "lore": "Aus zwei leuchtenden Glaslinsen bastelten kluge Kinder einen Schirm gegen kalte Nebelwellen. Hinter dem hellen Blau prallt jede Müdigkeit einfach ab."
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
    "lore": "Dieser kleine Messingstern schaltet den Gegenwind aus und beschleunigt jede Bewegung um ein Vielfaches. Er stammt aus der Werkstatt jenes Meisters, der zuerst Uhren mit Maiskraft baute."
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
    "lore": "Auf gegerbtem Sternenpergament zeichnet diese Rolle alle sechs zersplitterten Länder in ihren alten Grenzen nach. Ganz im Westen liegt noch der Abdruck des ersten großen Kessels."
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
    "hint": "Wartet ganz oben auf den geschicktesten Werfer des Klubs.",
    "lore": "Nur die Besten einer ganzen Generation dürfen ihr Siegel an diesen silbernen Griff hängen. In seinem Boden spiegelt sich der älteste Trophäensaal unterhalb von Alt-Lieberose."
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
    "lore": "Unten rechts auf Platz 9 thront der Treffpunkt von Lieberose genau über den Ruinen der ersten Saat-Stadt. Lies die rechte Spalte von 3 über 6 bis 9, um zu begreifen, warum unser Universum existiert."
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
    "lore": "Links in der Tischmitte auf Platz 4 schlägt sie noch immer Funken wie die Telegrafen-Drähte der verschwundenen Saat-Architekten. Unter der Erde sucht ihre Wurzel einen elastischen Hüter im Zentrum."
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
    "lore": "Rechts außen auf Platz 6 bündeln seine Glasdornen die grüne Botschaft der mittleren Reihe zu reinem Licht. Lies von 4 über 5 nach 6, um zu erfahren, wer einst die Gärten vor uns pflanzte."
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
    "lore": "Genau im Herzen auf Platz 5 fängt sein Hut jedes unterirdische Flüstern der alten Gärten auf und schleudert es weiter nach rechts. Auf seinen Ringen sind die letzten Lieder der Erbauer gespeichert."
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
    "lore": "Ihre rot umrandeten Kiefer wachen noch heute über den verwilderten Gewächshäusern der früheren Stadt. Sobald ein grauer Aschekäfer landet, schnappen die Blätter blitzschnell zu."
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
    "lore": "Mitten auf Platz 5 blüht er dort, wo das Ur-Korn beim Großen Knall den Boden in Magma verwandelte. Schräg reicht seine Flamme das Drachenfeuer nach rechts unten weiter."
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
    "hint": "Uralter Riese, dessen Krone über alle sechs Welten wacht.",
    "lore": "Aus einer einzigen goldenen Hülse des allerersten Maiskorns wuchs dieser gigantische Stamm bis durch sechs Himmel. Seine Borke trägt das Tagebuch einer längst entschwundenen Hochkultur."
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
    "lore": "Aus bemoosten Säulen eines versunkenen Tempels setzte sich dieser gutmütige Riese selbst zusammen. Auf seiner Schulter wächst das letzte Zeichen des Saat-Ordens."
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
    "lore": "Unter der schwarzen Erde leuchten ihre Sporen exakt in dem Takt, den die Erbauer vor ihrem Verschwinden summten. Verirrte Wandersleute folgen ihrem sanften Glimmen zurück ans Licht."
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
    "lore": "Pfeilgerade geschossen in einer einzigen Nacht, stützen seine grünen Halme noch heute eingestürzte Brücken über dem alten Sumpf. Kinder schnitzen Flöten daraus, die das Moos wecken."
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
    "lore": "Sein gelber Becher fängt mittags jeden verlorenen Lichtstrahl ein, bevor Malakors Kälte ihn verschlucken kann. Ein Tropfen Tau aus ihm vertreibt tagelang jede Traurigkeit."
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
    "lore": "Winzig und tapfer trägt diese Nuss eine Rüstung aus hartem Eichenholz über dem Herzen. Alte Förster schwören, sie sei ein verkleinerter Späher des verschwundenen Reiches."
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
    "lore": "Vier leuchtende Blätter drehen sich um seine Stirn, wo früher die Schatztruhen der Baumeister standen. Wer ihm freundlich zunickt, entdeckt plötzlich verborgene Pfade im Gras."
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
    "lore": "Jeder ihrer Stacheln glüht wie geschmiedetes Eisen an den Toren der verlassenen Stadt. Sie blüht erst dann feuerrot auf, wenn ein ehrlicher Spieler sie berührt."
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
    "lore": "Seine violetten Wedel wachsen genau dort, wo einst ein grauer Mantel den Waldboden streifte. Trotzdem speichert er unter jedem Blatt einen Funken wilder Neugier."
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
    "lore": "Scharf wie rote Glut wärmt diese Frucht Reisende, wenn der Winter der Seelen einbricht. Aus ihren Kernen pressten die Alchemisten früher leuchtende Tinte für Landkarten."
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
    "lore": "Im schwarzen Torf spannt sie tausend grüne Fäden zwischen alten Bootshäusern und versunkenen Kellern. Niemand betritt das Moor, ohne von ihr freundlich gewarnt zu werden."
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
    "lore": "Wenn Herbstwind über die Lieberoser Heide fegt, tanzen diese tausend Blätter in geheimer Schrift durch die Luft. Wer das Muster liest, erkennt vergessene Straßenzüge."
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
    "lore": "Tief unter Kartoffeläckern hortet dieses runzelige Kerlchen alte Knöpfe aus Messing und Gold. Immer wenn jemand lacht, kichert es unter der Grasnarbe fröhlich mit."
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
    "lore": "Weit entfernt vom Frost spendet diese breite Krone einem ganzen Strand voll müder Zeitreisender Kühlung. In ihrer Rinde steckt ein Pfeil, der genau zurück nach Brandenburg zeigt."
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
    "lore": "In glühendem Sand speichert sie monatelang Regen aus fernen Jahrhunderten in ihren fleischigen Armen. Ihre Spitzen glänzen wie Messingnadeln eines alten Sextanten."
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
    "lore": "Unnahbar und stachelig bewacht diese lila Blüte den schmalen Trampelpfad zwischen zwei Weltrissen. Nur wer ihre Rätsel löst, darf ohne Kratzer vorbei."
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
    "lore": "Jeder weiße Schirm trägt einen einzigen gedachten Wunsch quer über den Ozean der sechs Länder. So schickten sich die letzten Saat-Architekten Abschiedsgrüße im Wind."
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
    "lore": "Auf ihren breiten Blättern überquerten früher ganze Botentrupps stille dunkle Teiche. Bis heute treibt sie nachts automatisch genau zur Mitte jedes Sees."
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
    "lore": "Zweigespalten wie zwei Hälften einer zerstörten Welt fallen seine goldenen Blätter lautlos ins Moos. Kein Feuer und kein Frost der Vergangenheit konnte diesen Stamm je besiegen."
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
    "lore": "In einer stacheligen Schale rollt dieses Tierchen wie eine grüne Kanonenkugel durchs Unterholz. Seine Stacheln klackern denselben Takt wie uralte Zahnräder."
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
    "lore": "Unter der ganzen Stadt zieht sich ein endloses Geflecht aus hohlen Bäumen und verschlungenen Stollen. Dort versteckten die Erbauer ihre wertvollsten Samen vor grauem Blei."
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
    "lore": "Durchscheinend wie Eis wächst sie nur auf zerbrochenen Spiegeln in verlassenen Observatorien. Ihre Blütenblätter brechen Sternenlicht in sieben lebendige Farben."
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
    "lore": "Violette Schwaden steigen aus ihrem Hut auf, sobald sich ein gieriger Dieb einem Nest nähert. Gegen ehrliche Freunde bleibt ihr Waldduft völlig harmlos."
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
    "lore": "Bei jedem Gewitter ziehen ihre Kupferäste Himmelsblitze wie Magnete an und leiten sie tief ins Erdreich. So lädt der alte Wald seit Jahrtausenden seine Batterien wieder auf."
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
    "lore": "Obwohl goldene Flammen über seine Zweige züngeln, verbrennt kein einziges Blatt zu Asche. Er diente den ersten Wächtern als ewiges Leuchtfeuer in kalten Nächten."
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
    "lore": "Wenn morgens der Nebel zieht, stößt diese Ranke einen hellen Ton wie ein Posthorn aus. Mit diesem Ruf weckte sie einst die Gärtner der versunkenen Terrassen."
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
    "lore": "Erst bei Silberlicht entfaltet ihr weißer Kelch ein winziges Sternbild auf den Blütenblättern. Manche sagen, darauf sei der exakte Ort der verschwundenen Stadt eingezeichnet."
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
    "lore": "Hoch oben auf einem bemoosten Thron aus Weidenholz wacht dieser grüne Herr über Kähne und Gräben. Jede Gurke im ganzen Spreewald verneigt sich ehrfürchtig vor seiner Krone."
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
    "lore": "Unter harter Schale bewahrt diese sonnengelbe Frucht flüssiges Gold aus besseren Tagen. Ein Bissen davon lässt alte Erinnerungen scharf wie ein Foto zurückkehren."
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
    "lore": "Von geschickten Schmieden über Jahrhunderte gedrahtet, wächst dieses Bäumchen direkt aus massivem Stahl. Es überlebte den großen Riss, weil seine Wurzeln in einer Truhe steckten."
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
    "lore": "Wo Kometenstaub auf Wiesen fiel, blühten plötzlich rote Blumen mit silbernen Samen auf. Wer an ihnen riecht, träumt von fliegenden Gärten hoch über den Wolken."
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
    "lore": "Unerbittlich kriecht sein dunkles Laub über graue Siegelsteine, bis Risse sie von innen sprengen. Natur vergisst keinen Stein, den Menschen hinterließen."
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
    "lore": "Selbst unter meterhohem Eis atmen ihre blauen Nadeln weiter und halten den Waldboden warm. Malakors Frost biss sich an dieser zähen Wächterin die Zähne aus."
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
    "lore": "Drei weiße Stämme lehnen sich Rücken an Rücken gegen jeden Sturm in Brandenburg. Ihre Rinde trägt schwarze Querstriche wie Notizen aus längst vergangener Zeit."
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
    "lore": "Kamille, Minze und vergessenes Sternmoos wurden vor langer Flucht mit rotem Garn gebunden. Noch heute rettet dieser Strauß erschöpfte Entdecker nach langen Kämpfen."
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
    "lore": "In dichten Grauschleiern tarnt sie die Eingänge jener Hügel, unter denen verlassene Glashäuser schlummern. Wer nicht genau hinsieht, geht glatt an ihrer Tür vorbei."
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
    "lore": "Hundert goldene Arbeiterinnen summen unermüdlich um fliegende Blüten und tragen Blütenstaub zwischen fernen Welten. Ohne ihr Summen wären schon längst alle Farben verblasst."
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
    "hint": "Schnellt mit Sturmgewalt aus den kronenhohen Wipfeln.",
    "lore": "Schneller als ein Peitschenhieb schlägt dieses grüne Seil graue Nebelfetzen aus der Luft. Alte Gärtner trainierten damit schon vor dem großen Bruch gegen Schattendiebe."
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
    "hint": "Leuchtet im radioaktiven Schimmer ferner Krater.",
    "lore": "Aus einem verstrahlten Wüstenkrater erhob sich dieser smaragdgrüne Turm voller elektrischer Stacheln. Seine Adern schimmern wie flüssige Sternenenergie."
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
    "hint": "Wo Drachenodem auf exotische Samen traf, erwachte sie.",
    "lore": "Scharlachrote Schuppen umhüllen ein weißes Herz, aus dem feurige Keime wie kleine Welpen knurren. Sie entstand dort, wo ein Drache ein Gewächshaus küsste."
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
    "hint": "Schwimmende Festung auf verborgenen Urwald-Seen.",
    "lore": "Auf ihrem gewaltigen Blatt könnte ein ganzes Fußballteam trocken über jeden Ozean treiben. Unten im Wasser hängen ihre Wurzeln wie Ankerseile voller Muscheln."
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
    "lore": "Auf hohen Stelzwurzeln wandert dieser smaragdgrüne Wald langsam durch seichte Küstenstraßen. Zwischen ihren Bogen verstecken sich junge Fische vor Raubtieren."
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
    "hint": "Enthüllt in tiefen Wäldern Bilder der Vergangenheit.",
    "lore": "Einmal alle hundert Jahre atmet dieser graublaue Kelch einen Nebel aus, der vergessene Jahre zeigt. Wer ihn einatmet, sieht die Saat-Architekten kurz beim Bau ihrer Tische."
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
    "lore": "Seine rote Rinde leuchtet wie warmes Lagerfeuer selbst dann, wenn ringsum die Sonne sinkt. Auf dem obersten Ast brennt ein ewiger Funke aus Ur-Mais."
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
    "hint": "Brach einst durch bleierne Mauern mit rotem Dorn.",
    "lore": "Schwer wie ein Rammbock durchbrach dieser dornige Koloss die erste bleierne Mauer des Feindes. Tief in seinem Harz klebt noch ein Splitter der Grauen Rüstung."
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
    "hint": "Seltenes Metall-Laub aus dem verlorenen Innenhof.",
    "lore": "Metallische Blätter klirren leise wie feine Glocken, sobald eine echte Karte in der Nähe liegt. Er ist der letzte lebende Baum aus dem Innenhof der alten Akademie."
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
    "hint": "Wacht zwischen Sternennebeln und verschlingt Lügen.",
    "lore": "Aus zwei Sternenhälften besteht sein schimmernder Schlund, der leere Lügen und falsche Ausreden einfach verschluckt. Wer vor ihm steht, sagt automatisch die Wahrheit."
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
    "hint": "Göttliche Herrscherin über alles grüne Leben.",
    "lore": "Sie sprach schon mit Bäumen, als die ersten Baumeister noch Grundrisse ins feuchte Ufer malten. Mit einem einzigen Nicken befiehlt sie tausend Wäldern den Vormarsch."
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
    "hint": "Seine Wurzeln reichen tiefer als alle alten Götter.",
    "lore": "Götter aus Eis und Donner klettern über seine gewaltigen Zweige, doch tief an seiner tiefsten Wurzel glimmt noch ein gelbes Maiskorn. So hängt selbst der Weltenbaum am allerersten Funken."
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
    "hint": "Sternengeborene Blüte mit goldenem Spreewald-Kern.",
    "lore": "Goldene Ranken winden sich um eine Frucht aus reinem Licht, als wäre der Spreewald bis zu den Sternen gewachsen. Ihre Samen werden einmal ein siebtes Paradies begründen."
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
    "lore": "Unten links auf Platz 7 kurbelt sein Messingpanzer tapfer gegen den grauen Frost von Malakor an. Er reicht den geretteten Sekundenschlag nach rechts in die unterste Zeile weiter."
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
    "lore": "Auf Platz 8 stemmen acht Saugnäpfe den Weltenriss auseinander, den der Große Knall einst aufsprengte. Zwischen Käfer und Eule hält sie die Brücke offen, durch die die Saat-Architekten verschwanden."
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
    "lore": "Unten rechts auf Platz 9 schaut sie mit silbernen Pupillen zurück auf die Nacht der Sechs Risse. Wer die untere Linie von 7 bis 9 liest, sieht den Moment, in dem die Zeit zerbrach."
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
    "hint": "Flitzt durch gebrochene Uhrwerke schneller als jeder Zeiger.",
    "lore": "Sein roter Schweif streift Sekundenzeiger an, die eigentlich längst stillstehen sollten. Oft bringt er vergessene Minuten als glänzende Beute zurück in unsere Gegenwart."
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
    "hint": "Schnurrt schwerelos zwischen den Splittern zerbrochener Monde.",
    "lore": "Hinter ihrem runden Glasvisier beobachtete sie als Erste, wie die sechs bunten Welten auseinanderflogen. Auf ihrem Raumanzug klebt noch goldener Staub der alten Saat-Stadt."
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
    "hint": "Wächst in einer Schale außerhalb von gestern und morgen.",
    "lore": "An seinen winzigen Zweigen wächst jeder einzelne Frühling der vergangenen tausend Jahre gleichzeitig. Die Baumeister hielten ihn in einer Schale, damit keine Jahreszeit verloren ging."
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
    "lore": "Eine kleine Metallscheibe aus der alten Werkstatt reicht aus, um drei Meter grauen Nebel zu überspringen. Kinder fanden sie unter alten Turnschuhen im Schuppen wieder."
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
    "lore": "Oben rechts auf Platz 3 griff Malakor der Graue Versiegler zum ersten Mal mit kalten Fingern durch das Glas. Sein Schatten kriecht schräg nach links unten auf das steinerne Herz zu."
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
    "lore": "Immer wenn feiner Sand durch die Mitte rieselt, bewahrt er den Herzschlag eines verschwundenen Erbauers auf. Dreht man ihn um, beginnt dieselbe Minute mit neuer Hoffnung."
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
    "lore": "Seine Nadel zeigt niemals nach Norden, sondern immer zum nächsten noch offenen Zeittor. Wer ihr blind vertraut, stolpert mitten hinein in fremde Epochen."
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
    "lore": "Ein winziger blauer Lichtpunkt bohrt Tunnels durch feste Wand und dichten Fels. Manche Briefe der verschwundenen Stadt reisen bis heute als Funken durch ihn hindurch."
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
    "lore": "Mit brennendem Schweif fliegt dieser Läufer jede Nachricht quer durch sechs Sonnensysteme aus. Auf seiner Stirn trägt er den Stempel des ältesten Postamtes."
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
    "lore": "Mit Schraubenschlüssel und Ölkanne klettert er durch gigantische Zifferblätter, um Rost von grauem Blei abzukratzen. Ohne seinen Fleiß würden ganze Dienstage stecken bleiben."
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
    "lore": "Von Sichel zu Sichel hüpft dieser Reisende immer dann, wenn unten auf der Erde Ebbe herrscht. Unter seinen Stiefeln klirrt silberner Staub der verlassenen Sternwarten."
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
    "lore": "Sechs kleine Zacken passen genau in jene Schlüssellöcher, die nach dem Großen Knall in der Luft hängen blieben. Drehst du ihn sacht, flüstert eine andere Welt herüber."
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
    "lore": "Noch bevor jemand blinzeln kann, wechselt es zugleich seine Farbe und sein Jahrhundert. So entkam es selbst den klebrigen Fallen des Grauen Versieglers."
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
    "lore": "Zur vollen Stunde öffnet sich eine hölzerne Tür und spuckt drei verlorene Sekunden ins Wohnzimmer. Ein geschnitzter Holzvogel ruft dabei immer den Namen der alten Stadt."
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
    "lore": "Gefüllt mit leichter Morgenluft hebt diese bunte Hülle selbst schwere Rüstungen vom Boden ab. Von oben sehen alte Zeitsprünge aus wie glitzernde Flüsse."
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
    "lore": "Ohne Ausweis oder Codewort lässt dieser Riese keinen Schatten durch den Torbogen. Sein Schild wurde aus dem Deckel der ersten Zeitkapsel gegossen."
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
    "lore": "Durch das rechte Glas schaust du fünf Jahre voraus, durch das linke siehst du die Stadt vor ihrer Flucht. Wer beide Augen öffnet, erkennt den Sinn unserer Reise."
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
    "lore": "Auf Hundertstel genau misst dieser Sprinter jeden Schritt auf der Flucht vor der großen Stille. Seine Schuhe funken hellblau, sobald ein Zeiger zu zögern droht."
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
    "lore": "Gemütlich trägt sie auf ihrem Haus eine ganze Spiralgalaxie von einem Ort zum anderen. Eile kennt sie nicht, denn irgendwann kommt jede Erinnerung ans Ziel."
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
    "lore": "Sprich ein liebes Wort hinein, und es klingt noch tausend Jahre später durch das ganze Gewölbe. So überlebten die Witze der ersten Kinder den großen Knall."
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
    "lore": "Einmal abgeschossen, holt dieser Pfeil einen Fehler zurück, noch ehe er richtig passiert ist. Selbst ein verbogener Zeiger springt unter seiner Spitze wieder gerade."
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
    "lore": "Lautlos surrte diese Untertasse über die Brandenburger Felder, um verlorene Gartenproben einzusammeln. Unten auf dem Boden lag damals schon ein halb verkohltes Maisblatt."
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
    "lore": "Mit langem Ruder stakt er sein Boot über Flüsse aus reinem Sternennebel von Ufer zu Ufer. Als Fährlohn verlangt er keine Münze, sondern eine echte Geschichte."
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
    "lore": "Aus zwei stehenden Ringen leuchtet kaltes Blau zwischen gestern und heute. Wer die Hand hindurchstreckt, spürt warmen Sommerwind aus einer vergessenen Zeit."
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
    "lore": "Dieses verrückte Gerät klingelte laut schrillend eine Sekunde vor Malakors erstem Angriff. Sein Klingeln weckte den Wütenden Mais rechtzeitig zum Gegenschlag."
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
    "lore": "Mit scharfen Schwingen durchschneidet er kreisende Luftwirbel genau an ihrer engsten Stelle. Oft trägt er verlorene Buchseiten sicher aus dem Sturm zurück."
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
    "lore": "In den dichten Grauschwaden über den Kanälen schlägt jede Nacht ein dumpfer Glockenschlag für die Vermissten. Niemand weiß, wer oben im Turm noch am Seil zieht."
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
    "lore": "Wie Licht durch geschliffenes Glas teilt sich dieser Wanderer in sieben bunte Kopien auf. Jede Farbe sucht in einer anderen Epoche nach alten Freunden."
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
    "lore": "Auf einem glühenden Brocken Gestein reitet dieser Mutige mitten durch die Nacht zwischen den Welten. Sein Helm glänzt vom Abrieb junger Sterne."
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
    "lore": "Von außen wirkt er wie ein gewöhnlicher Holzschrank in einer alten Turnhalle. Innen führen zwölf knarrende Stufen in völlig fremde Jahrhunderte hinab."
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
    "lore": "Gleichzeitig knackt es zwei Nüsse auf zwei verschiedenen Planeten und vergisst keine davon. Manche Physiker zerbrechen sich bis heute den Kopf über seine Vorräte."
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
    "lore": "Alle paar Jahrzehnte kehrt dieser Eisbrocken zurück und wirft helle Funken über den Schulhof. Seine Bahn wurde damals als Erinnerungszeichen programmiert."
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
    "lore": "In Stein gemeißelt dreht sich diese Scheibe langsam mit dem Lauf der Jahre. Dreizehn goldene Kerben markieren jene Tage, an denen sich Welten wieder berühren."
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
    "lore": "Sein Schwert besteht nicht aus Stahl, sondern aus gestochen scharfer Gegenwarts-Kraft. Wo er zuschlägt, fallen graue Fesseln wie Spinnweben ab."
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
    "lore": "Frech dreht dieser Wicht denselben lustigen Streich einfach dreimal hintereinander ab. Malakor hasste nichts so sehr wie diese fröhlichen Wiederholungen."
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
    "hint": "Schnurrt furchtlos am Rand ewiger Dunkelheit.",
    "lore": "Wo selbst Licht verschluckt wird, glühen zwei freche Katzenaugen aus purem Übermut. Sie spielt mit fallenden Sternen wie mit bunten Wollknäueln."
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
    "hint": "Einstiger Kommandant der zerbrochenen Stundenwache.",
    "lore": "Als Hauptmann der letzten Stundenwache stellte er sich mit erhobenem Schild vor die fliehenden Familien. Seine Rüstung klingt bis heute wie zwölf helle Glockenschläge."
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
    "lore": "Drei gegenläufige Kreise drehen sich so rasend schnell, dass ein ruhiges Auge im Zentrum aufgeht. Durch die Mitte passen gleich sechs Welten auf einmal."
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
    "lore": "Als die große Katastrophe ihren Höhepunkt erreichte, schob das Licht einer Supernova den Schatten um Jahrhunderte zurück. Ihr Echo glüht in vielen seltenen Karten fort."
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
    "hint": "Zwei Geschwister, die in entgegengesetzte Richtungen altern.",
    "lore": "Eine Schwester reist vorwärts zum Ende der Tage, der andere Bruder rückwärts bis vor den ersten Morgen. Nur ganz selten treffen beide auf demselben Stuhl zusammen."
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
    "lore": "Aus gefrorenem Nebel geformt, bewacht dieser stille Geist die Spuren von Malakors erstem Einfall. Selbst Eis erinnert sich an die schreckliche Kälte jener Nacht."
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
    "hint": "Kreuzt mühelos die Grenzen zwischen sechs Realitäten.",
    "lore": "Mit Flügeln aus gefalteter Raumzeit gleitet er zwischen sechs Horizonten hin und her. Seine Schuppen spiegeln abwechselnd Feuer, Wald und Sand."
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
    "lore": "Verbrennt ein altes Jahr zu Asche, steigt dieser goldene Vogel aus seinen eigenen Federn neu empor. So bleibt das Ticken im Universum unsterblich."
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
    "hint": "Verschütteter Stirnreif der alten Zeit-Baumeister.",
    "lore": "Auf dem Stirnreif der verschwundenen Baumeister tickten sieben Edelsteine die gemeinsame Zeit aller Länder. Erst beim Bruch wurde die Krone tief unter Geröll verschüttet."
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
    "hint": "Letzte Schwelle am Rand der zersplitterten Epochen.",
    "lore": "Am Ende aller Gänge öffnet sich ein Bogen ohne Schloss, ohne Mauer und ohne Grenze. Dahinter wartet schon der volle Kreis aller dreihundert Stimmen."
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
    "hint": "Fing die zersplitterten Welten im letzten Moment auf.",
    "lore": "Als die Saat-Stadt unterging, griff eine leuchtende Hand nach den bunten Welten und fing sie wie Spielkarten auf. Nur deshalb gingen die Geschichten im Sturm nicht unter."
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
    "hint": "Selbst der Titan der Stunden verneigte sich vor dem Anfang.",
    "lore": "Selbst der alte Herr aller Uhren erschrak, als er ein winziges Zeiträdchen fand, das schneller als sein eigenes Gesetz schlug. Am Ur-Korn biss sich sogar die Ewigkeit fest."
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
    "hint": "Höchster Lotse jenseits bekannter Dimensionen.",
    "lore": "Mit einer ruhigen Geste legt er jeden verirrten Reisenden dorthin zurück, wo Freunde schon warten. Sein Mantel besteht aus tausend vernähten Sternenkarten."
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
    "lore": "In der Hosentasche eines verschwundenen Kindes überdauerte dieser blaue Stein den großen Riss. Sobald man ihn reibt, riecht die Luft kurz nach Popcorn und Regen."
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
    "lore": "Geradlinig und rasend zieht sein Strahl einen hellen Strich von Sternbild zu Sternbild. Lange vor jeder Funkantenne schickte er so erste Warnsignale los."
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
    "lore": "Nur wenn der echte Mond genau über der alten Eiche steht, passt sein silberner Bart ins Schloss. Hinter der Tür liegen unberührte Erinnerungen an Alt-Lieberose."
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
    "lore": "Mit angeschnallter Düse saust dieser freche Vogel quer durch Minusgrade und fremde Umlaufbahnen. Er beweist, dass sogar im ernsten Weltall noch Platz für Spaß ist."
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
    "hint": "Fliegt brennend durch die ältesten Himmelspforten.",
    "lore": "Zwischen blauen Rissen und feurigen Nestern trägt er verlorene Glut aus der zerbrochenen Stadt in neue Länder. Ohne seine Schwingen wären die jungen Sonnen längst erloschen."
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
    "lore": "Aus einem einzigen Funken des großen Korn-Ausbruchs erwachte dieser kleine Hitzkopf im Nest. Schon sein erstes Niesen schmolz einen grauen Eisblock zu Dampf."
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
    "lore": "Oben rechts auf Platz 3 schläft unter warmen Punkten ein Funke aus der Zeit vor dem Großen Knall. Senkrecht darunter sucht es ein gewebtes Band, das keine Geschichte vergessen lässt."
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
    "lore": "Über dichte Baumkronen hinweg zog diese grüne Echse früher die Post der Saat-Architekten von Turm zu Turm. Noch heute grüßt sie freundliche Wälder mit tiefem Flügelschlag."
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
    "lore": "In tiefen Gräben zwischen Schilf und Seerosen kühlt er seine blauen Schuppen nach heißen Kämpfen. Alte Fischer schwören, sein Atem wecke eingeschlafene Quellen."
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
    "lore": "Ein einziger Schlag seines gepanzerten Schwanzes zertrümmerte drei von Malakors eisernen Toren. Auf jeder Spitze glänzt eine winzige Scharte jener Schlacht."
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
    "lore": "Als alte Drachen ihre Schuppen abwarfen, schmiedeten menschliche Freunde daraus Schilde für die Stadtgarde. Kein grauer Fluch drang je durch dieses goldene Geflecht."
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
    "lore": "Krächzend warnte sein dunkler Schrei die Wächter rechtzeitig vor heranziehendem Ascheregen. Aus seiner Kehle steigen immer noch harzige Funken wie Lagerfeuer auf."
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
    "lore": "Klirrende Kristallzähne halten ganze Gletscher davon ab, das Drachen-Tal zu begraben. Selbst Frost kann Feuer sein, solange er mutige Herzen schützt."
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
    "lore": "Tief in roten Felsen grub er geheime Tunnel unter den alten Türmen entlang. In Notzeiten retteten diese Gänge Hunderte Schriften vor der Vernichtung."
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
    "lore": "Schneller als jeder Windhund brachte er versiegelte Kapseln über stürmische Pässe ans Meer. Unter seinem linken Flügel trägt er noch die alte Nummer seiner Staffel."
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
    "lore": "Glänzend wie ein polierter Pfennig krabbelt er vergnügt über Bücherstapel und zählt jede Münze mit der Schnauze. Gier kennt er nicht, doch Ordnung liebt er sehr."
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
    "lore": "Flink huscht dieses feurige Geschöpf durch Risse im Vulkanstein und wärmt kalte Edelsteine an. Wo es schläft, keimen selbst im Winter rote Blumen."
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
    "lore": "Gelbe Blitze knistern zwischen seinen Hörnern, sobald oben am Himmel dunkle Wolken drohen. Oft lud er leere Energiekristalle für die alten Baumeister auf."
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
    "lore": "Ohne einen einzigen Ton windet sie sich zwischen Gewittertürmen hoch über der Erde entlang. Ihr langer Leib malt leuchtende Bahnen durch graue Stürme."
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
    "lore": "Tief in dunklen Schluchten lauert er jenen Aschewölfen auf, die gestohlene Karten wegschleppen wollen. Seine dunklen Krallen gehören eindeutig zur Seite des Lichts."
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
    "lore": "Versteinert durch lange Zeitalter hindurch wachten diese Knochen still unter einer Kiesgrube bei Lieberose. Erst die Rückkehr alter Karten hauchte den Rippen neues Feuer ein."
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
    "lore": "In heißer Asche liegen fünf schimmernde Gelege dicht nebeneinander und summen wie ein kleiner Chor. Jedes Ei hütet ein Wort einer alten Sage."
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
    "lore": "Rötlich schimmerndes Metall spannt sich leicht und federnd über seine jungen Schwingen. Kinder aus der alten Werkstatt halfen damals beim Polieren der Flügel mit."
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
    "lore": "Noch bevor er richtig fliegen konnte, sprühte dieses Kleine lustige Wunderkerzen durch den Hof. Sogar griesgrämige Wächter mussten bei diesem Anblick grinsen."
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
    "lore": "Wenn Felsen den Fluchtweg versperrten, biss dieser bullige Gefährte sie einfach krachend entzwei. Seine Zähne wachsen stärker nach, je mehr Unrat er zermalmt."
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
    "lore": "Zwei Köpfe streiten den ganzen Tag über die beste Taktik, kämpfen nachts aber mit doppeltem Feuer. Einer blickt in die Vergangenheit, der andere weit voraus."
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
    "lore": "Geschnitzt aus altem Eisenholz, durchpflügte dieser Drachenbug neblige Wellen bis zu den äußeren Inseln. Vor seinem Blick wich jede dunkle Nebelwand auseinander."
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
    "lore": "Jeder abgeschlagene Hals wächst mitten im Gefecht einfach verdoppelt und wütend nach. Verzweifelt zog sich einst selbst ein ganzes Schattenheer vor ihr zurück."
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
    "lore": "Eine einzige breite Feuerwand aus fünf Kehlen säuberte damals den Himmel über den zersplitterten Tälern. Bis heute glimmt an den Wolkenrändern ein schwacher Widerschein."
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
    "lore": "Mit zwei kräftigen Schlägen bläst er zähe Regenwolken fort und legt klare Sternbilder frei. Orientierung suchende Schiffe danken ihm seit Jahrhunderten."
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
    "lore": "Seine Schuppen bestehen aus reinem Bergquarz und spiegeln fremde Blitze tausendfach zurück. Wer auf ihn schießt, blendet am Ende nur sich selbst."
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
    "lore": "Warm und grün pulsiert diese faustgroße Kugel genau im Rhythmus eines ruhigen Drachenherzens. Solange sie leuchtet, bleiben geheime Höhlen für Feinde unsichtbar."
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
    "lore": "Klappernde Rippen ohne Haut flogen einst bis zum letzten Atemzug weiter durch den Rauch der Katastrophe. Treue erlischt bei Drachen nicht einmal mit dem Fleisch."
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
    "lore": "Zwischen schwarzen Platten fließt heißes Gestein durch seine Gelenke wie feuriges Blut. Selbst der härteste Winterfrost dampft an seinem Panzer sofort ab."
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
    "lore": "Grüne und violette Schleier wehen von seinen Flügeln über stille Schneefelder im Norden. Alte Legenden erzählen, jedes Nordlicht sei bloß sein ruhiger Gruß."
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
    "lore": "Wo unterirdische Hitze durch alte Risse bricht, wacht dieser feurige Geist über den Schmelztiegeln. Viele seltene Münzen erhielten hier ihre erste Form."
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
    "lore": "Auf einem Berg aus geprägtem Sonnenmetall schläft er nie ganz ein, sondern blinzelt immer wachsam durch den Saal. Nur echte Erben der Erbauer dürfen ein Stück leihen."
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
    "lore": "Zwei lange Elfenbeinzähne überragen seinen Kiefer wie die alten Speere der Urzeit. In seinem Revier wagte kein Schattenräuber auch nur einen einzigen Schritt."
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
    "lore": "Zwischen Mond und Kometen zieht dieser schlanke Flieger weite Kreise über der nächtlichen Stadt. Mit feinen Klauen trägt er verlorene Sternschnuppen heim."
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
    "lore": "Schmiedefeuer der alten Meister verlieh seiner stählernen Haut den hellen Klang einer Glocke. Wenn er landet, bebt selbst tiefe Erde beruhigend fest."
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
    "lore": "Wie geschliffene Edelsteine funkeln seine Flanken im Fackelschein der Schatzhöhlen. Jeder Rubin auf seinem Rücken hütet den Mut eines vergessenen Freundes."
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
    "hint": "Strahlt in unzerstörbarem Schliff aus den tiefsten Bergen.",
    "lore": "Hart genug, um graues Blei zu ritzen, bricht sein Panzer jedes trübe Licht in bunte Regenbögen. Vor seinem Glanz muss jede Lüge die Flucht ergreifen."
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
    "hint": "Rast schneller als jeder Schweifstern über sechs Horizonte.",
    "lore": "So schnell wie ein herabstürzender Himmelsstein zieht er blaue Feuerschweife durch sechs Himmel. Oft bringt er Nachrichten von weit entfernten Außenposten."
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
    "lore": "Sieben Stimmen brüllen zugleich in verschiedenen Tonarten und lassen brüchige Mauern erzittern. Ein gemeinsamer Akkord soll angeblich selbst Tote wieder munter machen."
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
    "lore": "Aus einem Phönix-Nest und alter Drachenglut entstand dieses flammende Wunderwesen nach der großen Teilung. Wenn es fällt, erwacht es sofort doppelt feurig neu."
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
    "hint": "Gekrönt von reinem Himmelsblitz in den Sturm-Schluchten.",
    "lore": "Zackige Funken zucken über seinen Nacken schneller als ein Augenzwinkern bei Gewitter. Auf seinem Rücken reiten manchmal furchtlose Boten direkt in die Wolken."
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
    "hint": "Bewacht lautlos den Saum der tiefsten Sternennacht.",
    "lore": "Unbemerkt wie ein flüsternder Windzug patrouilliert er genau entlang der Ränder des Grauen Nebels. Nur am Sternenband seiner Flügel erkennt man Freund und Retter."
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
    "lore": "Moos wächst zwischen seinen Hörnern, und Singvögel bauen Nester in den Falten seiner Schwingen. Er bewacht jene Waldlichtung, wo der älteste Baum wurzelt."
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
    "hint": "Trägt die kaiserliche Sonne der sechs Reiche auf den Schwingen.",
    "lore": "Als alle Drachenkönige ihren Bund schlossen, schmiedete ihm die alte Gilde eine Rüstung aus reinem Sonnenstaub. Sein Wort gilt in allen sechs Ländern gleichzeitig."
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
    "hint": "Zwischen tausend Sternennebeln glüht seine schuppige Bahn.",
    "lore": "In den Spiralen seiner Flügel drehen sich kleine Nebel wie winzige Milchstraßen voller Licht. Manche Gelehrte glauben, er trage den Grundriss neuer Welten."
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
    "hint": "Erscheint erst unter kupferrotem Vollmondlicht.",
    "lore": "Nur in jener stillen Nacht, wenn der Mond kupferrot aufleuchtet, steigt dieser Wächter aus der Tiefe auf. Sein Atem reinigt den Himmel von jeder Aschewolke."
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
    "hint": "Silbrige Legende über verschneiten Drachengipfeln.",
    "lore": "Silbrig weiß glänzt sein langer schlangenhafter Körper über stürmischen Berggraten. Seit dem Abschied der Saat-Architekten sucht er treu nach ihren Nachkommen."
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
    "hint": "Reitet mühelos durch Wirbel aus verlorener Zeit.",
    "lore": "Vorwärts und rückwärts schlägt sein Flügel durch vergangene und kommende Stunden zugleich. Oft bewahrte er alte Karten davor, spurlos im Nichts zu verwehen."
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
    "hint": "Edler König aller lichten Drachen und Bewahrer des Eides.",
    "lore": "Als oberster Ritter aller Schuppenwesen nahm er den Schwur entgegen, niemals die kleine Erinnerung an das erste Korn zu vergessen. Selbst Könige verneigen sich still vor ihm."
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
    "hint": "Fünf Häupter hüten das Feuer aller zersplitterten Länder.",
    "lore": "Fünf verschiedene Flammen lodern aus ihren Köpfen: für Arena, Wald, Zeit, Himmel und Tresor. Trotz wilder Kraft weiß auch sie, wer vor allen Drachen erwachte."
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
    "hint": "Geboren aus der tiefsten Ur-Glut noch vor alten Reichen.",
    "lore": "Aus dem allerheißesten Kern des Popcorn-Urknalls erhob sich dieser dunkle Titan voller weißer Glut. Wo seine Schwingen schlagen, schmilzt graue Erstarrung wie Schnee in der Sonne."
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
    "lore": "Noch klebt eine zerbrochene Schale an seinem Kopf, doch aus dem Schnabel zuckt schon ein frecher Funke. Die kleinen Neuen lernen täglich von alten Erzählungen."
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
    "lore": "Mit blitzschnellem Kiefer fängt dieses junge Kerlchen fliegende Ascheflocken wie heiße Fliegen aus der Luft. Schon bald wird er ein großer Wächter des Tals sein."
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
    "lore": "Ohne einen einzigen Flügelschlag segelt er auf weiten Aufwinden über Felsen und Wipfel hinweg. Von oben überprüft er jede Grenze zwischen Wald und Turm."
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
    "lore": "Mit glitzernden Blitzen zwischen seinem Geweih sprang er durch den Nebel der ersten Morgenröte. Sobald er ruft, fliehen graue Zweifel aus den tiefen Forsten."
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
    "hint": "Entdeckte am tiefsten Meeresgraben Spuren vor den Göttern.",
    "lore": "Tief am Meeresgrund fand der alte Meereskönig eine goldene Maisperle, die älter als jede salzige Welle war. Staunend erkannte er an jenem Tag eine Macht noch vor den Göttern."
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
    "lore": "Seine weißen Flügel trugen verstreute Tafeln der Saat-Architekten über spitze Berggrate hinweg. Wo sein Huf auf Stein schlägt, entspringen noch heute klare Quellen."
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
    "hint": "Ihr kalter Blick erinnert an eine uralte Schutzmagie.",
    "lore": "Aus Angst vor Malakors Versteinerungszauber verwandelte sich ihr Zorn selbst in kalten Steinblick. Doch tief in ihrem Herzen wünschte sie nur Frieden für ihre Schwestern."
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
    "lore": "Zwischen verwinkelten Mauern hütete dieser sture Stier nicht aus Böswilligkeit, sondern aus Pflicht die geheimen Grundrisse. Nur wer Mut beweist, darf seine Karten prüfen."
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
    "lore": "Halb Adler, halb Löwe wachte er einst über den alten Zinnen des ersten Ratssaales. Seine Krallen lassen sich weder von Bestechung noch von kaltem Nebel täuschen."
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
    "hint": "Bewacht uralte Wüstentore mit klugen Rätseln.",
    "lore": "In heißem Wüstensand stellt sie genau jene drei Fragen, die zeigen, ob ein Wanderer reinen Herzens ist. Sie selbst kannte einst die Baumeister beim Vornamen."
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
    "lore": "Auf einer goldenen Waage wiegt der stille Wächter nicht dein Gold, sondern das Gewicht deiner Erinnerungen. Wer ehrlich gespielt hat, darf jede Grenze passieren."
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
    "lore": "Mit einem einzigen großen Auge schmiedete dieser Riese glühende Nägel für die Himmelstüren nach dem großen Bruch. Seine Hände waren trotz grober Kraft erstaunlich sanft."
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
    "lore": "Galoppierend über weite Steppen schießt er leuchtende Pfeile in dunkle Nebelfelder voraus. Damit weist er verirrten Gruppen zuverlässig den rechten Heimweg."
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
    "hint": "Hütet unter tosenden Wellen versunkene Schätze.",
    "lore": "Acht riesige Fangarme umklammern versunkene Marmorsäulen am Grund der nördlichen Bucht. Was unter Wasser fiel, hält er sicher fest, bis bessere Tage anbrechen."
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
    "hint": "Donnert mit schwerem Hammer hoch über eisigen Gipfeln.",
    "lore": "Donnernd schleuderte der Krieger seinen Hammer gegen jene grauen Schattenwolken, die den Himmel ersticken wollten. Erst spät bemerkte er, dass goldene Maisglut seinen Blitz speiste."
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
    "hint": "Einäugiger Suchender, der die älteste Wahrheit im Brunnen sah.",
    "lore": "Als der Allvater in den tiefsten Brunnen der Weisheit blickte, sah er dort keinen Gott, sondern ein einsames gelbes Korn vor aller Zeit. Seitdem hütet er diese Wahrheit still."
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
    "lore": "Auf silbernen Wolken sucht die furchtlose Reiterin tapfere Stimmen auf den Feldern aller sechs Reiche. Ihr Speer schützt verlorene Erinnerungen vor grauem Staub."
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
    "lore": "Einst sprengte dieser Riesenwolf sogar eine Kette, die Malakor heimlich aus kaltem Blei geschmiedet hatte. Seitdem fürchten alle Schattenwesen das Grollen seines Atems."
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
    "lore": "Drei bellende Köpfe passen auf, dass kein grauer Spion heimlich durch das Tor der Tiefen schlüpft. Ein einziges Lied genügt jedoch, um alle drei freundlich einschlafen zu lassen."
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
    "hint": "Weise Strategin über versunkenen Schriftrollen.",
    "lore": "In alten Büchern aus gebranntem Ton entzifferte die weise Göttin die Notizen der Saat-Architekten. Sie war die Erste unter den Unsterblichen, die die dreihundert Karten verstand."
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
    "hint": "Zieht Tag für Tag goldenes Licht über den Horizont.",
    "lore": "Jeden Morgen spannt er vier Lichtrosse vor seinen Wagen, um die graue Müdigkeit der Nacht fortzublasen. Hinter seinen Rädern wachsen frische Lieder wie Halme auf."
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
    "hint": "Sonnenherr auf goldener Barke jenseits der Pyramiden.",
    "lore": "Als der Sonnengott über das erste Meer segelte, merkte er erstaunt, dass seine Fackel am Feuer eines Ur-Korns entzündet war. Vor dem wahren Anfang verbeugte sich selbst das Licht."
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
    "hint": "Katzenhafte Beschützerin voller Anmut und Musik.",
    "lore": "Mit feinen Pfoten schlägt sie nachts kleine Funken vom Saitenspiel, damit keinem Kind im Schlaf kalt wird. Jede wilde Katze in der Arena trägt etwas von ihrem Stolz."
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
    "hint": "Scharfsichtiger Himmelswächter über fernen Dünen.",
    "lore": "Sein Falkenblick erkennt selbst aus zehn Kilometern Höhe noch einen winzigen Riss im blauen Himmel. Keiner der Grauen Boten blieb ihm je länger als zwei Sekunden verborgen."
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
    "hint": "Klärt verzauberte Waldquellen mit silbernem Horn.",
    "lore": "Wo sein weißes Horn klares Wasser berührt, verliert jedes schlechte Gift sofort seine Farbe. Nur ruhige Hände dürfen ihm an stillen Waldquellen begegnen."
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
    "lore": "Unter stillen Wellen summt sie Melodien der verschwundenen Stadt weiter, damit das Meer sie nicht vergisst. Fischer hören diesen Klang manchmal an ruhigen Abenden."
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
    "hint": "Wandelt kühl entlang der letzten Grenze aller Tage.",
    "lore": "Schweigend mäht diese finstere Gestalt nicht das Leben ab, sondern nur abgestorbene Jahre und vergessenen Staub. Doch tief drinnen träumte Malakor genau von solcher leeren Ruhe."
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
    "hint": "Uralter Frostriese aus eisigen Nord-Schluchten.",
    "lore": "Hoch wie ein verschneiter Berg zog er einst auf der falschen Seite gegen warme Länder ins Feld. Erst die Kinder zeigten dem Frostriesen, wie gemütlich ein warmes Feuer sein kann."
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
    "hint": "Glutträger mit brennender Klinge aus südlichen Tiefen.",
    "lore": "Sein flammendes Schwert schlug in alter Zeit tiefe Schneisen gegen jene Armeen, die alles zu grauem Eis machen wollten. Wo er schritt, schmolz selbst jahrhundertealter Schnee."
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
    "hint": "Verkündete nach dem großen Sturm den ersten hellen Morgen.",
    "lore": "Goldene Schwingen breiteten sich über der zerstörten Ebene aus, sobald der Rauch des Großen Knalls sich verzog. Sie brachte den ersten Funken Hoffnung zurück ins Tal."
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
    "lore": "Auf Platz 5 erstarrte dieser Wächter zu Fels, als er sich schützend vor die fliehenden Saat-Architekten warf. Schräg unter ihm wartet eine klare Kugel, die das Gesicht des Feindes enthüllt."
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
    "lore": "Auf einer selbst geschnitzten Holzflöte spielt er krumme Töne, zu denen selbst grimmige Trolle tanzen müssen. Wo Musik durchs Laub klingt, greift keine Starre um sich."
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
    "lore": "Kreischend stößt sie im Sturzflug durch dichte Wolken und reißt feindliche Späher vom Himmel. Ihre Federn klirren hart wie scharf geschliffenes Blech."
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
    "lore": "Hält man diese gedrehte Schale ans Ohr, hört man keinen Sturm, sondern die Stimmen einer ganzen Hafenstadt von früher. Nur geduldige Zuhörer verstehen jedes Wort."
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
    "lore": "Im Schilf hinter der alten Lieberoser Mühle kämmt sie grünes Haar und zählt leuchtende Kieselsteine. Neugierige Kinder beschenkt sie manchmal mit verlorenen Glückspfennigen."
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
    "hint": "Listiger Trickster an feuriger Götter-Esse.",
    "lore": "Lachend vertauschte der listige Schmied heimlich die Bleiketten des Grauen Versieglers durch leichte Seidenfäden. Chaos kann ein Segen sein, wenn es Ketten bricht."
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
    "lore": "Aus blankem Stahl gewölbt, fing dieser Rundschild unzählige Pfeile auf dem langen Rückzug ein. Jede Delle im Rand erzählt von mutiger Freundschaft."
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
    "lore": "Ein roter Helmbusch leuchtete weit sichtbar vorn in jeder Bresche, bis alle Bürger sicher hinter den Bergen waren. Selbst stark verbeult steht er für reinen Mut."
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
    "hint": "Verbirgt im hölzernen Bauch einen kühnen Überraschungs-Plan.",
    "lore": "Außen wirkte es wie ein freundliches Geschenk aus altem Holz, doch im Bauch versteckte sich ein ganzer Trupp Befreier. So täuschte man selbst wachsame Schattenposten."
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
    "hint": "Geheimnisvolle Truhe voller Gefahren und letzter Hoffnung.",
    "lore": "Tief in diesem verschlossenen Kästchen zischte noch ein Rest von Malakors grauem Schweigen herum, doch ganz unten glühte ein Maiskorn der Hoffnung. Öffne mit Bedacht."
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
    "lore": "Blank geputzt wie flüssiges Silber warf diese runde Platte jeden bösen Blick direkt zurück an seinen Absender. Klugheit schlägt oft sogar die härteste Rüstung."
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
    "lore": "Aus echtem Wachs und weißen Gänsefedern klebte sich der junge Träumer diesen Mut ans Schulterblatt. Trotz Absturz vergaß niemand seinen kühnen Griff nach der Sonne."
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
    "hint": "Unaufhaltsamer Kämpfer bis auf eine verwundbare Stelle.",
    "lore": "Schneller als der Schall lief der gepanzerte Held über trockenes Gras, bis ein einziger unvorsichtiger Schritt ihn verriet. Selbst Helden brauchen Freunde für ihren Rücken."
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
    "hint": "Beflügelte Treter für die schnellsten Götterboten.",
    "lore": "Zwei kleine Flügel an den Knöcheln tragen Boten mühelos über Schluchten, Ozeane und rote Ampeln hinweg. Damit kamen einst Warnungen vor dem Großen Knall rechtzeitig an."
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
    "hint": "Bewies seine Stärke in zwölf legendären Prüfungen.",
    "lore": "Zwölf scheinbar unmögliche Aufgaben meisterte er lachend mit roher Muskelkraft und einem treuen Löwenfell. Für Kinder in Not würde er noch heute ganze Felsen versetzen."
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
    "hint": "Zeigt ihren langen Rücken nur im schottischen Morgendunst.",
    "lore": "Geheimnisvoll taucht ihr langer Hals aus schottischem Nebel auf, wenn oben am Ufer frische Kekse ausgepackt werden. Alte Seekarten erwähnen sie als sanfte Botin."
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
    "lore": "Hoch zwischen eisigen Felsen trägt er riesige Schneestapfen quer über vergessene Bergpässe. Wer im Sturm feststeckt, wird von ihm manchmal schweigend zur Hütte getragen."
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
    "hint": "Erwacht erst unter dem silbernen Licht des Vollmonds.",
    "lore": "Sobald der volle Mond über die Kiefern steigt, wacht das alte Heulen in seinem Blut auf. Doch gegen gemeinsame Feinde kämpft sein Rudel stets tapfer vornweg."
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
    "hint": "Hütet im alten Schlossgewölbe kostbare Nachtkarten.",
    "lore": "In Samt gekleidet scheut dieser alte Graf grelle Sonne, sammelt aber voller Begeisterung seltene Erstausgaben im Keller. Sogar Nachtwesen mögen glitzernde Schätze."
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
    "lore": "Durchsichtige Segel blähen sich selbst bei Windstille über dem nebligen Deck seines Holzschiffs auf. Er sucht nach einem Hafen, den Malakor vor langer Zeit auslöschte."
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
    "hint": "Goldene Königsruhe aus tief verschlossenen Pyramiden.",
    "lore": "Hinter schweren Goldmasken ruhten seine Erinnerungen drei Jahrtausende unberührt in trockenem Stein. Ein kleiner Taler auf seiner Brust trägt sonderbare Acker-Runen."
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
    "hint": "Gigantische Meeresschlange, die den ganzen Globus umspannt.",
    "lore": "Endlos schlingt sich sein gewaltiger Leib um den Grundriss aller Kontinente, als wolle er das Meer zusammenhalten. Sobald er schläft, liegen alle Ozeane spiegelglatt."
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
    "hint": "Stützte das ganze Himmelsgewölbe während des großen Bebens.",
    "lore": "Auf breiten Schultern stemmte er einst den wankenden Himmel, bis ein gelber Funke von unten neue Kraft gab. Selbst der Stärkste braucht manchmal Halt von kleinen Helden."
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
    "lore": "Ihr trauriges Heulen zerreißt graue Moorwolken immer dann, wenn in fernen Hallen ein Siegel zu reißen droht. Wer genau hinhört, erkennt darin eine frühe Warnung."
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
    "lore": "Sanft tritt sie barfuß aus alter Eichenrinde hervor und prüft, ob Kinder sorgsam mit jungen Trieben umgehen. Jede gesunde Wurzel spürt ihre leise Umarmung."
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
    "lore": "Fröhlich badet dieses kleine Wesen in offenem Holzfeuer, ohne dass ihm je ein Haar versengt wird. Omas alten Ofen hält es nachts gern von allein warm."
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
    "lore": "Wie ein kleines Schmuckstück aus echtem Gold rollt dieser Käfer die junge Sonne morgens an den Himmel. Viele alte Sammler klebten ihn als Glücksbringer auf ihre Truhe."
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
    "hint": "Allsehender Wächter auf der schimmernden Regenbogenbrücke.",
    "lore": "Mit glänzendem Horn steht er auf dem Regenbogen zwischen den Welten und hört sogar Gras über zwanzig Meilen wachsen. Kein grauer Schleicher betritt ungesehen seine Brücke."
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
    "lore": "Oben links auf Platz 1 trägt sein Schweif den ersten Glutsplitter aus der Schatzkammer schräg ins Innere. Nur heißes Lachen schmilzt die bleiernen Siegel des Grauen Versieglers."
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
    "lore": "Unten auf Platz 8 schluckt sie den goldenen Klang der Mittelspalte und bewahrt ihn im Tresor. Lies senkrecht von 2 über 5 nach 8, damit das Metall sein altes Geheimnis singt."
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
    "hint": "Manche Truhen haben plötzlich Zähne statt Schlösser.",
    "lore": "Statt leerer Spinnweben schnappt hier plötzlich eine hungrige Holztruhe nach gierigen Händen. Wer allerdings freundlich fragt, bekommt ehrlich gezählte Münzen heraus."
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
    "lore": "Mit lederner Schnur zugebunden reichte dieser Beutel genau für den ersten Einkauf nach langer Wanderschaft. Manche Ersparnisse beginnen ganz bescheiden mit drei Talern."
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
    "lore": "Sauber gestapelt klingeln die hellen Münzen aus altem Flussmetall in kleinen Türmchen. Jede trägt auf der Rückseite eine winzige Maisähre als Gütezeichen."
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
    "lore": "Leuchtend rot brodelt der warme Sud in dickem Glas und vertreibt jede Müdigkeit nach harten Runden. Ein einziger Schluck schmeckt nach Sommerbeeren und Honig."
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
    "lore": "Kühles Sternenwasser schimmert in diesem bauchigen Fläschchen, um leere Spezialkräfte rasch aufzutanken. Schon die ersten Magier nahmen es auf lange Botenläufe mit."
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
    "lore": "Frisch wie gemähtes Kleegras gluckst die smaragdgrüne Flüssigkeit im Sonnenlicht vor sich hin. Sammler schwören, danach ziehe man deutlich bessere Boxen."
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
    "lore": "Ein tiefroter Stein sitzt fest in gehämmertem Gold und hält die Erinnerung an heiße Kämpfe wach. Noch heute spüren Finger ein sanftes Prickeln beim Drehen."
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
    "lore": "An grünem Band getragen schützt dieser grüne Tropfen vor vernebelten Umwegen im Spreewald. Alte Kundschafter hängten es jedem Kind als Heimweg-Hilfe um."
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
    "lore": "Achtundfünfzig glatte Flächen fangen selbst das schwächste Kerzenlicht in kühlen Gewölben ein. Wer durch den klaren Stein blickt, sieht Dinge ohne verzerrende Lügen."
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
    "lore": "Ausgefranstes Pergament zeigt versunkene Kellerwege direkt unter dem heutigen Dorfbrunnen an. Das rote Kreuz markiert keineswegs Gold, sondern die erste Spielplatte."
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
    "lore": "An der Spitze dieses schlanken Holzstabs tanzen kleine blaue Lichter wie fröhliche Glühwürmchen. Damit schrieben alte Lehrer fliegende Botschaften einfach in die Nachtluft."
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
    "lore": "In grauen Feldstein ritzten die Erbauer dieses Zeichen für Wohlstand, der geteilt immer größer wird. Wer hortet und teilt, versteht erst den Sinn des Reichtums."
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
    "lore": "Rechts in der Mitte auf Platz 6 merkt sein Goldfaden sich jede der dreihundert Stimmen, die Malakor auslöschen wollte. Ein Platz tiefer steht die Burg, in der die Erben heute spielen."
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
    "lore": "Aus massivem Kelchgold gehämmert stand er auf dem langen Festtisch nach jeder glücklichen Ernte. Damals stießen alle sechs Völker noch gemeinsam miteinander an."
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
    "lore": "Hoch bis unter die alte Holzdecke stapelten Gelehrte jedes Märchen und jedes Spielrezept aller Zeiten. Als die Flammen nahten, retteten sie das Wissen in kleine Karten."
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
    "lore": "Auf diesem schweren Eisenblock klopften geschickte Hände aus schlichten Funken stabile Amulette. Sein heller Klang schreckte graue Spione meilenweit ab."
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
    "lore": "Mit gestählter Spitze gruben mutige Finder tief im Braunkohlesand nach vergrabenen Resten der Vorzeit. Unter Stein und Lehm warteten oft echte Wunder auf Tageslicht."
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
    "lore": "Unten links auf Platz 7 hält ihr Rauchglas den wahren Namen des Grauen Versieglers gefangen. Wer schräg von 3 über 5 bis 7 blickt, durchschaut den Feind aller Farben."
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
    "hint": "Öffnet ein Dutzend vergessener Kammern tief im Gewölbe.",
    "lore": "Zwölf schwere Schlüssel klirren an einem alten Ring und öffnen längst vergessene Vorratskammern im Berg. Einer davon passte einst sogar zur großen Himmelswarte."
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
    "hint": "Hier wird schimmernder Holo-Glanz über Feuer gebraut.",
    "lore": "In schwarzem Gusseisen brodeln gemahlener Sternenstaub und Blütenhonig zu leuchtendem Holo-Lack zusammen. So entstand der zauberhafte Glanz vieler seltener Drucke."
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
    "hint": "Rollt mit sechs verschiedenen Welt-Zeichen um das Schicksal.",
    "lore": "Jede seiner sechs Seiten zeigt ein anderes Symbol statt bloßer Punkte: Blatt, Blitz, Flamme, Krone, Zahn und Mais. Wer mutig wirft, fordert das Schicksal heraus."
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
    "hint": "Zeigt verlässlich auf verschollene Gefährten und Schätze.",
    "lore": "Statt Norden sucht die goldene Nadel immer genau den Ort, an dem Freunde gerade fehlen. Viele verirrte Gruppen fanden dank ihm rechtzeitig zusammen."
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
    "hint": "Schreibt Worte fest, die keine Zeit mehr auslöscht.",
    "lore": "Mit dieser weißen Feder notierten die letzten Beobachter ihre Abschiedsbriefe auf feste Pappe. Kein Radiergummi und keine Nässe konnte ihre Tinte jemals verwischen."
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
    "hint": "Speichert reine Blitzkraft aus gewaltigen Gewittern.",
    "lore": "In einer dicken Kupferröhre summen noch immer eingefangene Sommergewitter aus einer alten Epoche. Schließt man sie an, springen müde Apparate sofort schnurrend an."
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
    "hint": "Unscheinbares Ass mit verstecktem Zauber im Muster.",
    "lore": "Auf den ersten Blick bloß eine glänzende Spielkarte, doch zwischen ihren Rauten liegt ein geheimer Notausgang versteckt. Nur echte Meister merken den Trick."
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
    "hint": "Kühl schimmernder Reif für ruhige Strategen.",
    "lore": "Kühles Tiefblau schimmert aus zehn geschliffenen Steinen über einer schlanken Silberfassung. Wer sie trägt, bewahrt selbst im wildesten Chaos klaren Verstand."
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
    "hint": "Schwer bewachter Raum voller sauberer Goldziegel.",
    "lore": "Hinter einer dicken Stahltür lagern ordentlich geschichtete Barren wie goldene Ziegelsteine einer kleinen Bank. Damit finanzierte der Klub früher ganze Festwochen."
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
    "hint": "Seine Seiten glühen hell und verbrennen niemals.",
    "lore": "Lebendige Flammen züngeln ruhig aus seinem ledernen Buchrücken, ohne auch nur eine einzige Zeile anzukohlen. Sein heißer Inhalt vertreibt graue Kälte aus jedem Raum."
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
    "hint": "Ein schwerer Band, aus dem sofort frischer Sturmwind weht.",
    "lore": "Immer wenn man den dicken Wälzer aufklappt, weht eine frische Meeresbrise durch alle Haare. Darin notierten Seefahrer jede Abkürzung durch wilde Luftströmungen."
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
    "hint": "Goldener Zeremonienstab aus alten Ratstagen.",
    "lore": "Auf einem schlanken Stab thront ein vergoldeter Falke und grüßt die anderen fünf Reiche in Frieden. Früher eröffnete ein Klopfen damit jede große Versammlung."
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
    "hint": "Zwei kreisende Bahnen messen den Abstand der Welten.",
    "lore": "Zwei ineinander greifende Ringe drehen sich schwerelos und zeigen an, wann zwei Welten einander streifen. So berechneten Kluge den besten Tag zum Tauschen."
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
    "hint": "Lässt sich nicht einsperren und flattert zu ehrlichen Händen.",
    "lore": "Statt still im Sparschwein zu liegen, flattert dieser freche Taler fröhlich über Dächer und Gärten. Er landet meist dort, wo jemand am wenigsten mit Glück rechnet."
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
    "hint": "Misst aufs Gramm genau, ob ein Tausch gerecht bleibt.",
    "lore": "Auf zwei goldenen Schalen prüft sie geduldig, ob ein Tausch zwischen Kindern wirklich für beide Seiten fair bleibt. Nur echte Freundschaft hält den Zeiger exakt mittig."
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
    "hint": "Bricht weißes Licht in strahlende Regenbogenfarben.",
    "lore": "Ein klarer Tropfen aus Kristall spaltet weißes Licht in ein ganzes Feuerwerk aus bunten Farben. Malakors trüber Nebel verträgt diesen Glanz überhaupt nicht."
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
    "hint": "Prunkvolle Truhe aus dem tiefsten Thron-Gewölbe.",
    "lore": "Mit samtenem Polster ausgeschlagen ruhte diese Truhe im Thronsaal unter sieben schweren Schlössern. Sie bewahrt die schönsten Geschenke für mutige Entdecker."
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
    "hint": "Schwerer Hammer, gefertigt aus echtem Sterneneisen.",
    "lore": "Geschmiedet aus schwerem Sterneneisen prallte sein Kopf nie vor hartem Granit ab. Mit seinem Schlag formte man jene Tafeln, auf die später Sagen gedruckt wurden."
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
    "hint": "Verwandelt trübes Blei und Kälte in reines Gold.",
    "lore": "Dieses feuerrote Kleinod verwandelt nicht bloß Blei in reines Gold, sondern graue Langeweile in leuchtendes Staunen. Jahrelang suchten weise Alchemisten nach seiner Spur."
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
    "hint": "Scheint innen größer zu sein als außen voller Taler.",
    "lore": "Wie viel man auch hineinstopft, drinnen klimpert immer noch eine kleine Reserve für schlechte Tage weiter. Jedes gesparte Goldstück wächst mit gutem Willen."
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
    "hint": "Unzerbrechliches Herz-Juwel aus tiefen Kristallhöhlen.",
    "lore": "Hart wie Diamant und doch voller Wärme schlägt in diesem geschliffenen Herzen eine Erinnerung an echte Treue. Wer es besitzt, gibt keinen verlorenen Kameraden auf."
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
    "hint": "Dunkler Foliant voller Aufzeichnungen über den großen Feind.",
    "lore": "In dunklem Einband sammelten mutige Gelehrte all jene Tricks, mit denen Malakor einst versuchte, Welten stumm zu stellen. Nur wer die Schatten kennt, kann sie besiegen."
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
    "hint": "Lebendiger Wächter aus gegossenem Barrengold.",
    "lore": "Schwer stampft der vergoldete Riese durch tiefe Gänge und beschützt gestapelte Tresore vor räuberischen Fingern. Sein riesiger Schatten hält selbst Drachen höflich auf Abstand."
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
    "hint": "Versprüht magischen Regenbogen-Glanz über alle Karten.",
    "lore": "Mit einer einzigen Drehung taucht sein leuchtender Kopf gewöhnliche Bilder in tausend tanzende Regenbogenfunken. Jedes Glitzern trotzt dem grauen Einerlei."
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
    "hint": "Vereint die Farben aller Reiche in fünf klaren Juwelen.",
    "lore": "Fünf strahlende Steine leuchten für Grün, Blau, Feuer, Gold und Sternennacht direkt über einer goldenen Stirn. Vereint erinnern sie daran, dass alle Reiche zusammengehören."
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
    "hint": "Öffnet das innerste Fach der großen Schatzkammer.",
    "lore": "Niemals rostet dieser fein gearbeitete Schlüssel aus Sternenplatin, denn er gehört zum geheimsten Fach der Welt. Hinter jener letzten Tür ruht das Erbe aller Erbauer."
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
    "hint": "Gewährt mutigen Sammlern einen Blick in künftige Wunder.",
    "lore": "Aus seinem schimmernden Rand steigt kein einfacher Wunsch nach Macht empor, sondern eine Bitte um lebendige Abenteuer. Jede Generation trinkt neuen Mut daraus."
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
    "hint": "Der gewaltigste Hort aller Welten unter schimmerndem Licht.",
    "lore": "Berge aus Münzen und Kronen glänzen hier prächtig, doch zwischen allem Gold liegt ganz oben ein simples altes Kartenspiel. Denn erst das Spielen macht jeden Reichtum lebendig."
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
    "hint": "Sammlung vieler Stimmen aus allen sechs Welten.",
    "lore": "Auf unzähligen Pergamentseiten erzählen dreihundert verschiedene Stimmen gemeinsam dieselbe lange Geschichte von Mut und Korn. Jede geöffnete Packung schlägt eine neue Seite auf."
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
    "hint": "Krönendes Zeichen aus Waldgold am Ende der langen Reise.",
    "lore": "Geflochten aus lebendigem Blattgold und klaren Steinen zeigt sie das finale Geheimnis unserer Welt: Solange Kinder sammeln, tauschen und lachen, bleibt das Universum wach."
  }
];
