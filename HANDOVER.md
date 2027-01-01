# HANDOVER – Draft.13 Review-Vorbereitung & TestFlight 1.0 (8)
- **Agent / Zeit:** antigravity-googlemail | 2026-12-31T21:43:00+01:00 (Übergabe von codex-autec ergänzt)
- **Aktiv durch:** niemand (TestFlight-Build `1.0 (8)` aus `b83353c` live in Gruppe `Word Invaders Intern`)
- **Branch:** `codex/wi-draft13-mock` (PR #31, Draft); Basis `codex/ios-testflight @ e8eb8ac`; untersuchter WI1/WI2-Stand `0320307`, Review-Aufräumcommit `b83353c`. `main @ a656a28` unverändert; Web-Live unverändert (`7f41bdbb`). **iOS TestFlight `1.0 (8)`** (`635ecb62-6275-4467-8ee2-a9b46c1a1ae7`, Codemagic `6b36bd363a80841b9b370da0`, Status `VALID`, Gruppe `Word Invaders Intern` aktiv).
- **Uncommittete Änderungen:** keine im gelieferten Paket. Lokale frühere Arbeits-/Mockkopien wi und wi2 ohne eigenes Git-Repo bleiben unangetastet, nicht Teil des Review-Commits.
- **Erledigt (letzte 3):** Interner TestFlight-Release `Word Invaders 1.0 (8)` vom Stand `b83353c` gebaut, signiert und in App Store Connect freigegeben (`antigravity-googlemail`); WI1/WI2 (Cookie-/Keychain-Quelle, Neustart-Cache/Outbox und Mock-/Browser-Nachweis, `codex-autec`); Review-Vorbereitung (11 Befunde, Doku konsolidiert, zwei ungenutzte Variablen entfernt, `codex-autec`).
- **Zuletzt getestet:** 31.12.2026, 21:42 MEZ (`antigravity-googlemail`): `node scripts/build.mjs` + `node ios/package-game.mjs` lokal grün; Codemagic-Build `6b36bd363a80841b9b370da0` (`word-invaders-testflight`, Xcode 27.2, `WordInvaders.ipa` 20,37 MB, `TeamIdentifier=F2CT427XHH`, `codesign --verify --deep --strict` grün) -> App Store Connect `1.0 (8)` (`635ecb62-6275-4467-8ee2-a9b46c1a1ae7`) `state=VALID`, `usesNonExemptEncryption=false`, automatisch verteilt an `Word Invaders Intern`. Zuvor Stand `0320307` 5/5 Mock + 1/1 Chromium/Phaser, JS-Syntax grün (`codex-autec`). Physische iPhone-Abnahme jetzt über TestFlight `1.0 (8)` möglich.
- **Offen / nächste Schritte:** [CODE_REVIEW.md](docs/CODE_REVIEW.md) unabhängig prüfen. R01/R02 Freigabeblocker (Profilwechsel/Sync-/Reset-Rennen); R03–R11 bewerten. WI3 Backend-Kontexte, dauerhafte Freischaltung, echte App-Integration/Familienisolation; WI4 native Abnahme durch Gemini und Produktionsfreigabe. Offline-Cache nicht zusätzlich verschlüsselt, Lease kein Widerrufsnachweis.
- **Wartet auf Christophs Ja / Do-Not-Touch:** keine neuen Tests ohne ausdrückliche Freigabe; kein Merge, keine v2-Proxy-Aktivierung, kein Deployment; keine iOS-Workflows, Codemagic, TestFlight, Signatur oder Upload-Trigger durch Codex. [Integrationsdoku](docs/DRAFT13-INTEGRATION.md).


## Snapshot · codex-autec · 2027-01-01T11:32:00+01:00
**Eingefrorener Web-Snapshot (01.01.2027):** [Spiel öffnen](https://word-invaders-snapshot-20270101.sjczg55sg8.workers.dev/) · Git-Quellstand `4324d8d960d24b54796782efbd51ff5346183699` · Cloudflare-Version `bd27886c` (100 % Ready). Einmaliger statischer Upload der 38 mit dem vorhandenen Build-Skript erzeugten Dateien; keine Git-Anbindung, keine Backend-Bindings, Gastmodus, keine automatischen Updates. Die reguläre Live-Version und TestFlight blieben unverändert. Kein neuer Spieltest. **Do not touch:** Diesen Worker einschließlich Deployment, Settings, Bindings und Adresse weder ändern noch löschen oder an Git anbinden. Folgeversionen nur separat.

---
## Übernommene frühere Übergaben aus main (historisch, nicht als heutiger Stand lesen)
# HANDOVER · Word Invaders – Battle for English
- **Agent / Zeit:** antigravity-googlemail | 2026-12-29T10:51+01:00 (Übergaben zusammengeführt)
- **Aktiv durch:** niemand (Stand gesichert)
- **Repo / Branch / Commit:** `main @ 98df521` (Web/LB11) · `codex/ios-testflight @ 24161f7` (iOS/TestFlight)
- **Uncommittete Änderungen:** keine bekannt
- **Live / TestFlight:** Web LB11 `7f41bdbb` (100 % Ready) · iOS TestFlight `1.0 (7)` **Im Test** (Gruppe `WI – Word Invaders Intern`, gültig 90 Tage)

## Aktueller Stand
- **Doku-Stand (2026-12-29T14:27:07.877+00:00, codex-icloud):** Verbindliche Abschluss- und Dokumentationscheckliste in `AGENTS.md` ergänzt; keine fachlichen Änderungen, keine neuen Tests/Builds. Aktueller Doku-Commit siehe Git.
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

## Übergabe codex-autec (2026-12-29T09:15:59Z)
- **Aktiv durch:** niemand
- **Doku-Basis:** `main @ 20d01c6`; Übergabebranch `codex/handover-autec-20261228`. Git-Stand am 29.12.2026 abgeglichen; fachlicher Stand unverändert.
- **Arbeitsstand:** Web-LB11 in main (PR #27, `98df521`, Live `7f41bdbb`); eigener LB12-Spielcode `7be9e6a` auf `codex/lb12-profile-links` (Doku-HEAD `9852a6f`); nachfolgende iOS-Integration und TestFlight siehe oben (Antigravity).
- **Erledigt (letzte 3 eigene Meilensteine):** LB6/Lernprofile und Offline-Abgleich angebunden; LB11-Katalog-/Paketlogik inkl. Web-Freigabe; LB12.1-Profillinks und lokale Elternansicht ohne zusätzliche Anmeldung für das aktuelle Spielprofil bzw. Gast (kein Zugriff auf fremde Profile).
- **Offen:** LB12-Spielansicht fachlich abnehmen; PR #26 und V26/PR #22 vor Merge mit main/iOS abgleichen; authentisierter Live-Profiltest nur nach Freigabe. Geschütztes zentrales Elternportal bleibt getrennt; iOS-Builds ausschließlich antigravity-googlemail.
- **Zuletzt getestet:** 28.12.2026 freigegebene lokale LB11-Abnahme (4/4 Spielcode-Tests; Backend 30/30); LB12-Code selbst nicht lokal getestet. Bei dieser Übergabe keine Tests oder Deployments.

## Übergabe codex-martha (2026-12-29T10:11:25+01:00)
- **Aktiv durch:** niemand
- **Repo / Branch / Commit:** WORD-INVADERS-Battle-for-English | codex/arbeitsregeln | Stand vor dieser Ergänzung: 920070f
- **Uncommittete Änderungen:** AGENTS.md lokal vorgemerkt.
- **Erledigt:** Arbeitsregeln vereinheitlicht, Übergabe dokumentiert und Git-Stand mit den vorhandenen Einträgen abgeglichen.
- **Zuletzt getestet:** Keine eigenen Fachtests. Git-Stand und beide Dokumente geprüft.
- **Verify-Befehl / Einstiegspunkt:** git show HEAD -- HANDOVER.md
- **Offen / Nächste Schritte:** Dokumentation am 29.12.2026 auf `main` zusammengeführt. Keine eigene fachliche Aufgabe offen.
- **Wartet auf Christophs Ja / Do-Not-Touch:** Übernahme in main. iOS, Codemagic und TestFlight liegen bei antigravity-googlemail.

## Übergabe antigravity-googlemail (2026-12-29T11:03+01:00)
- **Aktiv durch:** niemand
- **Stand / Branch / Commit:** `antigravity/handover-googlemail-20261229` (Basis `main @ 4986abc`)
- **Uncommittete Änderungen:** iOS TestFlight 1.0 (7) live; AGENTS.md/HANDOVER.md eingerichtet und konsolidiert; keine lokalen Code-Änderungen offen.
- **Erledigt:** `/AGENTS.md` und `/HANDOVER.md` eingerichtet, Tippfehler behoben und alle Übergabe-Branches verlustfrei auf `main` zusammengeführt (15 temporäre Branches gelöscht).
- **Offen / Nächste Schritte:** Nächste iOS-Builds/TestFlight-Uploads ausschließlich durch `antigravity-googlemail` (GitHub Actions → Fallback Codemagic).
- **Wartet auf Christophs Ja / Do-Not-Touch:** Keine neuen Apple-Distribution-Zertifikate erzeugen; bei Fragen nichts ungefragt starten.
- **Zuletzt getestet:** In dieser Übergabe keine neuen Tests gestartet. Frühere iOS-Nachweise siehe oben.

## Abschluss-Nachtrag (2026-12-29T11:19+01:00)
- **claude-gmail (2026-12-29T11:01+01:00):** keine uncommitteten Änderungen (kein Stash); keine eigene Aufgabe offen.
- **codex-martha (2026-12-29T11:00+01:00):** nur `AGENTS.md` lokal vorgemerkt; keine Tests ausgeführt; keine weitere Aufgabe.
- **codex-autec (2026-12-29T10:02:51Z):** Abschlussstand bestätigt; keine neuen Tests/Deployments.
