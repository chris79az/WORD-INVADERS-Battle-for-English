# Grafikbibliothek

Diese Bibliothek sammelt eigene Grafiken für **WORD INVADERS – Battle for English**. Die erste Lieferung richtet sich nach [Demo_V8](reference/demo/Demo_V8.html) mit freier Schiffssteuerung, Wortboni und dem Räum-Effekt.

## Grafiken für die nächste Demo

| Grafik | Wofür sie da ist | Vorgeschlagene Datei |
| --- | --- | --- |
| Spielerschiff | Helle, nach oben gerichtete Silhouette, die auch unter dem Daumen schnell wiederzufinden ist | `ships/player.png` |
| Standardgegner | Klar unterscheidbare Silhouette und Farbe. Ein Gegnertyp reicht für den ersten Satz. | `ships/enemy-standard.png` |
| Wortkapsel | Durchscheinender Rahmen mit einer ruhigen Fläche für die englische Übersetzung. Derselbe Rahmen für richtige und falsche Wörter. | `pickups/word-capsule.png` |
| Weltraum-Hintergrund | Dunkles Sternenfeld fürs Hochformat. Kleine Geschosse und Wortbeschriftungen bleiben gut erkennbar. | `backgrounds/starfield.webp` |
| Treffer und Explosion | Kurzer Trefferblitz und kleine Explosion, wiederverwendbar für einzelne Treffer und gleichzeitig zerstörte Gegner | `effects/hit.png`, `effects/explosion.png` |

Das **erste Grafikpaket** besteht aus Spielerschiff, Standardgegner und Wortkapsel. Der vorhandene Sternenhimmel, das Auto-Feuer, die Gegnerschüsse und die Partikeleffekte können bis zur nächsten Überarbeitung weiter im Canvas gezeichnet werden. Das englische Wort wird zur Laufzeit als Text über die Kapsel gesetzt.

## Vorgaben für die Dateien

- **Schiffe und Effekte:** PNG mit transparentem Hintergrund. Für erste Schiffsentwürfe sind 128 × 128 px eine brauchbare Arbeitsgröße. Die Silhouette im Spiel auf schmaler iPhone-Ansicht prüfen.
- **Wortkapsel:** PNG mit transparentem Hintergrund und genügend heller Schriftfläche für längere Wörter. Vor der Abnahme mit der längsten vorgesehenen Übersetzung prüfen.
- **Hintergründe:** WebP im Hochformat, mit genug Spielraum für den Zuschnitt bei verschiedenen Bildschirmhöhen.
- **Dateinamen:** Kleinbuchstaben und Bindestriche. Die Dateien liegen unter `assets/`. Die Unterordner werden angelegt, sobald die ersten Dateien da sind.
- **Herkunft:** Pro Grafik hier den Dateipfad, die Quelle oder den Ersteller und gegebenenfalls die Lizenz festhalten. Eigene Entwürfe mit eigenständigen Schiffsformen verwenden.

## Später

Weitere Gegnertypen, bessere Triebwerksanimation, ein eigener Impuls für den Räum-Effekt, Titelbild und App-Icon. Die Wortkapsel und die Formen von Spieler- und Gegnerschiff sollten zuerst in der Demo ausprobiert werden.
