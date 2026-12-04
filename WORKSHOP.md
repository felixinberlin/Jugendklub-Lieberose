# 🎮 Spickzettel für die nächste Runde

## Schnell loslegen

1. `git status --short` prüfen, fremde Änderungen erhalten. Vor dem Workshop den aktuellen Stand von GitHub holen; nicht erst beim Live-Deploy merken, dass main weiter ist.
2. `./serve.sh 8123` starten. Die Vorschau unter `http://localhost:8123` und den QR-Code für die echte Spieladresse bereithalten.
3. Ein echtes Handy testen: Ton nach erstem Tippen, Antippen zum Werfen, Ziehen zum Ausweichen, Spezialknopf, Neustart. Auch quer halten.
4. Einen Wunsch nach dem anderen umsetzen. Kurze deutsche Kommentare zum Mitlesen geben, ungefähr alle 20–30 Sekunden.

## Wo kommt der Wunsch hin?

| Wunsch | Einstieg | Dabei beachten |
|---|---|---|
| Andere Wurfsache, Stärke, Tempo | `js/config.js` → `waffenProfile` | Neue Waffen: [WAFFEN.md](WAFFEN.md). Flugplan in `geschosse.js`, Explosionen/Feuer/Gift in `trefferfolgen.js`. |
| Neue Spezialkraft | `SPECIALS` in `js/specials.js` | `name`, `icon`, `use(name)`, `desc()`; Knopf und Computer nutzen die Liste. Aktuell eine Kraft pro Figur. Mehrere auswählbare Kräfte brauchen eine Erweiterung. |
| Fliegende Spezialwaffe | `js/special-weapons.js`, normales Vorbild: `launchArc` in `js/bombs.js` | `targetOf`, `everyoneExcept` und `MINI_BIT` nutzen; Schaden über `applyHit`. `special: true` verhindert Aufladen durch die Spezialattacke selbst. |
| Schutz, Verwandlung, Bewegung | `js/special-moves.js` | Effekt aktualisieren; Zustand bei Neustart und K.o. aufräumen. |
| Neuer Knopf oder Erklärung | `js/special-ui.js` | Deutsch, mindestens 44×44 Pixel. Erklärungen lesen echte Werte aus config.js. |
| Neue Arena / Arena größer | `arenas` und `bigArena` in `js/config.js` | Bild-Arena: `image`, Wald: `dayMode`. Größe nur über die Einstellung „Riesig“; die Rangliste bleibt immer normal groß. |
| Neue Einstellung im Menü | `SETTING_CHOICES` in `js/einstellungen.js` + Zeile in `SETTING_ROWS` (`js/einstellungen-menue.js`) | Im Spiel immer `setting(key)` lesen: In der Rangliste gilt dann automatisch der Standard. |
| Einsammelbares Extra (Gadget) | `GADGETS` in `js/gadgets.js` | `icon`, `color`, `text()`, `use(name, now)`; Häufigkeit und Stärke in `config.js` → `gadgets`. |
| Mehr Runden oder Gegner | `levels` / `teamLevels` in config.js | Bestehende Schwierigkeit als Ausgangspunkt nehmen. |
| Figur steigt auf / neue Fähigkeit freischalten | Neues Konzept, z. B. `js/upgrades.js` | Runden-Level und Figuren-Stufe unterscheiden. Festlegen, was nach Sieg, Niederlage und Neustart bleibt; zunächst nur im Arbeitsspeicher. |

## Erkenntnisse aus der Durchsicht

- Klassische Skripte teilen globale Namen. Syntaxprüfung pro Datei findet doppelte Namen zwischen Dateien nicht: zusätzlich im Browser laden, auch per `file://`.
- Team-Gegner sind Kopien mit `kind`. Immer `kindOf`, `actorCfg`, `actorBtn` nutzen. Kopien haben keinen eigenen HTML-Knopf.
- `startGame(keepCharge)` entfernt Kopien, setzt Kräfte zurück und baut Teams neu. Nur beim Weitergehen bleibt die eigene Ladung erhalten. Neue Effekte müssen in diesen Ablauf passen.
- Spezialkräfte sind jetzt nach Waffen, Bewegung, Steuerung und Anzeige aufgeteilt. Neue Funktionen dort ergänzen, statt die Zentrale wieder wachsen zu lassen.
- Ein neuer Body in `fallingBodies` braucht passende `customData`: `updateBombs` erwartet diese. Ein Sammel-Extra ohne Bomben-Lebensdauer braucht eine eigene Ablaufzeit, damit es nicht ewig herumliegt.
- Die Physik läuft vor den Kraft-Updates. Nach dem K.o. endet die Runde; Prüfungen direkt nach Spielstart durchführen und Computerwürfe bei gezielten Eingabetests ausschalten.
- Prüfung des Codes ersetzt keinen echten Handytest. Safari, kleine Finger und das WLAN vor Ort bleiben ein eigener Check.
- Vorbereitung und interne Pflege bleiben aus den Credits. Nur tatsächlich umgesetzte Kinderwünsche bekommen eine Zeile und eine neue Version.

## Kurzer Prüfablauf pro Wunsch

`for f in js/*.js; do node -c "$f" || break; done` und `git diff --check`.

Bei Waffen zusätzlich `node tests/geschosse.cjs`. Werte und Erweiterungsbeispiele:
[WAFFEN.md](WAFFEN.md); Browser-Prüfung: [tests/README.md](tests/README.md).

Dann im Browser: 390×760, 844×390 und 1440×900; Konsole prüfen, neue Funktion direkt auslösen, Team-Kopie mitprüfen, Neustart prüfen. Bei Kräften zusätzlich Aufladen und Weiter ins nächste Level prüfen.

Vor `./deploy.sh "Beschreibung"` den Git-Status ansehen: Das Skript nimmt alle Änderungen auf. Erst nach erfolgreichem Push und kurzer Wartezeit zum Aktualisieren auffordern.

## Ideen für einen entspannten Start

- Zwei Handys bereitlegen: eines bleibt im Spiel, eines lädt Änderungen neu.
- Drei kurze Ideenkarten anbieten, falls niemand anfangen mag: „Schutzschild 🛡️“, „Eiswurf ❄️“, „Turbo-Stern ⭐“. Die Kinder entscheiden, was daraus wird.
- Einen Wunsch bauen, gemeinsam ausprobieren, danach den nächsten nehmen.
- Einen bekannten funktionierenden Git-Stand vor dem Workshop notieren. Bei einem Problem zuerst lokal reparieren und testen.

## 📱🤝📱 Mehrspieler, Phase 0: Klappt die Verbindung?

Seite: **https://jugendklub.vercel.app/mehrspieler-test** (am Spiel selbst ist noch nichts geändert)

**Nicht abtippen, sondern scannen:** https://jugendklub.vercel.app/mehrspieler-test/qr-link.png auf dem Beamer öffnen und mit der normalen Handy-Kamera scannen. Im Spiel gibt es noch keinen Knopf dafür. Beim Tippen alles kleinschreiben: `/Mehrspieler-Test` gibt einen 404.

1. Beide Geräte ins **selbe WLAN**, Seite öffnen, Kamera erlauben.
2. Gerät A: **Raum öffnen** → QR 1. Gerät B: **Mitspielen** → QR 1 scannen → QR 2.
3. Gerät A: **Jetzt QR 2 scannen** → verbunden! Emojis schicken und Werte ablesen. Danach **Beenden**.

**Im Klub-WLAN und im Handy-Hotspot testen, jeweils 5 Versuche:** Android ↔ Android, iPhone ↔ iPhone, Android als Raum + iPhone, iPhone als Raum + Android, Laptop ↔ Handy. Was es nicht gibt, einfach auslassen.
Zusätzlich je einmal: QR 2 erst nach 60 Sekunden scannen. Nach dem Laden der Seite das Internet trennen (WLAN bleibt an). Eine Verbindung 5 Minuten offen lassen (🏆 erscheint).

| Netz | Raum (Gerät + Browser) | Mitspieler (Gerät + Browser) | Klappt (von 5) | Längste Zeit | Wege A / B (IPv4, mDNS) | Ping Mitte / langsam | Verlust | 5 min? |
|---|---|---|---|---|---|---|---|---|
| | | | | | | | | |

✅ **Weiter mit Phase 1:** In mindestens einem vor Ort nutzbaren Netz klappt jede vorhandene Kombination in mindestens 4 von 5 Versuchen in unter 45 Sekunden, der Ping liegt meist unter 80 ms, und die Verbindung hält 5 Minuten.
❌ **Sonst:** Nicht umbauen, sondern mit dem Betreuer entscheiden. Klappt nur das Klub-WLAN nicht, trennt es vermutlich die Geräte voneinander (Client-Isolation, oft bei Gäste-WLAN). Dagegen hilft ein anderes Netz, aber kein Raum-Code.

**🔵 Bluetooth-Netz (nur mit Betreuer, kann mobile Daten verbrauchen und Geld kosten):** Auf der Testseite **Bluetooth** wählen und der Anleitung folgen. Seite vorher auf beiden Geräten öffnen, auf dem verbundenen Gerät das WLAN ausschalten. Die Auswahl zeigt nur die Anleitung und kommt ins Protokoll. Sie schaltet nichts um und beweist nicht, dass Bluetooth wirklich benutzt wird. Laut Apple geht iPhone → Computer, laut Google Android → Handy/Computer (nicht Mac ab macOS Monterey). Den Anbieter vorher fragen, ob Hotspot erlaubt ist. Eigene Zeile in der Tabelle, danach alles ausschalten.

**🐢 Laptop erkennt das Handy nicht?** Auf dem **Handy** unter dem QR-Code auf **Langsamer Code** tippen: mehrere einfache Codes mit großen Kästchen, der Laptop sammelt alle Teile. Handy in die Bildmitte halten, bei Unschärfe weiter weg. Beide Geräte müssen die Seite vorher neu laden.

**🖼️ Laptop-Kamera erkennt gar nichts?** Auf dem Laptop **Mitspielen** wählen, das Handy öffnet den Raum. Auf dem Handy **„💾 QR-Code speichern“** tippen (oder ein Bildschirmfoto von QR 1 machen) und per Kabel, Bluetooth oder Quick Share/AirDrop zum Laptop schicken, **nicht per Mail, Chat oder Cloud** (Verbindungsdaten gehen an keinen Server). Am Laptop **„Kamera klappt nicht? Bild laden“** und das Foto wählen. Das Handy scannt dann QR 2 vom Laptop-Bildschirm. QR 1 läuft nicht ab, darum diese Richtung. Danach das Foto auf beiden Geräten löschen. Prüft die Verbindung, nicht die Kamera: im Protokoll vermerken.

**Kamera liest schlecht (z. B. am Laptop)?** Helle Handys blenden die Kamera. Der QR-Code wechselt deshalb nach 5 Sekunden von allein zu Grau und dann zu Dunkel. Ruhig halten und einmal alle drei Stufen abwarten (ca. 11 Sekunden). Außerdem: weg von Lampe und Fenster, Handy leicht kippen, Display dunkler stellen.

Die Ping-Werte zeigen Hin- und Rückweg. Die Werte verschwinden beim Schließen der Seite, also vorher eintragen. **Keine Namen und keine IP-Adressen notieren.** Vor jedem Workshop kurz prüfen, ob Chrome für WebRTC im lokalen Netz inzwischen eine Erlaubnis verlangt.
