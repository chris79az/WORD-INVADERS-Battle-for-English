# Demo_V22 – To-do-Liste

Diese Seite dokumentiert die historische Umsetzung von Demo_V22. Die Live-Version ist V25. Funksprüche sind seit V24 deaktiviert. Die [Roadmap](ROADMAP.md#aktuelle-html-demo-und-nächste-schritte) hält die aktuellen Vorschläge fest. Bei V22 gab es einen Browser-Test in iPhone-Emulation. Der Einhandtest auf einem echten iPhone steht noch aus.

1. **Wortkapsel:** Violetten Rahmen und türkisen Ring übernehmen. Das englische Wort setzt das Spiel in die freie Fläche. Der sichtbare Ring entspricht der Trefferfläche. Das Schiff sammelt die Kapsel durch Andocken ein. Schüsse fliegen hindurch.
2. **Flugbahn und Takt:** Auf freien Bahnen starten und Wortkapseln beim Lesen möglichst selten durch Gegner oder Warnlinien verdecken. Nach einer vorbeigeflogenen Kapsel zügig den nächsten Kandidaten bringen. Vorbeifliegen bleibt unbeantwortet. Ein Ringdurchmesser um 32 Bildschirmpixel und eine erreichbare Flugzeit von drei bis vier Sekunden sind Startwerte für den Einhandtest.
3. **Rückmeldung:** Der Ring klappt beim Andocken sichtbar zusammen. Bei einer richtigen Kapsel folgen 50 Spielpunkte und die Druckwelle.
4. **Falsche Kapsel:** Den Flug kurz pausieren und eine Multiple-Choice-Korrektur ohne Extra-XP zeigen. Die gesuchte und die eingesammelte Vokabel mit ihrer Bedeutung auflösen. Das gesuchte Wort nach ein paar anderen Fragen erneut anbieten.
5. **Endloswelt:** Sternorbit und Trümmerfeld mit einem fließenden Übergang gestalten. Ferne Sterne und nahe Objekte bewegen sich unterschiedlich schnell. Größere Objekte liegen am Rand, damit Wörter und Geschosse in der Mitte lesbar bleiben.
6. **Funkspruch:** Im Trümmerfeld hört und liest Carlos „Keep left of the wreck.“ Er wählt die Übersetzung. Bei Erfolg leuchtet links am Wrack eine sichere Passage auf. Bei einer falschen Antwort sieht er die richtige Übersetzung und kann weiterfliegen.
7. **Rundenende:** Spielpunkte und die in der Runde gewonnenen Lern-XP getrennt anzeigen.
8. **Kurzer iPhone-Test:** Einhändig ein kurzes und ein langes Wort lesen, sauber andocken, gezielt vorbeifliegen und den Funkspruch samt sichtbarer Folge ausprobieren.

## Grafiken

| Entwurf | Einsatz |
|---|---|
| [Wortkapsel](../assets/entwuerfe/demo-v22/wortkapsel.png) | Freies dunkelblaues Wortfeld, violetter Rahmen und sichtbarer Andockring. PNG mit Alpha-Kanal. |
| [Sternorbit](../assets/entwuerfe/demo-v22/sternorbit.webp) | Mondrand oben links und ruhiges dunkles Zentrum. |
| [Trümmerfeld](../assets/entwuerfe/demo-v22/truemmerfeld.webp) | Stationswrack rechts mit Platz für die aufleuchtende Passage links davon. |

Die Hintergründe werden weich überblendet. Der Beschnitt und die Einhandbedienung auf einem echten iPhone bleiben zu prüfen.
