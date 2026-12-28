# WORD INVADERS – Battle for English

Eigenständiges Action-Lernspiel für Kinder von 11–14 Jahren. Du fliegst frei durch das Spielfeld, weichst Gegnern aus und sammelst die richtige englische Übersetzung ein. Der Endlosflug dauert, bis alle Leben verloren sind. Die Demo ist für iPhone/Safari und Laptop gedacht.

**[Demo_V25 spielen](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/)**

Die aktuelle HTML-Datei liegt unter [`demo/index.html`](demo/index.html). Bearbeite diese Datei für die nächste Iteration und halte die Änderung im [Changelog](CHANGELOG.md) fest. Cloudflare liefert die jeweils neueste freigegebene Fassung unter derselben Adresse aus. Für neue Aufgaben zuerst [die aktuellen Spielregeln](docs/SPIELKONZEPT.md#aktuelle-html-demo) und den obersten Changelog-Eintrag lesen.

## Veröffentlichung

Cloudflare Workers Builds baut aus diesem Repo (`wrangler.jsonc`, `scripts/build.mjs`): Ein Merge nach `main` geht live, andere Branches erhalten nur eine Vorschau-Version. Die Verbindung ist seit dem 26.12.2026 eingerichtet.

## Repo-Übersicht

- [Changelog](CHANGELOG.md) · Änderungen und Entscheidungen pro Version
- [Nächste Vorschläge](docs/ROADMAP.md#aktuelle-html-demo-und-nächste-schritte) · Demo_V26 im PR
- [Umsetzung von Demo_V22](docs/DEMO-V22.md) · Grafikentwürfe und Versionshistorie
- [Grafikbibliothek](ASSETS.md) · Grafikliste, Formate und Pixelmaße
- [Grafikdateien](assets/) · Ablage für fertige Spielgrafiken
- [Archiv](reference/archive/README.md) · Frühere Demos, Referenzprototypen und Tests
- [Arbeitsregeln](AGENTS.md) · Projektregeln und Arbeitsablauf
- [Spiel- und Lernkonzept](docs/SPIELKONZEPT.md), [Architektur](docs/ARCHITEKTUR.md), [Abnahmekriterien](docs/ABNAHME.md) und [Roadmap](docs/ROADMAP.md)

## Status

**Arbeitsstand (28.12.2026):** main/Live zuletzt dokumentiert V25; Web-V26 in [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22), iOS in [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23). Aktuelles iOS-Paket: bündige integrierte Displaykonsole, animierte variable Gegner-Explosionen, passive Großwracks. Noch nicht abgenommen; Gemini übernimmt den nächsten TestFlight-Upload. Christoph meldet bereits einen zwischenzeitlichen Upload von Gemini, genaue Buildnummer hier nicht bestätigt. [Aktuelle Übergabe](docs/UEBERGABE.md) · [iOS-Details](ios/README.md).

Demo_V25 läuft mit Phaser 4. Der Endlosflug wechselt zwischen Sternorbit und Trümmerfeld. Eine falsche Wortkapsel führt zur kurzen Multiple-Choice-Korrektur. Der Funk ist zurückgestellt.

Die 410 Schulvokabeln kommen aus dem Learning-Backend. Ist die Liste nicht erreichbar, verwendet das Spiel Beispielwörter.

Tippe direkt im Spiel auf dein Profil und gib die Spiel-PIN ein. Die öffentliche Auswahl enthält nur die für diesen Spiel-Link hinterlegten Vornamen.

## Wortliste aus dem Learning-Backend

Das Spiel lädt die Vokabeln über `GET /api/vocabulary`. Über dasselbe Service Binding zum Learning-Backend laufen die Anmeldung unter `/api/session` und das Speichern von Antworten unter `/api/answers`. Das Spiel zeigt bestätigte Lern-XP und die Zahl der geübten Wörter beim nächsten Start wieder an. [API-Vertrag](https://github.com/chris79az/Learning-Backend/blob/main/docs/LB5.md)
