# Waffen prüfen

`node tests/geschosse.cjs` benötigt nur Node und die vorhandene `matter.min.js`.
Prüft alle Figuren mit drei Ladestufen, Zielbindung und freiem Zielen bei wechselnden
Bildraten. Außerdem: Waffenfolge, Cooldown, Explosionen, Freundschutz, Zeit-Schaden,
Erneuern von Effekten, angehaltene interne Zeit-Schaden-Uhr und bisherige Spezial-Bögen.

`node tests/waffen-browser.cjs` prüft beide Zielmodi mit echten Maus- und Touch-
Ereignissen sowie echte Physiktreffer aller Figuren in drei Bildschirmgrößen.
Dafür wird ein vorhandenes Playwright benötigt. Bei externer Installation lassen
sich `PLAYWRIGHT_MODULE` (Modulpfad) und `CHROMIUM_PATH` (Browserpfad) angeben.
Auch `node tests/rewards-browser.cjs` nutzt diese beiden Umgebungsvariablen. Er prüft Siege/Niederlagen beider Modi, exakt 200 Münzen und nur normale Pokale, einmalige Auszahlung, Speicherung, feste Leben, entfernte Pause/Team-Auswahl und kreuzende Waffen.

Der Test öffnet `index.html` direkt; Bildschirmbilder landen im temporären Ordner.

`node tests/profile-stats-browser.cjs` prüft die getrennten Profil-/Einstellungsmenüs, sichere Namensänderung und Speicherung, echte Treffer, Wurfpausen, Lauftempo sowie Karten und Drucktabelle aller zehn Figuren. Nutzt ebenfalls `PLAYWRIGHT_MODULE` und `CHROMIUM_PATH`; blockiert alle Online-Anfragen.

`node tests/loot-browser.cjs` prüft feste Itemzahlen, alle 21 Belohnungen, XP-Verteilung unter freigeschalteten Seltenheiten, alte Kisten, Doppelklickschutz, Freischalten, Upgrades bis Level 16 und Speicherung. Nutzt ebenfalls die beiden Browser-Umgebungsvariablen und blockiert Online-Anfragen.

`node tests/daily-reveal-browser.cjs` prüft Lebenspunkte nach Seltenheit, +0,1 Schaden pro Upgrade nur für eigene Figuren, direkten Spielstart, kompakte Knöpfe, Öffnungsanimation und einzelne Enthüllungen. Außerdem: erste Gratis-Kiste, Sperre bis exakt 24 Stunden, Neuladen und zweiter Tab. Gleiche Browser-Umgebungsvariablen wie oben.

Im Browser zusätzlich `index.html` direkt öffnen: Handy hoch/quer und Laptop.
Zielmodus per Knopf oder Q wechseln. Maus bewegen oder auf dem Handy den Schießknopf
ziehen; gedrückt halten lädt auf, Loslassen wirft. Tab wechselt gebundene Ziele.
Prüfen: Der zweite Finger übernimmt keinen laufenden Schuss; Neustart, feste Leben, fehlende Pause, Figuren im Flugweg,
Wände, Fledermaus-Waffenfolge, Spezialkräfte und Ton nach erstem Tippen.

## Mehrspieler (Phase 0)

`node tests/mp-code.cjs` braucht nur Node: Verbindungsdaten packen, als QR malen, lesen und streng prüfen. Die Beispieltexte für Chrome, Firefox und Safari sind nachgebaut, nicht auf Geräten aufgenommen.

`node tests/pause-statistik-browser.cjs` prüft Pause ⏸️ (Knopf ≥ 44 px, Spieluhr und Bots stehen still, nach dem Weiterspielen keine Wurf-Lawine), Neu starten, Hauptmenü ohne Belohnung, dass nach dem eigenen K.o. alles stehen bleibt (kein Zuschauen mehr), die Runden-Statistik 📊 bei Niederlage (Platz 6 von 6) und Sieg (Platz 1, 5 K.o.s) und den Hauptmenü-Knopf. 844×390 und 1440×900, gleiche Umgebungsvariablen, `SCREENSHOTS=<Ordner>`.

`node tests/riesen-arena-browser.cjs` prüft die Einstellungen ⚙️ (Knöpfe ≥ 44 px, Speichern) und die 🧪 Riesen-Arena: Weltgröße, 3 Gegner, Kamera folgt, Figuren-Knöpfe wandern mit, Wischen mit echtem Touch (umschauen und zurück), Mini-Karte antippen (kein Wurf), Gegner antippen bei verschobener Kamera, Bots in Bewegung, Rangliste bleibt normal groß mit 5 Gegnern. 844×390 und 1440×900, gleiche Umgebungsvariablen. `SCREENSHOTS=<Ordner>` speichert Bilder.

`node tests/mp-verbindung-browser.cjs` verbindet zwei getrennte Chromium-Fenster wirklich per WebRTC; eine nachgebaute Kamera filmt die QR-Codes. mDNS ist dabei ausgeschaltet. Prüft auch „QR-Code speichern“ 💾 und „Bild laden“ 🖼️ (Bildschirmfotos als PNG und grau als JPG, Bild ohne Code), den langsamen Code 🐢 (klein und unscharf gefilmt) und Geräte ohne eigenen Weg. Ein echtes Bluetooth-Netz prüft er nicht. Dauert über eine Minute, weil QR 2 einmal erst nach 60 Sekunden gescannt wird (`MP_SCHNELL=1` lässt das aus). `SCREENSHOTS=<Ordner>` speichert Bilder. Gleiche Browser-Umgebungsvariablen wie oben. **Echte Handys, Safari, Firefox, mDNS und das Klub-WLAN prüft dieser Test nicht:** siehe `WORKSHOP.md`.
