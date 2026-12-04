# 🎮 So funktioniert unser Spiel

Hallo! 👋 Schön, dass du in den Code schaust.
Die neuen Waffen und ihre Werte erklärt [WAFFEN.md](../WAFFEN.md).

Du musst nicht alles auf einmal verstehen. Das Spiel besteht aus **kleinen Dateien**, und jede kümmert sich nur um **eine Sache**. Such dir die aus, die dich interessiert.

---

## 🗺️ Die Landkarte

| Datei | Worum geht es? | Schwierigkeit |
|---|---|---|
| ⚙️ [`config.js`](config.js) | Die **Stellschrauben**: Emojis, Größen, Schwerkraft | ⭐ Fang hier an! |
| 🔊 [`audio.js`](audio.js) | Alle **Töne** – ohne eine einzige Sounddatei | ⭐⭐ |
| 🖼️ [`sprites.js`](sprites.js) | Der **Bilder-Speicher**: Jedes Emoji wird nur EINMAL gemalt und dann kopiert – so bleibt das Spiel schnell 🚀 | ⭐⭐ |
| ✨ [`particles.js`](particles.js) | Die **Funken** bei einer Explosion | ⭐⭐ |
| 💀 [`knockout.js`](knockout.js) | **Lebensleiste** ❤️ – wer 20-mal getroffen wird, ist **raus**. Die letzte Figur **gewinnt** 🏆 | ⭐⭐ |
| 🎮 [`main-menu.js`](main-menu.js) | **Hauptmenü im Querformat**, ohne Scrollen. Profil ändert nur den Zufalls-Spitznamen; Einstellungen zeigen die übrigen Infos. Shop, Charaktere, Rangliste und Spielen bleiben direkt erreichbar. | ⭐⭐ |
| 🕹️ [`game-select.js`](game-select.js) | **Spiel-Auswahl beim Start**: wählt zwischen *The Fightzone* und dem *Kartensammler* (`../karten-sammler/`, inkl. gemeinsamem Spielername & Rangliste in [`../karten-sammler/highscores.js`](../karten-sammler/highscores.js)). | ⭐ |
| 🛍️ [`shop.js`](shop.js) | **Kisten-Shop**: Vier Kisten, lokales Spielgeld und Juwelen gegen Coins tauschen. Kaufen öffnet sofort; alte geschlossene Kisten lassen sich kostenlos öffnen. | ⭐⭐ |
| 🎁 [`daily-chest.js`](daily-chest.js) | **Gratis-Kiste**: sofort abholen, danach genau 24 Stunden warten. Der Zeitpunkt bleibt auf deinem Gerät gespeichert. | ⭐⭐ |
| ✨ [`loot-reveal.js`](loot-reveal.js) | **Kiste öffnen**: Deckel-Animation, danach jede Belohnung einzeln enthüllen. | ⭐⭐ |
| 📦 [`chest-loot.js`](chest-loot.js) | **Kisten-Belohnungen**: exakt 4/8/16/50 Ziehungen, Gewichte, Glück, XP-Zuweisung und Ergebnis-Bildschirm. | ⭐⭐ |
| ⬆️ [`upgrades.js`](upgrades.js) | **Eigene XP & Level** pro Figur. Upgrade für 10, dann 20, 40 … XP. Höchstens Level 16; pro Aufstieg +0,1 normaler Schaden. | ⭐⭐ |
| 🎁 [`collection.js`](collection.js) | **Startfigur & Seltenheiten**: Eine von drei Figuren wählen. Die Auswahl bleibt als Zahl auf dem Gerät. `characterOrder()` sortiert Sammlung, Teams und Karten von Selten bis Divine; Kisten können weitere Charaktere freischalten. | ⭐⭐ |
| 🎮 [`cpu.js`](cpu.js) | **Wen spielst du?** Die Figuren-Auswahl am Anfang – und die **Computer-Gegner**, die von allein werfen | ⭐⭐ |
| 🏅 [`levels.js`](levels.js) | **5 Level** – jedes schwerer. Das große „LEVEL 2“-Schild und „WEITER ➡️“ | ⭐⭐ |
| 🎬 [`credits.js`](credits.js) | Der **Abspann**: alle eure Wünsche mit Versionsnummer – wie im Kino! | ⭐ |
| 🏆 [`trophies.js`](trophies.js) | **Normal**: 200 Münzen + 1 Pokal pro Sieg. **Rangliste**: 200 Münzen, keine Pokale. Feste Charakter-Leben in beiden Modi. 🥇 | ⭐⭐ |
| ⚔️ [`teams.js`](teams.js) | Interne Team-Helfer für die Spielphysik. Der Team-/Mehrspieler-Modus ist seit v3.5 aus dem Menü entfernt. | ⭐⭐⭐ |
| ⚡ [`specials.js`](specials.js) | **Spezialkräfte** (Knopf unten links – lädt auf, wenn du 20-mal triffst): ⚽ Musialas lenkbarer Riesenball, 🧌 Mini-Kobolde als Schutzschild, 🐱 Katzen-Wirbelsprung 🌪️, 🌽 Popcorn-Regen 🍿, 👺 brennender Feuerspeer 🔥, 🐭 Verstecken im Mauseloch 🕳️, 🐉 Drachenbiss 🦷 | ⭐⭐⭐ |
| ⚽ [`special-weapons.js`](special-weapons.js) | **Spezialwaffen**: Riesenball, Popcorn, Feuerspeer und Brennen | ⭐⭐⭐ |
| 🧌 [`special-moves.js`](special-moves.js) | **Schutz & Bewegung**: Mini-Kobolde, Katzensprung, Drachenbiss und Mauseloch | ⭐⭐⭐ |
| 👆 [`special-ui.js`](special-ui.js) | **Kraft-Knöpfe**, Erklärungen und Fingersteuerung | ⭐⭐ |
| 🎁 [`gadgets.js`](gadgets.js) | **Gadgets zum Einsammeln**: Herz, Schild, Turbo, Doppel-Schaden und Energie erscheinen zufällig. Leicht = mehr Gadgets! Neue Gadgets kommen in die Liste `GADGETS`. | ⭐⭐ |
| 💀 [`hades.js`](hades.js) | **Hades**: malt seinen Zweizack und steuert die Geister-Jagd. | ⭐⭐ |
| 🔐 [`mp-code.js`](mp-code.js) | **Mehrspieler-Test**: packt die Verbindungsdaten klein in den QR-Code und prüft sie streng. Noch nicht im Spiel! | ⭐⭐⭐ |
| 📡 [`mp-verbindung.js`](mp-verbindung.js) | **Mehrspieler-Test**: verbindet zwei Geräte direkt, ohne Server. | ⭐⭐⭐ |
| 📷 [`mp-scanner.js`](mp-scanner.js) | **Mehrspieler-Test**: malt QR-Codes und liest sie mit der Kamera. | ⭐⭐ |
| 🕹️ [`controls.js`](controls.js) | **Querformat-Steuerung**: Joystick unten links / WASD, runder Schieß-Knopf / Linksklick & quadratischer Fähigkeits-Knopf / Taste F | ⭐⭐ |
| ⚽ [`footballer.js`](footballer.js) | Malt **Musiala im Trikot** – Strich für Strich – und lässt ihn **dribbeln** | ⭐⭐ |
| 🌧️ [`weather.js`](weather.js) | **Regen** aus den Wolken, unten **wachsen Bäume** – und was passiert, wenn du den Himmel antippst | ⭐⭐ |
| 🎮 [`game.js`](game.js) | Das **Herz**: Start und Spielschleife | ⭐⭐ |
| 💣 [`bombs.js`](bombs.js) | Bomben **werfen** und **explodieren** lassen | ⭐⭐⭐ |
| ⚔️ [`geschosse.js`](geschosse.js) | **Waffen-Flugpläne**: Tempo, Schwerkraft, Bewegung und nächste Waffe. Punkte und echte Schüsse nutzen dieselbe Rechnung. | ⭐⭐⭐ |
| 💥 [`trefferfolgen.js`](trefferfolgen.js) | **Explosionen, Feuer und Gift**: alle Gegner im Kreis treffen oder Schaden über Zeit machen. | ⭐⭐⭐ |
| 🎯 [`zielhilfe.js`](zielhilfe.js) | **Freies Zielen**, Flugpunkte und Explosionskreis. | ⭐⭐ |
| 🎯 [`zielen.js`](zielen.js) | **Gepunktete Flugbahn** mit Zielbindung oder freiem Zielen. Gedrückt halten lädt den Wurf auf. | ⭐⭐⭐ |
| 🧌🌽🐱🐭👺⚽🐉 [`actors.js`](actors.js) | Die Figuren **Kobold**, **Mais**, **Katze**, **Maus**, **Goblin**, **Musiala** und **Drache** | ⭐⭐⭐ |
| ⚙️ [`einstellungen.js`](einstellungen.js) | **Eure Einstellungen**: Größe, Gegner, Bot-Stärke, Gadgets, Ton – gespeichert auf dem Gerät | ⭐ |
| 🗺️ [`arenas.js`](arenas.js) | **Arena wählen**: Zauberwald (Tag/Nacht) oder Samurai-Arena, Knopf im Hauptmenü | ⭐⭐ |
| ⏸️ [`pause.js`](pause.js) | **Pause-Menü**: Weiter, Neu starten, Hauptmenü – die Spieluhr bleibt stehen | ⭐⭐ |
| 📊 [`runden-statistik.js`](runden-statistik.js) | **Deine Zahlen** nach der Runde: Platz, Zeit, Schaden, Treffer, K.o.s | ⭐ |
| 🎥 [`kamera.js`](kamera.js) | **Kamera** für die 🧪 Riesen-Arena: folgt dir, Wischen = umschauen, Mini-Karte, rote Pfeile zu Gegnern | ⭐⭐⭐ |
| ⚙️ [`einstellungen-menue.js`](einstellungen-menue.js) | Baut die **Knöpfe im Einstellungs-Menü** | ⭐⭐ |
| 🌲 [`forest.js`](forest.js) | Der **Zauberwald** im Hintergrund | ⭐⭐⭐ |
| 🧪 [`physics.js`](physics.js) | Die **Physik-Welt**: Wände und Zusammenstöße | ⭐⭐⭐ |
| 🧠 [`state.js`](state.js) | Das **Gedächtnis**: Punkte, Spielfeldgröße, … | ⭐ (kurz, aber wichtig) |

---

## 🕸️ Wer redet mit wem?

Ein Pfeil bedeutet: *„Diese Datei ruft eine Funktion aus der anderen Datei auf."*

```mermaid
flowchart TD
    game["🎮 game.js<br/>Start + Spielschleife"]
    physics["🧪 physics.js<br/>Physik-Welt + Zusammenstöße"]
    actors["🧌🌽🐱🐭👺⚽ actors.js<br/>Kobold, Mais, Katze, Maus, Goblin, Musiala"]
    bombs["💣 bombs.js<br/>Bomben"]
    forest["🌲 forest.js<br/>Zauberwald"]
    particles["✨ particles.js<br/>Funken"]
    weather["🌧️ weather.js<br/>Regen + Bäume"]
    audio["🔊 audio.js<br/>Töne"]

    game -->|"baut die Welt"| physics
    game -->|"malt den Wald"| forest
    game -->|"lässt es regnen"| weather
    game -->|"malt die Figuren"| actors
    game -->|"malt die Bomben"| bombs
    game -->|"malt die Funken"| particles

    physics -->|"stellt die Figuren auf"| actors
    physics -->|"Treffer! Explodiere!"| bombs
    physics -->|"neue Bildschirmgröße"| forest

    actors -->|"angetippt: wirf!"| bombs
    bombs -->|"Funken streuen"| particles
    bombs -->|"Wurf-Ton + BUMM"| audio
    weather -->|"Spritzer"| particles
    weather -->|"Wolken holen"| forest

    subgraph alle ["📦 Das benutzen alle"]
        config["⚙️ config.js<br/>Stellschrauben"]
        state["🧠 state.js<br/>Gedächtnis"]
    end
```

Lies das Bild von oben nach unten: `game.js` ist der **Chef** und gibt die Aufträge. `audio.js` und `particles.js` stehen ganz unten – sie rufen niemanden auf, sie machen einfach nur ihre Arbeit, wenn jemand sie braucht.

`config.js` und `state.js` haben keine Pfeile, weil **jede** Datei bei ihnen nachschaut. Das wären sonst so viele Pfeile, dass man nichts mehr erkennt.

---

## 🔁 Die wichtigste Idee: die Spielschleife

Ein Spiel ist wie ein **Daumenkino**. Der Computer malt ungefähr **60 Bilder pro Sekunde**, und jedes Bild ist ein kleines bisschen anders als das davor. So entsteht Bewegung.

Das passiert in `gameLoop()` in [`game.js`](game.js) – immer wieder, in dieser Reihenfolge:

```
1. 🌲 Hintergrund malen        → drawForest()     (forest.js)
   🌧️ Regen & Bäume malen      → drawWeather()    (weather.js)
2. 🧌 Figuren malen           → drawActors()     (actors.js)
3. 🧪 Physik weiterrechnen     → Engine.update()  (Matter.js)
4. 💣 Bomben malen             → updateBombs()    (bombs.js)
5. ✨ Funken malen             → drawParticles()  (particles.js)
        ⤴ … und wieder von vorne!
```

Die Reihenfolge ist wie beim Malen mit Deckfarben: Was **zuletzt** gemalt wird, liegt **oben**. Deshalb kommt der Wald zuerst und die Funken zum Schluss.

---

## 💥 Was passiert, wenn du den Kobold antippst?

1. [`actors.js`](actors.js) merkt: *„Der Kobold wurde angetippt!"* und ruft `shootBomb('kobold')`.
2. [`bombs.js`](bombs.js) baut eine Bombe 💣, rechnet aus, wie fest sie geworfen werden muss, damit sie beim Mais landet, und wirft sie los.
3. [`audio.js`](audio.js) spielt den Wurf-Ton.
4. **Matter.js** (die Physik-Maschine) lässt die Bombe im Bogen fliegen – Schwerkraft inklusive.
5. [`physics.js`](physics.js) bemerkt den Zusammenstoß: *„Bombe trifft Mais!"* → **+1 Treffer**.
6. [`bombs.js`](bombs.js) lässt die Bombe explodieren, [`particles.js`](particles.js) streut die Funken, [`audio.js`](audio.js) macht **BUMM**.

Geworfen wird immer im Kreis: **Kobold → Mais → Katze → Maus → Goblin → Musiala → Kobold**. Wer auf wen wirft, steht bei `target` in der Liste `actors` in [`actors.js`](actors.js).

Sechs Dateien arbeiten zusammen – wie eine Mannschaft, in der jeder seine Position hat.

Und wenn du in den **Himmel** tippst? Dann schaut `handleSkyTap()` in [`weather.js`](weather.js) nach, was da ist: ☁️ eine Wolke → sie regnet. ☀️ die Sonne → es wird Nacht. 🌙 der Mond → es wird wieder Tag.

Und wenn du eine Figur **ziehst** statt tippst? Dann bewegt `moveActor()` in [`actors.js`](actors.js) sie an die neue Stelle. So kannst du Bomben ausweichen.

---

## 🧪 Probier's aus!

Ändere eine Zahl, speichere die Datei und lade die Seite neu. Kaputtmachen kannst du nichts – im Notfall änderst du die Zahl einfach zurück.

### ⚙️ In `config.js` (am einfachsten)

| Ändere … | … und es passiert |
|---|---|
| `koboldEmoji: '🧌'` → `'🐉'` | Der Kobold wird ein Drache |
| `cornEmoji: '🌽'` → `'🥒'` | Aus Mais wird eine Spreewald-Gurke |
| `katzeEmoji: '🐱'` → `'🦁'` | Aus der Katze wird ein Löwe |
| `mausBomb: '🧀'` → `'🍕'` | Die Maus wirft Pizza statt Käse |
| `koboldTrail: '🪙'` → `'💎'` | Aus dem Goldsack fallen Diamanten |
| `katzeBomb: '🐟'` → `'🐠'` | Die Katze wirft bunte Fische |
| `goblinBomb: '🔥'` → `'❄️'` | Der Goblin wirft Schneebälle statt Feuer |
| `musialaBomb: '⚽'` → `'🏀'` | Musiala wechselt zum Basketball |
| `musialaShirt` → `color: '#dc2626'` | Rotes Trikot statt weißem |
| `musialaShirt` → `number: '42'` | Andere Rückennummer |
| `musialaShirt` → `sixSeven: true` | Musiala jubelt wieder mit 6-7 🤲 |
| `musialaRunSpeed: 1.5` → `4` | Turbo-Sprint! 🏃💨 |
| `musialaRuns: true` → `false` | Musiala bleibt stehen |
| `levels` → bei Level 5 `throwMs: 1700` → `500` | Level 5 wird zur Hölle 🔥 |
| `levels` → `huntPlayer: 0.5` → `1` | In dem Level zielen ALLE nur auf dich 🎯 |
| `teamLevels` → bei Level 8 `enemies: 10` → `20` | 20 Gegner auf einmal! 😱 |
| `CHAR_STATS.corn.hp: 100` → `120` | Feste Lebenspunkte der Mais-Figur ändern ❤️ |
| `bigBall` → `damage: 6` → `10` | Musialas Riesenball haut alles um ⚽💥 |
| `miniKobolds` → `count: 3` → `8` | Eine ganze Mini-Kobold-Armee 🧌🧌🧌 |
| `catStunSeconds: 4` → `10` | Die Wirbelwolke hält 10 Sekunden 🌪️ |
| `popcorn` → `count: 10` → `40` | Popcorn-Sturm 🍿🍿🍿 |
| `fireSpear` → `burnSeconds: 3` → `10` | Feuer brennt 10 Sekunden 🔥 |
| `specialChargeHits: 20` → `3` | Spezialkraft schon nach 3 Treffern ⚡ |
| `maxHits: 20` → `5` | Schnelles Spiel – nach 5 Treffern ist eine Figur raus 💀 |
| `dayMode: true` → `false` | Tag ☀️ wird Nacht 🌙 (Sterne, Mond, Glühwürmchen) |
| `rain: false` → `true` | Alle Wolken regnen immer 🌧️ |
| `rainSeconds: 8` → `30` | Eine angetippte Wolke regnet lange |
| `rainAmount: 0.3` → `1` | Wolkenbruch! 🌧️ |
| `treeChance: 0.02` → `0.2` | Turbo-Wald – überall sprießen Bäume 🌱 |
| `treeEmojis` → `['🌻', '🌷']` | Statt Bäumen wachsen Blumen |
| `bombEmoji: '💣'` → `'🍕'` | Pizza-Schlacht! |
| `gravityY: 0.9` → `0.2` | Schwerkraft wie auf dem Mond – Bomben fliegen in hohem Bogen |
| `gravityY: 0.9` → `2.5` | Riesen-Schwerkraft – Bomben sausen flach und schnell |
| `koboldSize: 70` → `140` | Riesen-Kobold |
| `moonEmoji: '🌙'` → `'🛸'` | Ein Ufo über dem Wald |

### 🔊 In `audio.js`

Ein Ton wird so gemacht: `playTone(600, 'square', 0.08, 0.15)`

- **600** = Tonhöhe. Kleine Zahl = tief, große Zahl = hoch.
- **'square'** = Klangfarbe. Probier `'sine'` (weich), `'triangle'` (rund), `'sawtooth'` (kratzig).
- **0.08** = wie lange der Ton dauert (in Sekunden).
- **0.15** = Lautstärke. Bitte nicht über `0.3` – sonst tut es in den Ohren weh.

### ✨ In `particles.js` und `bombs.js`

- In `explodeBomb()` steht `spawnParticles(x, y, '#ff9f1c', 30)`. Die **30** ist die Anzahl der Funken. Mach daraus **200**!
- `'#ff9f1c'` ist eine Farbe (Orange). Probier `'#ff00ff'` (Pink) oder `'#00ffff'` (Türkis).

### 🗺️ Neue Arena

- In `config.js` bei `bigArena` steht `w: 2.4`. Mach **4** daraus: Die 🧪 Riesen-Arena wird 4 Bildschirme breit!

- In `config.js` steht die Liste `arenas`. Kopiert eine Zeile, gebt ihr eine neue `id`, einen `name` und ein `icon`. Mit `image: 'bild.jpg'` wird ein Bild zur Arena, ohne Bild wird der Zauberwald gemalt.

### 🌲 In `forest.js`

- In `initForest()` steht `i < 35` bei den Sternen. Mach **300** daraus für einen Sternenhimmel (nur bei Nacht: `dayMode: false`).
- Bei den Glühwürmchen steht `i < 16`. Wie sieht der Wald mit **100** aus?

---

## 📖 Kleines Wörterbuch

| Wort | Bedeutung |
|---|---|
| **Variable** | Eine beschriftete Schachtel, in der sich der Computer etwas merkt. `let score = 0` heißt: *Schachtel „score", Inhalt 0.* |
| **Funktion** | Ein Rezept mit Namen. `function shootBomb()` beschreibt, *wie* man eine Bombe wirft. Mit `shootBomb()` wird das Rezept gekocht. |
| **Canvas** | Die Leinwand, auf die das Spiel malt. |
| **`ctx`** | Der Pinsel für die Leinwand. `ctx.fillText('🌽', …)` malt einen Mais. |
| **Body** | Ein Körper in der Physik-Welt. Er hat einen Ort, eine Geschwindigkeit und kann anstoßen. |
| **Engine** | Die Physik-Maschine (Matter.js). Sie rechnet aus, wohin alles fliegt und fällt. |
| **Kollision** | Zwei Körper stoßen zusammen. |
| **Partikel** | Ein winziger bunter Punkt. Viele zusammen sehen aus wie eine Explosion. |
| **Wiggle** | Englisch für „wackeln". Die Figuren wackeln kurz, wenn sie werfen oder getroffen werden. |
| **`width` / `height`** | Breite und Höhe des Spielfelds in Pixeln. |
| **`now`** | Die aktuelle Zeit in Millisekunden. Damit weiß das Spiel, wie weit eine Bewegung schon ist. |
| **`//`** | Ein Kommentar. Den liest nur der Mensch, der Computer überspringt ihn. |

---

## 🧩 Wie finden die Dateien einander?

In der [`index.html`](../index.html) stehen ganz unten alle Dateien untereinander. Der Browser liest sie **von oben nach unten**. Alles, was eine Datei anlegt, können die Dateien danach benutzen – wie ein gemeinsamer Werkzeugkasten.

Deshalb gibt es zwei Regeln:

1. **Jeder Name nur einmal.** Wenn zwei Dateien beide `let score` schreiben, streikt der Browser.
2. **`game.js` steht ganz unten.** Sie startet das Spiel – und das geht erst, wenn alle anderen ihr Werkzeug in den Kasten gelegt haben.

---

## 🚀 Eigene Idee?

Du willst etwas Neues einbauen, zum Beispiel einen Schutzschild oder einen zweiten Kobold?

1. Lege eine neue Datei an, z. B. `shield.js`.
2. Trage sie in der `index.html` ein – **vor** `game.js`.
3. Schreib eine Funktion wie `drawShield()` und rufe sie in `gameLoop()` auf.

Viel Spaß beim Ausprobieren! 🌲🧌🌽
