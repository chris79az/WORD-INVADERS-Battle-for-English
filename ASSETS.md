# Grafikbibliothek

Diese Bibliothek sammelt eigene Grafiken für **WORD INVADERS – Battle for English**. Die erste Lieferung richtet sich nach der [aktuellen HTML-Demo](demo/index.html) mit freier Schiffssteuerung, Wortboni und dem Räum-Effekt.

## Demo_V26

### 28.12.2026 – Integrierte Konsole, Gegner-VFX und Wracks (iOS)
Eigene generierte Originalmotive; Alpha-WebP, passend zur vorhandenen Cyan-/Metallästhetik. Die neue Konsole ist eine zusammenhängende Bildkomposition mit drei horizontalen Slices. Keine eingebrannten Wörter, Punkte oder Werte. Das alte Radar-PNG und die alten intakten Hintergrundschiffe bleiben als historische Referenzen, werden im neuen iOS-Lauf nicht gezeichnet.

| Grafik | Maße | Zweck |
|---|---|---|
| [console-top.webp](ios/Artwork/console-top.webp) | 1500 × 370 | Seitliche Streben und obere abgeschrägte Displayeinfassung |
| [console-glass.webp](ios/Artwork/console-glass.webp) | 1500 × 55 | Gerade Glaszone inkl. Metallseiten; dynamisch in der Höhe anpassbar |
| [console-base.webp](ios/Artwork/console-base.webp) | 1500 × 75 | Untere Displayeinfassung und bündiger Metallsockel |
| [enemy-effects](ios/Artwork/enemy-effects/) | 6 × 384 × 384 | Feuerball, Splitterexplosion, Plasma, Sekundärblitz, Schockring und Rauch |
| [wrecks](ios/Artwork/wrecks/) | 4 × 550 × 543 | Zerbrochener Kreuzer, zerstörte Ringstation, aufgerissener Frachter, lose Rumpftrümmer |

Die CSS-Slices werden lokal als Bilddateien eingebunden ([cockpit.css](ios/cockpit.css)). [flight.js](ios/flight.js) lädt und animiert die Effekt-/Wrack-Texturen inklusive vorhandener Boss-Assets; [package-game.mjs](ios/package-game.mjs) bindet sie automatisch mit Alpha in die WKWebView ein (CSS-Slices nicht als Daten-URL doppeln). Weder die bestehende Boss-Grafik noch die Langstreckenbilder wurden ersetzt. Gestaltung im Simulator noch nicht abgenommen.

### Bisherige Grafikpakete (historisch)

**28.12.2026 · App-Icon / Name / Einstieg:** Christoph hat Variante 2 (mittlerer Entwurf) gewählt: rot-weißer Sternjäger, mehrschichtiger cyanfarbener Ring, orangefarbener Antrieb. Unverändertes Motiv aus dem Vergleichsbild ausgeschnitten und als RGB-PNG auf 1024 × 1024 px skaliert; keine eingemalte Eckmaske. Nativer Anzeigename `WORD INVADERS`, vollständiger Titel `WORD INVADERS – Battle for English` im Cockpit. Kurzer iOS-Flughinweis während Profil-/Schiffsauswahl: Steuerung und Auto-Feuer, Wortbonus/Korrektur sowie Boss-Schildcode; auf Pause ausgeblendet. Web-Ansicht und Spielregeln unverändert. Kein Simulatorlauf, Build oder TestFlight-Upload in diesem Auftrag. App Store Connect separat: Name `WORD INVADERS`, Untertitel `Battle for English` gewünscht; externer Status separat bestätigen. [App-Icon](ios/App/Assets.xcassets/AppIcon.appiconset/AppIcon.png).

**Boss-Grafiken (28.12.2026):** Vorhandenes [capital.webp](ios/Artwork/capital.webp) 550 × 550 px mit Alpha; sechs neue freigestellte [Effekt-WebPs](ios/Artwork/boss-effects/) je 384 × 384 px: [Schild](ios/Artwork/boss-effects/shield.webp), [Schildrisse](ios/Artwork/boss-effects/shield-cracked.webp), [Treffer](ios/Artwork/boss-effects/impact.webp), [Feuer](ios/Artwork/boss-effects/fire.webp), [Rauch](ios/Artwork/boss-effects/smoke.webp), [Explosion](ios/Artwork/boss-effects/explosion.webp). Originalentwürfe, transparente Grafikebenen, Laufzeit-Animationen und vorhandene Wrackteile für Zerstörung in [ios/boss.js](ios/boss.js). Noch ungeprüft.

**28.12.2026 · Unteres Cockpit-Display:** Festes, metallisch eingefasstes Glasdisplay als Bestandteil der Radarkonsole. Übersetzung steht separat vom Punkte-/Bonustext; alle Inhalte umbrechen vollständig, auch sehr lange Wörter. Normalerweise mindestens 56 CSS-Pixel Höhe (bzw. 13,5 % der Displaybreite), bei Bedarf wächst das Display ohne Abschneiden; das Spielgebiet wird automatisch an die gemessene Höhe angepasst. Bestehende Radar-Grafik und Streben bleiben unten verankert. Neutrale Meldungen erscheinen ebenfalls; bei einer leeren Meldung bleibt das Display leer sichtbar. Nur iOS, keine Lernregeländerung. Nach Christophs Gerätefeedback umgesetzt, noch nicht im Simulator geprüft und nicht hochgeladen. [CSS-Cockpitrahmen](ios/cockpit.css).

**iOS-Langstrecke 3:50:** Zwölf eigenständige Weltraumabschnitte mit Planeten, Monden, Galaxien und mehrfarbigen Nebeln. Gesamtformat exakt 540 × 9.000 px ([zusammenhängende Vorlage](reference/long-sky-3x50.webp)), im Spiel zwölf [540 × 750-WebP-Kacheln](ios/Artwork/long-sky/) mit je 60 px eingerechneter Überblendung, auch am zyklischen Übergang. Keine Spiegelwiederholung. 19 Spieleinheiten/s, rund 316 s pro Strecke bei 360 Einheiten Breite. Vier wiederverwendete Bildobjekte, keine zusätzliche GUI. Die eigenständigen Großschiffe und Trümmer bleiben getrennte, schnellere Parallax-Ebenen. Die ursprüngliche Nebeltextur ist nicht mehr aktiv. Alle zwölf komprimierten Kachelnähte wurden gemessen (mittlerer Farbunterschied der angrenzenden Pixelzeilen jeweils unter 0,85 %) und alle zwölf Bildabschnitte im [bestandenen Simulatorlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274) aufgenommen.

**Neue iOS-Parallax-Kulisse (Originalentwürfe, ImageGen):** [Nebel](ios/Artwork/nebula.webp) 800 × 1200 px, [Großkampfschiff](ios/Artwork/capital.webp), [Orbitalstation](ios/Artwork/station.webp), [Forschungskreuzer](ios/Artwork/explorer.webp) und [Wrackteile](ios/Artwork/wreckage.webp), je 550 × 550 px mit Alpha. Die Objekte sind reine Hintergrunddekoration, keine Gegner/Hindernisse. Keine Franchise-Schiffe oder Logos. Die fünf komprimierten Assets belegen zusammen weniger als 320 KiB.

**iOS-Flug-Effekte (eigene Vorlage, Alpha-PNG):** [Wortkapsel](ios/Artwork/word-capsule.png) 768 × 284, [Andockring](ios/Artwork/dock-ring.png) 384 × 158, [orange Laser](ios/Artwork/laser-orange.png) 86 × 192, [cyan Laser](ios/Artwork/laser-cyan.png) 85 × 192, [orange Triebwerk](ios/Artwork/exhaust-orange.png) 96 × 192 und [cyan Triebwerk](ios/Artwork/exhaust-cyan.png) 98 × 192. Echtes Alpha, keine eingebauten Wörter, keine Spielmechanikänderung. Wortkapsel, orange Effekte und ursprünglicher Ring waren im [letzten grünen Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062) sichtbar. Cyan-Effekte, vergrößerter Ring und Wortkorrektur sind noch nicht abgenommen.

[HUD-Rahmen iOS](ios/Artwork/hud-frame.png) · 1350 × 380 px, PNG mit Alpha. Neu aus der eigenen freigegebenen Cockpit-Vorlage generiert: realistische metallische Bezel mit drei leeren Anzeigen und leerem Wortfeld. Werte bleiben dynamisch.

[Radarkonsole iOS](ios/Artwork/radar-frame.png) · 1749 × 470 px, PNG mit Alpha. Zusammenhängende, niedrige Radarkonsole und zwei seitliche Streben; echte transparente Fensterflächen. Beide PNGs werden lokal als CSS-Bilder genutzt; im [letzten grünen Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062) waren sie sichtbar, Radar bündig und ca. 69 % der Displayhöhe als zentrales Sichtfeld frei.

[Obere Cockpit-Abdeckung](ios/Artwork/canopy.png) · 2172 × 724 px. Das iPhone maskiert nur die Metallstreben des Motivs als transparenten oberen Rahmen. Die Geräteabstände werden unabhängig davon berücksichtigt.

[Motiv für das iPhone-Cockpit](ios/Artwork/flight.png) und [Sternorbit](ios/Artwork/space.png) · jeweils 852 × 1846 px. Das ursprüngliche iOS-Motiv bleibt Referenz; Scout und Standardgegner werden als bewegliche Grafiken daraus ausgeschnitten; die Wortkapsel und Flug-Effekte nutzen die separaten Alpha-PNGs oben. Der iOS-Rahmen nutzt HUD-/Radar-PNGs und die obere Canopy-Maske. Der Orbit enthält keine fest eingezeichneten Spielobjekte.


[Sternjäger-Cockpit](assets/entwuerfe/demo-v26/cockpit.jpg) · 852 × 682 px, JPEG. Obere Konsole und unteres Radar aus dem ausgewählten eigenen GUI-Entwurf. Die Demo zeigt beide Ausschnitte getrennt und überlagert die Anzeigen mit den aktuellen Spielwerten.

[Zweites Trümmerfeld](demo/index.html) · Phaser zeichnet Sterne, Mondrand, Stationswrack und lose Trümmer auf einer Fläche von 360 × 720 Einheiten. Die großen Objekte liegen in den äußeren 80 Einheiten jeder Seite.

Die iOS-Fassung zeichnet in [flight.js](ios/flight.js) zwei durchlaufende Wrack- und Trümmergruppen vor derselben Orbitkulisse. Die Sterne ziehen langsamer vorbei. Der Scout nutzt die vorhandene freigestellte Grafik in 46 × 28 Spieleinheiten.

## Entwürfe für Demo_V22

Die drei Originalentwürfe wurden mit ImageGen erstellt. Der Build übernimmt sie für Demo_V22. Die [To-do-Liste](docs/DEMO-V22.md) beschreibt den Einsatz.

| Datei | Format | Bildvorgabe |
| --- | --- | --- |
| [wortkapsel.png](assets/entwuerfe/demo-v22/wortkapsel.png) | 1536 × 1024 px, PNG mit Alpha | Violette Kapsel in Draufsicht, freies dunkles Wortfeld und klarer türkiser Andockring nach dem freigegebenen visuellen Entwurf. |
| [sternorbit.webp](assets/entwuerfe/demo-v22/sternorbit.webp) | 887 × 1774 px, WebP | Dunkler Orbit im Hochformat mit Mondrand links oben und ruhigem Zentrum. |
| [truemmerfeld.webp](assets/entwuerfe/demo-v22/truemmerfeld.webp) | 887 × 1774 px, WebP | Dunkles Trümmerfeld im Hochformat, großes Stationswrack rechts, freie Passage links davon. |

## Frühere Vorgaben für die Demo-Grafik

| Grafik | Wofür sie da ist | Vorgeschlagene Datei |
| --- | --- | --- |
| Spielerschiff | Helle, nach oben gerichtete Silhouette, die auch unter dem Daumen schnell wiederzufinden ist | [player-painted.png](assets/ships/player-painted.png) |
| Standardgegner | Klar unterscheidbare Silhouette und Farbe. Ein Gegnertyp reicht für den ersten Satz. | [enemy-standard-painted.png](assets/ships/enemy-standard-painted.png) |
| Wortkapsel | Durchscheinender Rahmen mit einer ruhigen Fläche für die englische Übersetzung. Derselbe Rahmen für richtige und falsche Wörter. | `pickups/word-capsule.png` |
| Weltraum-Hintergrund | Dunkles Sternenfeld fürs Hochformat. Kleine Geschosse und Wortbeschriftungen bleiben gut erkennbar. | `backgrounds/starfield.webp` |
| Treffer und Explosion | Kurzer Trefferblitz und kleine Explosion, wiederverwendbar für einzelne Treffer und gleichzeitig zerstörte Gegner | `effects/hit.png`, `effects/explosion.png` |

Das **erste Grafikpaket** besteht aus Spielerschiff, Standardgegner und Wortkapsel. Der vorhandene Sternenhimmel, das Auto-Feuer, die Gegnerschüsse und die Partikeleffekte können bis zur nächsten Überarbeitung weiter im Canvas gezeichnet werden. Das englische Wort wird zur Laufzeit als Text über die Kapsel gesetzt.

## Vorgaben für die Dateien

Die Exportgrößen sind Startwerte. Die Anzeigegrößen beziehen sich auf das logische Spielfeld der HTML-Demo.

| Grafik | Exportgröße | Anzeige im Spiel | Format |
| --- | --- | --- | --- |
| Spielerschiff | 128 × 128 px | ca. 36 px sichtbares Motiv | PNG mit Transparenz |
| Standardgegner | 128 × 128 px | ca. 36 px sichtbares Motiv | PNG mit Transparenz |
| Wortkapsel | 240 × 90 px | ca. 78 × 29 px | PNG mit Transparenz |
| Sternenhintergrund | 1200 × 2400 px | füllt das Spielfeld im Hochformat | WebP |
| Trefferblitz | 64 × 64 px | ca. 20 × 20 px | PNG mit Transparenz |
| Explosion | 128 × 128 px pro Einzelbild | ca. 40–60 px | PNG mit Transparenz |

- **Schiffe:** Orthografische Draufsicht. Das Spielerschiff zeigt nach oben, der Gegner nach unten. Die gemalten Sprites wurden mit ImageGen nach einer eigenen Stilvorlage für dieses Projekt erstellt. Die früheren SVG-Entwürfe liegen daneben in der Bibliothek.
- **Wortkapsel:** Die englische Beschriftung setzt die Demo selbst. Die Form mit der längsten vorgesehenen Übersetzung prüfen.
- **Hintergrund:** Motiv und wichtige Details mit Abstand zum Rand platzieren, damit der Zuschnitt auf verschiedenen Bildschirmhöhen funktioniert.
- **Dateinamen:** Kleinbuchstaben und Bindestriche. Die Dateien liegen unter `assets/`. Die Unterordner werden angelegt, sobald die ersten Dateien da sind.
- **Herkunft:** Pro Grafik hier den Dateipfad, die Quelle oder den Ersteller und gegebenenfalls die Lizenz festhalten. Eigene Entwürfe mit eigenständigen Schiffsformen verwenden.

## Später

Weitere Gegnertypen, bessere Triebwerksanimation, ein eigener Impuls für den Räum-Effekt, Titelbild und App-Icon. Die Wortkapsel und die Formen von Spieler- und Gegnerschiff sollten zuerst in der Demo ausprobiert werden.

## Animation in der HTML-Demo

Rumpf-Sprites haben einen gleichen Bildmittelpunkt. Triebwerk, Neigung, Schadensmarkierungen und Waffen sind eigene Grafikebenen, die sich mit dem Schiff bewegen. Bei zwei Leben sind erste Spuren am Rumpf zu sehen. Bei einem Leben kommen eine dunkle Schadensfläche und Funken hinzu. Der Doppellaser fährt seitlich aus und hat eigene Mündungsblitze. Explosion und Druckwelle laufen als kurze Effekte im Spiel.

## Gemalte Schiffsvarianten

Die Varianten sind transparent freigestellte PNGs mit 128 × 128 px, identischem Bildmittelpunkt und einheitlichem Rand. Die Flugrichtung ist in der Grafik festgelegt. Alle vier wurden auf dunklem Hintergrund bei 36 px betrachtet.

| Variante | Rolle und Silhouette | Datei |
| --- | --- | --- |
| Scout | Wendiges Spielerschiff mit schlanker Spitze und geschwungenen Flügeln, Nase nach oben | [player-scout.png](assets/ships/variants/player-scout.png) |
| Kanonenboot | Schwereres Spielerschiff mit zwei breiten Seitengondeln, Nase nach oben | [player-heavy.png](assets/ships/variants/player-heavy.png) |
| Stachel | Flacher olivgrüner Gegner mit gegabelter Spitze, Nase nach unten | [enemy-stinger.png](assets/ships/variants/enemy-stinger.png) |
| Bollwerk | Kompakter gepanzerter Gegner mit breiten Schultern und stumpfem Bug nach unten | [enemy-bulwark.png](assets/ships/variants/enemy-bulwark.png) |

Die PNGs wurden mit dem eingebauten ImageGen ausgehend vom vorhandenen gemalten Stilentwurf erstellt. Gemeinsame Vorgaben waren senkrechte orthografische Draufsicht, geschichtete Metallplatten, starke Silhouetten und transparenter Hintergrund. Alle vier sind seit Demo_V11 im Spiel; die älteren `-painted`-Sprites nutzt nur noch das Archiv.

## Flotte nach der bereitgestellten Konzeptgrafik

Zehn neu visualisierte Schiffe in senkrechter Draufsicht. Die Spiel-Sprites sind transparente PNGs mit 128 × 128 px, gemeinsamem Mittelpunkt und Nase nach oben. Für einen Gegner, der nach unten fliegt, kann die Spiellogik das Sprite um 180° drehen. Die Rollen dienen der Gestaltung und legen noch keine Spielwerte fest.

| Schiff | Rolle | Datei |
| --- | --- | --- |
| Viper-X | Abfangjäger | [01-viper-x.png](assets/ships/fleet/01-viper-x.png) |
| Shadow Raven | Stealth-Aufklärer | [02-shadow-raven.png](assets/ships/fleet/02-shadow-raven.png) |
| Vanguard-MK4 | Schwerer Jäger | [03-vanguard-mk4.png](assets/ships/fleet/03-vanguard-mk4.png) |
| Thunderbolt | Kanonenboot | [04-thunderbolt.png](assets/ships/fleet/04-thunderbolt.png) |
| Solaris EX-9 | Erkundungsjäger | [05-solaris-ex-9.png](assets/ships/fleet/05-solaris-ex-9.png) |
| Crimson Reaper | Plasma-Bomber | [06-crimson-reaper.png](assets/ships/fleet/06-crimson-reaper.png) |
| Titan Siege | Belagerungsschiff | [07-titan-siege.png](assets/ships/fleet/07-titan-siege.png) |
| Phoenix PH-3 | Unterstützung / ECM | [08-phoenix-ph-3.png](assets/ships/fleet/08-phoenix-ph-3.png) |
| Apex Hunter | Agiler Skirmisher | [09-apex-hunter.png](assets/ships/fleet/09-apex-hunter.png) |
| Drake Sentinel | Schwerer Verteidiger | [10-drake-sentinel.png](assets/ships/fleet/10-drake-sentinel.png) |

**Herkunft:** Mit ImageGen anhand der vom Nutzer bereitgestellten Flottenübersicht neu gezeichnet. Das Downloadpaket enthält zusätzlich transparente Master mit 1024 × 1024 px für weitere Grafikarbeit. Die Sprites wurden bei 36 px auf dunklem Hintergrund verglichen.

## Motive aus den drei bereitgestellten Übersichtstafeln

Diese 30 PNGs stammen direkt aus den vom Nutzer bereitgestellten Tafeln. Die Schiffe sind freigestellt. Farbe, Form und Orientierung der Motive wurden aus den Vorlagen übernommen. Die Dateien haben ihre jeweiligen Ausschnittmaße und enthalten einen Alphakanal.

Seit Demo_V12 im Spiel: nur die eigenen Entwürfe (Standard 07–10, Elite 08–10, Boss 08–10). Die übrigen sind Schiffe aus Star Wars und Star Trek und bleiben aus dem Spiel.

- [Standardgegner](assets/ships/boards/01-standard/) · 10 PNGs
- [Elite-Gegner und Minibosse](assets/ships/boards/02-elite/) · 10 PNGs
- [Bossgegner](assets/ships/boards/03-bosse/) · 10 PNGs

Die Tafeln enthalten eigene Arcade-Entwürfe und benannte Franchise-Motive. Für die spätere Auswahl und Verwendung gelten die Herkunfts- und Rechtevorgaben in [AGENTS.md](AGENTS.md).

## Wortkapsel seit Demo_V14

- [Metallrahmen, transparentes PNG, 240 × 90 px](assets/pickups/word-capsule-frame.png)
- [Energiekern, transparentes PNG, 64 × 64 px](assets/pickups/word-energy-core.png)

Aus den vom Nutzer gelieferten Gemini-Vorlagen exportiert.

## iOS-Andockring

[Segmentierter transparenter Andockring](ios/Artwork/dock-ring.png): vorhandenes Originalmotiv bleibt unverändert. Die Darstellung ist jetzt 46 × 27,6 logische Einheiten statt 40 × 19,2; der logische Andockradius bleibt 16. Simulator-Sichtprüfung noch offen.
