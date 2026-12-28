# HANDOVER · Word Invaders – Battle for English
- **Agent / Zeit:** antigravity-googlemail | 2026-12-28T22:06+01:00
- **Aktiv durch:** niemand (Stand gesichert)
- **Repo / Branch / Commit:** `main @ 98df521` (Web/LB11) · `codex/ios-testflight @ 24161f7` (iOS/TestFlight)
- **Uncommittete Änderungen:** keine bekannt
- **Live / TestFlight:** Web LB11 `7f41bdbb` (100 % Ready) · iOS TestFlight `1.0 (7)` **Im Test** (Gruppe `WI – Word Invaders Intern`, gültig 90 Tage)

## Aktueller Stand
- Zentrale D1 enthält 3.000 Vokabeln, 77 Lernpakete und 2.107 Wortbeziehungen (LB11 produktiv).
- iOS-Build `1.0 (7)` enthält LB11 (`/api/catalog`-Allowlist) + LB12/LB12.1 (Elternbereich im Menü & `#profil=<Name>`-Links).

## Zuletzt getestet
- Codemagic Build #4 (`word-invaders-testflight` auf `codex/ios-testflight` @ `24161f7`): erfolgreich in 3m 21s, `WordInvaders.ipa` (19,40 MB), Upload-ID `a0e45924-baf1-4f5d-ace5-3c0771666554`.
- App Store Connect (ID `6852725085`): `1.0 (7)` geprüft und **Im Test**.
- Authentisierter Live-Profiltest im Produktiv-Web steht noch aus.

## Verify-Befehl / Einstiegspunkt
- Web-Katalogtest: `node --test tests/lb11-catalog.test.mjs`
- Codemagic: https://codemagic.io/app/6b32160716e04cddb5bddb7c/build/6b32b15fddf4d4e19cd2e7fb

## Erledigt (letzte 3 Meilensteine)
- **LB11+LB12/LB12.1 in iOS integriert** (`8c23e29`, `24161f7` auf `codex/ios-testflight`).
- **TestFlight `1.0 (7)`** per Codemagic gebaut, hochgeladen und in App Store Connect verifiziert.
- **LB11 Web produktiv** über PR #27 (`98df521`).

## Offen / Nächste Schritte
- **[antigravity-googlemail]** Bei Bedarf native Weiterleitung für den externen Elternportal-Link (`target="_blank"` in `WKWebView`) prüfen/ergänzen.
- **[codex-*]** PR #26 (Draft) und V26 (PR #22) vor Merge mit `main`/`codex/ios-testflight` abgleichen.
- **[gemeinsam]** LB10: spätere gemeinsame Integrationsabnahme ohne Migration alter Demo-Daten.

## Wartet auf Christophs Ja / Do-Not-Touch
- **Do-Not-Touch für Codex:** `codemagic.yaml`, `ios/submit-testflight.txt`, `.github/workflows/ios-*.yml` (iOS/TestFlight nur `antigravity-googlemail`).
- **Apple-Zertifikate:** Keine neuen Distribution-Zertifikate auf Codemagic erzeugen (`word_invaders_distribution` wiederverwenden).
- **Branch-Warnung:** `demo/index.html` auf `codex/ios-testflight` nicht blind mit `main` überschreiben.

## Übergabe claude-gmail (2026-12-28T22:30+01:00)
- **Aktiv durch:** niemand
- **Erledigt:** XCTest-Zeitmarke im iOS-Stand korrigiert (PR #23, `codex/ios-testflight`); freigegebener Simulator-Check bestanden. Build und Upload liegen jetzt bei `antigravity-googlemail`.
- **Offen:** keine eigene Aufgabe.
- **Zuletzt getestet:** der genannte Simulator-Check (Stand aus früherem Chat, heute nicht erneut geprüft).
