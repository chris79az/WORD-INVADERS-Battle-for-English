# Grafikbibliothek

Diese Bibliothek sammelt eigene Grafiken für **WORD INVADERS – Battle for English**. Die erste Lieferung richtet sich nach der [aktuellen HTML-Demo](demo/index.html) mit freier Schiffssteuerung, Wortboni und dem Räum-Effekt.

## Grafiken für die nächste Demo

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

Rumpf-Sprites haben einen gleichen Bildmittelpunkt. Triebwerk, Neigung, Schadensmarkierungen und Waffen sind eigene Canvas-Ebenen, die sich mit dem Schiff bewegen. Bei zwei Leben sind erste Spuren am Rumpf zu sehen. Bei einem Leben kommen eine dunkle Schadensfläche und Funken hinzu. Der Doppellaser fährt seitlich aus und hat eigene Mündungsblitze. Explosion und Druckwelle laufen als kurze Effekte im Spiel.

## Gemalte Schiffsvarianten

Die Varianten sind transparent freigestellte PNGs mit 128 × 128 px, identischem Bildmittelpunkt und einheitlichem Rand. Die Flugrichtung ist in der Grafik festgelegt. Alle vier wurden auf dunklem Hintergrund bei 36 px betrachtet.

| Variante | Rolle und Silhouette | Datei |
| --- | --- | --- |
| Scout | Wendiges Spielerschiff mit schlanker Spitze und geschwungenen Flügeln, Nase nach oben | [player-scout.png](assets/ships/variants/player-scout.png) |
| Kanonenboot | Schwereres Spielerschiff mit zwei breiten Seitengondeln, Nase nach oben | [player-heavy.png](assets/ships/variants/player-heavy.png) |
| Stachel | Flacher olivgrüner Gegner mit gegabelter Spitze, Nase nach unten | [enemy-stinger.png](assets/ships/variants/enemy-stinger.png) |
| Bollwerk | Kompakter gepanzerter Gegner mit breiten Schultern und stumpfem Bug nach unten | [enemy-bulwark.png](assets/ships/variants/enemy-bulwark.png) |

Die PNGs wurden mit dem eingebauten ImageGen ausgehend vom vorhandenen gemalten Stilentwurf erstellt. Gemeinsame Vorgaben waren senkrechte orthografische Draufsicht, geschichtete Metallplatten, starke Silhouetten und transparenter Hintergrund. Alle vier sind seit Demo_V11 im Spiel; die älteren `-painted`-Sprites nutzt nur noch das Archiv.
