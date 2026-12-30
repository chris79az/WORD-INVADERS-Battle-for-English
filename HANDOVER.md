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

## Übergabe codex-icloud – Lernkonzept v2 (2026-12-30T13:04:29.610Z)
- **Aktiv durch:** niemand (Doku-Auftrag abgeschlossen).
- **Basis / Branch:** `main @ a656a28`; `codex/wi-lernkonzept-v2-20261230`; Konzept-Commit `67dd11c`.
- **Erledigt:** Acht pädagogische Verbesserungen in `docs/SPIELKONZEPT.md` als v2-Soll-Konzept dokumentiert, inkl. Neuwortbudget (Startwert 4 appübergreifend, bekannte Wörter ohne Tagesobergrenze), API-Richtungs-/Hilfen-Abgleich, Offline/Datenschutz und Abnahmekriterien.
- **Prüfstatus:** reine Doku; keine Tests, Builds, Deployments oder produktiven Änderungen gestartet.
- **Offen:** WI-Entwickler erarbeitet Umsetzungsplan; Backend/Colibra klären adaptive Formel, Zählzeitpunkt, Eltern-/Prüfungslisten, Offline-Zuteilung und WI-Auswahlrichtung. Übernahme in main erst nach Freigabe. Keine Änderung der Live-Version oder iOS-Branches.

## Übergabe codex-autec (2026-12-30T13:08:16.703Z) – Acht Lernziele, PR #30
- **Aktiv durch:** niemand – Analyse und Plan abgeschlossen, Antwort/Freigabe ausstehend.
- **Branch / Basis:** `codex/wi-lernkonzept-v2-20261230 @ 7a18dbd` vor diesem Doku-Commit; Web `a656a28`, iOS `e8eb8ac`, Backend `7f21b78`, Colibra `84282b5` gelesen. Keine uncommitteten Änderungen.
- **Erledigt:** Acht Ziele gegen Code/API abgeglichen; [Umsetzungsplan WI-V2-P0 bis P6](docs/UMSETZUNGSPLAN-V2.md), konkrete Lücken (u. a. Wortkorrektur ruft takeHit, Boss ohne Lernbuchung, ungekoppelte Namensauswahl, Neuwortbudget-Reservierung), [Backend #29](https://github.com/chris79az/Learning-Backend/issues/29#issuecomment-8221848544) und [Colibra #15](https://github.com/chris79az/Colibra/issues/15) informiert.
- **Offen / wartet auf Christoph:** API-Rückmeldungen und Entscheidungen: Colibra Start 2/max 4 für Carlos, keine Tagesgrenze für bekannte Wörter, Boss-Ausweg bei kleinem/leeren Vorrat, optionaler Funkcheck. Keine Umsetzung, kein Merge ohne Freigabe.
- **Zuletzt getestet:** Keine Tests, Builds oder Deployments. Ausschließlich Markdown und GitHub-Abstimmung. V1/iOS/Codemagic/TestFlight/Walldorf unangetastet.

## Übergabe codex-autec (2026-12-30T13:15:10.168Z) – Verbindliche Lernregeln Colibra 1935042
- **Aktiv durch:** niemand – Doku und Abstimmung abgeschlossen; Umsetzung wartet.
- **Branch:** `codex/wi-lernkonzept-v2-20261230` (vor Doku-Commit `c2c0c0c`); reine MD-Änderungen, keine uncommitteten Änderungen.
- **Erledigt:** Colibra [1935042](https://github.com/chris79az/Colibra/blob/1935042680125b926711af512820db653eb4251f/docs/KONZEPT.md#verbindliche-lernregeln-für-lernspiele-zielstand-draft13) gelesen und [Spielkonzept](docs/SPIELKONZEPT.md) / [Umsetzungsplan](docs/UMSETZUNGSPLAN-V2.md) vereinheitlicht. 1/3 XP, 70%-Pakete auch Auswahl, Kontexte, langfristiges Wiedererkennen 3 Tage/28/7, 60/25/15, Boss rein Action möglich, freiwilliges Hören. Colibra führt allein Pädagogik; [Backend informiert](https://github.com/chris79az/Learning-Backend/issues/29#issuecomment-8222051991).
- **Offen:** Technischer Draft13-Vertrag/Mock, Varianten/Kontexte und DE→EN-Mapping; Christophs Umsetzungsgenehmigung. Keine Änderungen an v1, Walldorf, Code, iOS oder TestFlight.
- **Prüfstatus:** nur Quelltext-/Dokuabgleich, keine Tests, Builds oder Deployments. Merge erst nach Freigabe.

## Übergabe codex-autec (2026-12-30T13:22:19.657Z) – Colibra 81e3def
- **Aktiv durch:** niemand – Dokuabgleich abgeschlossen, API-Vertrag/Freigabe ausstehend.
- **Branch:** `codex/wi-lernkonzept-v2-20261230` (vor Doku-Commit `0a1d4f6`); keine uncommitteten Änderungen. Web `a656a28`, iOS `e8eb8ac` unverändert, Backend `9b5cf7f` weiterhin draft.12.
- **Erledigt:** vier Colibra-Dokumente gelesen, gemeinsame Semantik (Nachweisstufe, Elternziel Mi Tiempo, kein eigener Skill) in [Spielkonzept](docs/SPIELKONZEPT.md) und [Umsetzungsplan](docs/UMSETZUNGSPLAN-V2.md) präzisiert. WI-Lernregeln aus 1935042 bleiben unverändert. [Backend #29](https://github.com/chris79az/Learning-Backend/issues/29#issuecomment-8222243858) über Differenz zum alten Draft13-Entwurf informiert.
- **Offen:** technischer Draft13-Vertrag/Mock, Reservierung, Skill-/Kontext-Mapping und Reward-Vertrag; Umsetzung erst nach Freigabe. Walldorf nicht geändert.
- **Prüfstatus:** keine Tests, Builds, Deployments, kein Code; Merge nicht erfolgt.
