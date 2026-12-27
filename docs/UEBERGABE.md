# Übergabe · WORD INVADERS – Battle for English

**Stand 27.12.2026 · Arbeit pausiert.** Nächster Agent: zuerst Arbeitsregeln und Stand lesen, dann mit Christoph besprechen. Keine weiteren Änderungen, Tests, Simulator-Läufe, Builds, Uploads, Merges oder Veröffentlichungen ohne seine ausdrückliche Freigabe. Tokens sparen – nur betroffene Dateien und einen Lauf pro freigegebenem Prüfauftrag.

## 1. Einstieg und Git-Stand

- [Arbeitsregeln](../AGENTS.md) · [Roadmap mit iOS-Paketen](ROADMAP.md#aktueller-ios-paketplan-vor-dem-modularen-engine-build) · [iOS-Details](../ios/README.md) · [Abnahmeplan](ABNAHME.md#ios-simulator-und-funktionsabnahme) · [Changelog](../CHANGELOG.md).
- `main` bei `ed9ca6a`: [Live-Demo V25](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/) (zuletzt dokumentierter Live-Stand, nicht neu getestet).
- [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22), Entwurf: `codex/demo-v26` bei `9299530` → `main`. V26: zweites Trümmerfeld, Übergänge, Themenrätsel, Wortkorrektur. Web-PR ungeprüft.
- [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23), Entwurf: `codex/ios-testflight` → `codex/demo-v26`. Letzter Code-Commit [`6c996cb`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/6c996cb32287faa3d2d82bda84ed3e318d57f180) mit erfolgreichem [Einzellauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261). Alle vier visuellen Kriterien erfüllt. Einmal-Trigger entfernt.
- Apple hat den internen Upload von 1.0 (4.1) in Christophs persönliches Team bestätigt. Installierbarkeit von 4.1 in TestFlight ist offen. **AUTEC ausgeschlossen.** Eine Änderung an `ios/submit-testflight.txt` löst einen echten Upload aus. [Upload](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52126822533).
- Learning-Backend, Walldorf und BMW bleiben unberührt. Learning-Backend-Stand vor Weiterarbeit lesen: [AGENTS.md](https://github.com/chris79az/Learning-Backend/blob/main/AGENTS.md), [Entwicklungsplan](https://github.com/chris79az/Learning-Backend/blob/main/ENTWICKLUNGSPLAN.md), [Übergabe](https://github.com/chris79az/Learning-Backend/blob/main/docs/UEBERGABE.md). 410 Schulvokabeln, PIN und Lernfortschritt live; keine produktiven Daten als Testdaten.

## 2. Was bereits erreicht ist

- Transparenter metallischer HUD-Rahmen und bündige Radarkonsole, durchgehender Weltraum, native Safe-Area-Abstände; dynamische Punkte/Leben/XP/Wortanzeige. [Vorlage](../ios/Artwork/flight.png).
- Sechs freigestellte Flug-Sprites, passende Scout-Vorschau. Letzter [grüner Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062) mit [Start/Flug-Screenshots](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062/artifacts/17978963704): ca. 69 % zentrale Sichtfeldhöhe, Radar bündig, Kapsel ohne Etikettkante, orange Effekte sichtbar. iOS-Systemmeldung verdeckte einen Teil des oberen HUD.
- Ring optisch vergrößert und Wortkorrektur auf den zentralen Bereich begrenzt. Der vorherige [Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52120094366) scheiterte beim Erkennen des Pause-Buttons nach dem Start-Tap.
- Reparatur in `6c996cb`: vier feste Offline-Gast-Szenen mit eingefrorener Bewegung. Ein Build und ein XCTest auf iPhone 17 Pro Max (iOS 26.5), vier PNGs und Fastlane-Log gesichert. Der Lauf bestätigt die Darstellung. Funktionsprüfung und Fehlerpfad sind offen. [Aufnahmen und Log](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261/artifacts/17981641547).

## 3. Nächster Auftrag – erst Freigabe einholen

| Schritt | Aufgabe |
|---|---|
| I1 | Regulärer Aufnahme- und Artefaktpfad erfolgreich. Fehlerpfad und Abweichung bei der Runtime-Auswahl siehe [Prüfbefund](../ios/README.md#sichtprüfung-der-simulator-reparatur--27122026). |
| I2 | Start, Flug, Wortkorrektur und Feedback anhand der PNGs abgenommen. |
| I3 | Im Sichtlauf keine abnahmerelevanten Grafikfehler festgestellt. |
| I4 | Freigegebener Offline-Kurztest bestanden: Start, Touch-Ziehen, richtiges und falsches Andocken, Korrektur, Punkte, Gast-XP und Pause. Wiederholung, Backend, kleine Geräte und echte Dynamic Island sind offen. [Prüfbefund](../ios/README.md#kurze-ios-funktionsabnahme--27122026). |
| I5 | Freigegebener interner Upload von 1.0 (4.1) durch Apple bestätigt. |

## 4. Technischer Einstieg

[Simulator-Workflow](../.github/workflows/ios-simulator.yml) ist manuell und verlangt ausdrückliche Freigabe. Er liegt noch nicht auf `main`. Für den bereits praktizierten Einmallauf auf dem Arbeitsbranch ausschließlich nach Freigabe einen temporären Push-Trigger mit `ios/run-simulator-once.txt` einsetzen und nach dem einen Lauf entfernen; kein Merge zur Aktivierung der Action. Keine Wiederholung ohne neue Freigabe.

[Simulator-Projekt](../ios/project-simulator.yml) · [Offline-Mock](../ios/SimulatorSupport/OfflineGameAPI.swift) · [Paketierung](../ios/package-game.mjs) · [Screenshot-Routine](../ios/SimulatorUITests/CaptureScreenshots.swift) · [CSS](../ios/cockpit.css) · [Phaser-Demo](../demo/index.html). Der Simulator nutzt lokale Beispielwörter; die tatsächliche App lädt das gepackte Spiel aus WKWebView. Keine Apple-Secrets im Simulator.

**Ziel:** spielbare, zuverlässige iPhone-App statt endloser kosmetischer Iterationen. Status und Prüfergebnis knapp sichern, keine Wiederholung bereits erledigter Analysen.
