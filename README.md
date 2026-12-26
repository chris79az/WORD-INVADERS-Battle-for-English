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

Die HTML-Demo läuft mit Phaser 4. Demo_V19 bereitet die 410 vorhandenen Schulvokabeln als erste Anbindung an das Learning-Backend vor. Bis die Wortliste erreichbar ist, verwendet das Spiel seine Beispielwörter.

## Wortliste aus dem Learning-Backend

Das Spiel lädt die Vokabeln über `GET /api/vocabulary`. Der Word-Invaders-Worker ruft dafür `GET /v1/words` über das Service Binding `LEARNING_BACKEND` auf. Sobald der Ziel-Worker bereitsteht und die Anbindung freigegeben ist, lässt sich das Binding unter `services` in `wrangler.jsonc` mit `{"binding":"LEARNING_BACKEND","service":"learning-backend"}` eintragen. Das Spiel erwartet das Format `{ version, words: [{ en, de, means, unit }] }`. Profile, gemeinsame Lern-XP und Antwortspeicherung folgen später. [API-Vertrag](https://github.com/chris79az/Learning-Backend/blob/main/docs/LB5.md)
