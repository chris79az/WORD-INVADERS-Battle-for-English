# WORD INVADERS – Battle for English

Eigenständiges Action-Lernspiel für Kinder von 11–14 Jahren. Du fliegst frei durch das Spielfeld, weichst Gegnern aus und sammelst die richtige englische Übersetzung ein. Der Endlosflug dauert, bis alle Leben verloren sind. Die Demo ist für iPhone/Safari und Laptop gedacht.

**[Aktuelle Demo spielen](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/)**

Die aktuelle HTML-Datei liegt unter [`demo/index.html`](demo/index.html). Bearbeite diese Datei für die nächste Iteration und halte die Änderung im [Changelog](CHANGELOG.md) fest. Cloudflare liefert die jeweils neueste freigegebene Fassung unter derselben Adresse aus. Für neue Aufgaben zuerst [die aktuellen Spielregeln](docs/SPIELKONZEPT.md#aktuelle-html-demo) und den obersten Changelog-Eintrag lesen.

## Veröffentlichung

Cloudflare Workers Builds baut aus diesem Repo (`wrangler.jsonc`, `scripts/build.mjs`): Ein Merge nach `main` geht live, andere Branches erhalten nur eine Vorschau-Version. Die Verbindung ist seit dem 26.12.2026 eingerichtet.

## Repo-Übersicht

- [Changelog](CHANGELOG.md) · Änderungen und Entscheidungen pro Version
- [Grafikbibliothek](ASSETS.md) · Grafikliste, Formate und Pixelmaße
- [Grafikdateien](assets/) · Ablage für fertige Spielgrafiken
- [Archiv](reference/archive/README.md) · Frühere Demos, Referenzprototypen und Tests
- [Arbeitsregeln](AGENTS.md) · Projektregeln und Arbeitsablauf
- [Spiel- und Lernkonzept](docs/SPIELKONZEPT.md), [Architektur](docs/ARCHITEKTUR.md), [Abnahmekriterien](docs/ABNAHME.md) und [Roadmap](docs/ROADMAP.md)

## Status

Die eigenständige HTML-Demo verwendet Beispielvokabeln; als Vorschau (Demo_V13) läuft sie auf Phaser 4. Der vollständige Engine-Build, die Anbindung an die gemeinsame Walldorf-Lern-API mit dem vorhandenen Wortbestand (Zielbestand 445), Online-Synchronisierung und Multiplayer sind geplant. Grafiken und Code entstehen für dieses Projekt. Vor öffentlicher Vermarktung steht die Prüfung des Projekttitels aus.

## Gemeinsames Lernsystem (Schritt 8)
Walldorf ist die führende Quelle für Profile, Vokabeln, Units, Antworten, Lern-XP, Lernkasten und Elternverwaltung. Word Invaders ergänzt Lernereignisse über eine künftig abgesicherte API; Action-Punkte, Missionen und Spielstände bleiben separat. Die Integration ist geplant, nicht umgesetzt. Keine Änderungen an der Walldorf-Datenbank oder deren Anwendung ohne separate Freigabe.
