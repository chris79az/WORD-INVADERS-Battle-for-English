# Word Invaders auf dem iPhone

Die App enthält den Web-Build des jeweiligen Commits. Sie nutzt die vorhandenen Word-Invaders-Endpunkte für Wortliste, Anmeldung und Lernfortschritt. Die Web-Demo und das Backend haben eigene Veröffentlichungswege.

## Spielgrafiken

Build 1.1 zeigte auf dem iPhone grüne Ersatzgrafiken. Das iOS-Paket bettet die Texturen jetzt als Daten-URLs ein, damit Phaser sie ohne lokale XHR-Anfragen lädt. Die Darstellung auf dem iPhone ist noch ungeprüft.

## Vollbild-Cockpit

Der iPhone-Build nutzt `ios/Artwork/flight.png` als Quelle für die Konsolen und die beweglichen Spielgrafiken. `space.png` ist der durchgehende Sternorbit. Die Kamera füllt den Bildschirm. Die obere und untere Konsole nutzen die Sicherheitsabstände des iPhones, einschließlich Dynamic Island und Home-Geste. Die native Ansicht übermittelt die Abstände zusätzlich an die Webansicht.

Das Radar endet am Bildschirmrand. Die Home-Geste bleibt unterhalb der Rückmeldungen frei. Die obere Abdeckung verwendet `canopy.png`, und die Wortkorrektur dimmt die Szene zur Mitte hin ab.

## TestFlight

- Persönliches Team Christoph Obenauer (`F2CT427XHH`), Bundle-ID `de.obenauer.WordInvaders`, Apple-App-ID `6852725085`, interne Gruppe „Word Invaders Intern“.
- GitHub Actions benötigt die Repository-Secrets `ASC_KEY_ID`, `ASC_ISSUER_ID` und `ASC_KEY` (Inhalt der privaten .p8-Datei). Nur Zugangsdaten des persönlichen Teams verwenden.
- Der Workflow läuft auf `codex/ios-testflight`. Eine Änderung an `ios/submit-testflight.txt` löst das Archivieren und Hochladen aus. Vor jedem Upload Christophs Freigabe einholen. Die Signatur und die Bundle-ID müssen zur persönlichen App passen.
- Nach der Verarbeitung bei Apple den Build der internen Gruppe zuordnen. Tests und Einladungen brauchen eine eigene Freigabe.
