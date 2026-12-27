# Übergabe · WORD INVADERS – Battle for English

**Stand 27.12.2026 · Arbeit pausiert.** Nächster Agent: zuerst Arbeitsregeln und Stand lesen, dann mit Christoph besprechen. Keine weiteren Änderungen, Tests, Simulator-Läufe, Builds, Uploads, Merges oder Veröffentlichungen ohne seine ausdrückliche Freigabe. Tokens sparen – nur betroffene Dateien und einen Lauf pro freigegebenem Prüfauftrag.

## 1. Einstieg und Git-Stand

- [Arbeitsregeln](../AGENTS.md) · [Roadmap mit iOS-Paketen](ROADMAP.md#aktueller-ios-paketplan-vor-dem-modularen-engine-build) · [iOS-Details](../ios/README.md) · [Abnahmeplan](ABNAHME.md#ios-simulator-und-funktionsabnahme) · [Changelog](../CHANGELOG.md).
- `main` bei `ed9ca6a`: [Live-Demo V25](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/) (zuletzt dokumentierter Live-Stand, nicht neu getestet).
- [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22), Entwurf: `codex/demo-v26` bei `9299530` → `main`. V26: zweites Trümmerfeld, Übergänge, Themenrätsel, Wortkorrektur. Web-PR ungeprüft.
- [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23), Entwurf: `codex/ios-testflight` → `codex/demo-v26`. Letzter Code-Commit [`6c996cb`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/6c996cb32287faa3d2d82bda84ed3e318d57f180): reparierte Screenshot-Infrastruktur, ungeprüft. Nachfolgender Commit aktualisiert nur Markdown.
- TestFlight 1.0 (3.1) bleibt letzter ausgelieferter Stand. Ausschließlich Christophs persönliches Apple-Team; **AUTEC ausgeschlossen.** Nicht `ios/submit-testflight.txt` ändern: dadurch wird ein echter Upload ausgelöst.
- Learning-Backend, Walldorf und BMW bleiben unberührt. Learning-Backend-Stand vor Weiterarbeit lesen: [AGENTS.md](https://github.com/chris79az/Learning-Backend/blob/main/AGENTS.md), [Entwicklungsplan](https://github.com/chris79az/Learning-Backend/blob/main/ENTWICKLUNGSPLAN.md), [Übergabe](https://github.com/chris79az/Learning-Backend/blob/main/docs/UEBERGABE.md). 410 Schulvokabeln, PIN und Lernfortschritt live; keine produktiven Daten als Testdaten.

## 2. Was bereits erreicht ist

- Transparenter metallischer HUD-Rahmen und bündige Radarkonsole, durchgehender Weltraum, native Safe-Area-Abstände; dynamische Punkte/Leben/XP/Wortanzeige. [Vorlage](../ios/Artwork/flight.png).
- Sechs freigestellte Flug-Sprites, passende Scout-Vorschau. Letzter [grüner Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062) mit [Start/Flug-Screenshots](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062/artifacts/17978963704): ca. 69 % zentrale Sichtfeldhöhe, Radar bündig, Kapsel ohne Etikettkante, orange Effekte sichtbar. iOS-Systemmeldung verdeckte einen Teil des oberen HUD.
- Danach Ring optisch vergrößert (logischer Radius unverändert), Wortkorrektur auf zentralen Bereich begrenzt. **Diese zwei Änderungen visuell nicht abgenommen.**
- Letzter [Simulator-Lauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52120094366) auf iPhone 17 Pro Max: Build grün; XCTest scheiterte beim Erkennen des Pause-Buttons nach Start-Tap. Startbild aufgenommen, aber kein Artefakt gesichert. Ursache nicht bewiesen; kein Beleg eines App-Absturzes.
- Reparatur in `6c996cb`: ein Build/ein Simulator/ein XCTest, vier feste Offline-Gast-Szenen; Kamera/Spielrenderer unverändert, Bewegung für die Szenen eingefroren. Verfügbare PNGs, Fastlane-Log und nach Möglichkeit Fehlerbild werden auch bei Fehlern gespeichert. Keine Ausführung nach der Reparatur. Feste Szenen sind **keine Funktions- oder Touch-Abnahme**.

## 3. Nächster Auftrag – erst Freigabe einholen

| Schritt | Aufgabe |
|---|---|
| I1 | Infrastruktur vorbereitet, noch ungeprüft. |
| I2 | Genau ein freigegebener Sichtlauf: Start, Flug, Wortkorrektur und Feedback; PNGs mit Vorlage vergleichen. |
| I3 | Nur noch abnahmerelevante Grafikfehler gebündelt lösen; Grafikphase abschließen. |
| I4 | Getrennt freigegebene Spiel-/Lernprüfung mit synthetischen Daten: Bewegung, Andocken, Feedback, XP/Wiederholung, Pause, kleine Geräte und echte Dynamic Island. |
| I5 | Erst bei bestandener Abnahme und separater Freigabe TestFlight. |

## 4. Technischer Einstieg

[Simulator-Workflow](../.github/workflows/ios-simulator.yml) ist manuell und verlangt ausdrückliche Freigabe. Er liegt noch nicht auf `main`. Für den bereits praktizierten Einmallauf auf dem Arbeitsbranch ausschließlich nach Freigabe einen temporären Push-Trigger mit `ios/run-simulator-once.txt` einsetzen und nach dem einen Lauf entfernen; kein Merge zur Aktivierung der Action. Keine Wiederholung ohne neue Freigabe.

[Simulator-Projekt](../ios/project-simulator.yml) · [Offline-Mock](../ios/SimulatorSupport/OfflineGameAPI.swift) · [Paketierung](../ios/package-game.mjs) · [Screenshot-Routine](../ios/SimulatorUITests/CaptureScreenshots.swift) · [CSS](../ios/cockpit.css) · [Phaser-Demo](../demo/index.html). Der Simulator nutzt lokale Beispielwörter; die tatsächliche App lädt das gepackte Spiel aus WKWebView. Keine Apple-Secrets im Simulator.

**Ziel:** spielbare, zuverlässige iPhone-App statt endloser kosmetischer Iterationen. Status und Prüfergebnis knapp sichern, keine Wiederholung bereits erledigter Analysen.
