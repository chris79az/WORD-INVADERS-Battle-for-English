# Word Invaders – Battle for English

## Aktueller Entwicklungsstand – PR #31 (31.12.2026)
WI1/WI2 sind im Draft.13-Entwicklungsbranch umgesetzt und zuletzt mit Mock/Chromium geprüft; Review und Freigabe stehen aus. Maßgeblich: [Integration und Nachweise](docs/DRAFT13-INTEGRATION.md) · [Code Review mit offenen Befunden](docs/CODE_REVIEW.md). Keine Live-/iOS-Veröffentlichung dieser Fassung. Die folgenden älteren Versionsangaben sind historisch, nicht der aktuelle Draft.13-Stand.


Eigenständiges Action-Lernspiel für Kinder von 11–14 Jahren. Du fliegst frei durch das Spielfeld, weichst Gegnern aus und sammelst die richtige englische Übersetzung ein. Der Endlosflug dauert, bis alle Leben verloren sind. Die Demo ist für iPhone/Safari und Laptop gedacht.

**[Veröffentlichte Web-Demo spielen](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/)**

Die aktuelle HTML-Datei liegt unter [`demo/index.html`](demo/index.html). Bearbeite diese Datei für die nächste Iteration und halte die Änderung im [Changelog](CHANGELOG.md) fest. Cloudflare liefert die jeweils neueste freigegebene Fassung unter derselben Adresse aus. Für neue Aufgaben zuerst [die aktuellen Spielregeln](docs/SPIELKONZEPT.md#aktuelle-html-demo) und den obersten Changelog-Eintrag lesen.


**Eingefrorener Web-Snapshot (01.01.2027):** [Spiel öffnen](https://word-invaders-snapshot-20270101.sjczg55sg8.workers.dev/) · Git-Quellstand `4324d8d960d24b54796782efbd51ff5346183699` · Cloudflare-Version `bd27886c` (100 % Ready). Einmaliger statischer Upload der 38 mit dem vorhandenen Build-Skript erzeugten Dateien; keine Git-Anbindung, keine Backend-Bindings, Gastmodus, keine automatischen Updates. Die reguläre Live-Version und TestFlight blieben unverändert. Kein neuer Spieltest. **Do not touch:** Diesen Worker einschließlich Deployment, Settings, Bindings und Adresse weder ändern noch löschen oder an Git anbinden. Folgeversionen nur separat.

## Veröffentlichung

Cloudflare Workers Builds baut aus diesem Repo (`wrangler.jsonc`, `scripts/build.mjs`): Ein Merge nach `main` kann live gehen und benötigt deshalb Christophs ausdrückliche Freigabe. Entwicklungsbranch und neue v2-API bleiben bis dahin getrennt. Die Verbindung ist seit dem 26.12.2026 eingerichtet.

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

**Aktueller Stand (28.12.2026):** Verbindliche Schreibweise: **Word Invaders – Battle for English**. App Store Connect (persönliches Team) gespeichert: Name „Word Invaders“, Untertitel „Battle for English“, Apple-ID 6852725085. Kein TestFlight-Upload. Technische Kennungen, Bundle-ID, API-Pfade und Repo-URL bleiben unverändert.

**LB6 produktiv bestätigt:** Cloudflare am 28.12.2026: `learning-backend` Version `b689d1a0` (LB6 0762f8b), `learning-elternbereich` `fe64b8dc` (LB6 0762f8b) und `word-invaders-battle-for-english` `a190d4e4` (LB6 API 74632d5 auf V25 ed9ca6a), jeweils 100 % Ready. Der bereits veröffentlichte Sync-API-Code aus `69a0e29` ist inhaltlich identisch mit dem iOS-Branch und wird nun ebenfalls in main/V26 gesichert, damit spätere Web-Builds ihn nicht zurücksetzen. Keine Änderungen an D1, Bindings oder Walldorf. Codemagic 28/28 und isolierter Rückfall-/API-Test bestanden (historische Nachweise). Native End-to-End-Abnahme nach Neustart fehlt: bisheriger LB6-Simulatorlauf endete mit HTTP 401 beim lokalen Testcookie; abgesicherter Schlüsselbund-SessionStore aus `a7bd1e48` liegt bereits in PR #23. Kein neuer Test, kein Simulator, kein TestFlight. Nächste Abnahme nach gesonderter Freigabe: Anmeldung, Offline-Antworten, Neustart ohne erneute Anmeldung, einmalige XP-Buchung und Reset-Schutz.

**Arbeitsstand (28.12.2026):** main/Live zuletzt dokumentiert V25; Web-V26 in [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22), iOS in [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23). Aktuelles iOS-Paket: bündige integrierte Displaykonsole, animierte variable Gegner-Explosionen, passive Großwracks. Noch nicht abgenommen; Gemini übernimmt den nächsten TestFlight-Upload. Christoph meldet bereits einen zwischenzeitlichen Upload von Gemini, genaue Buildnummer hier nicht bestätigt. [Aktuelle Übergabe](docs/UEBERGABE.md) · [iOS-Details](ios/README.md).

Demo_V25 läuft mit Phaser 4. Der Endlosflug wechselt zwischen Sternorbit und Trümmerfeld. Eine falsche Wortkapsel führt zur kurzen Multiple-Choice-Korrektur. Der Funk ist zurückgestellt.

Die 410 Schulvokabeln kommen aus dem Learning-Backend. Ist die Liste nicht erreichbar, verwendet das Spiel Beispielwörter.

Tippe direkt im Spiel auf dein Profil und gib die Spiel-PIN ein. Die öffentliche Auswahl enthält nur die für diesen Spiel-Link hinterlegten Vornamen.

## Wortliste aus dem Learning-Backend

Das Spiel lädt die Vokabeln über `GET /api/vocabulary`. Über dasselbe Service Binding zum Learning-Backend laufen die Anmeldung unter `/api/session` und das Speichern von Antworten unter `/api/answers`. Das Spiel zeigt bestätigte Lern-XP und die Zahl der geübten Wörter beim nächsten Start wieder an. [API-Vertrag](https://github.com/chris79az/Learning-Backend/blob/main/docs/LB5.md)
