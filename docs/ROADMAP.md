# Roadmap und Freigaben

## WI1/WI2 – 31.12.2026 (PR #31)
Sichere Wiederanmeldung und Offline-Neustart im Entwicklungsbranch: getrennte HttpOnly/Secure/SameSite=Strict-Geräte-/Kind-Cookies, im iOS-Quellcode getrennte Keychain-Einträge (ThisDeviceOnly); keine Tokens, PIN oder Kopplungscodes im JS-Speicher. Lokale, profil-/generations-/versionsgebundene Aufgaben und einzeln persistierte Ereignisse mit stabilen IDs; Abmeldung auch offline, Abgleich beim Reconnect, Reset-Schutz, keine lokalen Lern-XP. Maximal 24 h Offline-Fortsetzung der zuletzt online bestätigten Sitzung auf einem vertrauenswürdigen Gerät; kein neuer Offline-Login, keine neue Wortreservierung. Statische öffentliche Web-Assets offline via Service Worker (Cache-Version aus Build-Inhalt, API nie gecacht).
**Entwicklungsstand, nicht live:** [Details, Tests und Freigabegates](DRAFT13-INTEGRATION.md). iOS-Keychain-Quellcode nicht kompiliert; TestFlight/Simulator bei Gemini. Historische v1-Angaben unten gelten nur für Altversionen.

WI1 und WI2 lokal umgesetzt; WI3 Gesamtintegration/Backend-Gates, WI4 produktive Freigabe und iOS-Abnahme offen.


## 31.12.2026: Draft.13 (in Entwicklung, nicht live)
- [x] Vertrag, gemeinsamer Plan, Anzeige XP/Pakete/Mi Tiempo, freie Action und optionaler Schildcode, Mock-Integrationstest.
- [ ] Sichere Wiederanmeldung/Offline-Neustartcache, redaktionelle Kontextdaten und dauerhafte Paketfreischaltung im Backend; vollständige Web-/iOS-Spielabnahme.
- [ ] Abgleich PR #30 und main; Produktion erst nach gesonderter Freigabe. [Stand und Abnahme](DRAFT13-INTEGRATION.md).

LB6 produktiv bestätigt, native Neustart-/Sync-Abnahme noch offen. Name: Word Invaders – Battle for English. Siehe Übergabe/Changelog.
Stand 28.12.2026: Demo_V25 zuletzt dokumentiert live; Web-V26 in PR #22, iOS in PR #23. Die Tabelle gibt den Rahmen für den späteren modularen Engine-Build vor.

| Schritt | Umfang | Abnahme / Gate |
|---|---|---|
| 1 | GitHub-Basis, AGENTS.md | Regeln im privaten Repo, Commit |
| 2 | Spiel- und Lernkonzept | Explizite Regeln, Fehlerfälle, iPhone-Interaktion, Grenzen |
| 3 | Architektur, Schnittstellen, Prüfplan | Modulare Zuständigkeiten, Daten-/API-Verträge, Testkatalog |
| 4 | Bisherige Referenzdemos archivieren | Originale V1–V3, kopierbarer V3-Standalone-Wrapper, reproduzierte Logiktests, bekannte Grenzen |
| 5 | Entwicklungsumgebung aufbauen | Node-LTS/Phaser/TypeScript/Vite nach aktuellem Stand festschreiben, Lockfile, Git-Workflow, Vitest/Playwright, minimale CI; kein Grafikaufwand |
| 6 | Cloudflare-Testumgebung | Staging separat mit Testdaten; kein Live-Deployment. Vorher Kosten-/Berechtigungsprüfung |
| 7 | Modulare Action-Engine | Erst Input/Spielzustand, dann Gegner/Kollisionen, dann Wort-Grenze/Feedback/Bonus; kleiner vertikaler Durchstich, Tests |
| 8 | Learning-Backend integrieren | 410 Schulvokabeln, PIN-Anmeldung und gespeicherter Lernfortschritt sind in Word Invaders live. Vollständiger Offline-Abgleich und Lernreset bleiben offen. Walldorf bleibt zurückgestellt. |
| 9 | Spielbare Alpha | Echtes iPhone (Safari) und Laptop, Abnahme der Touch- und Lernlogik, Performanceprofil, wiederholte Spielrunden |
| 10 | Weitere Grafiken/Spielwelten/Bosse/Modi | Erst nach Abnahme der Grundlagen. Multiplayer in separatem Teilprojekt mit Protokoll und serverautoritativer Simulation |

## Aktuelle HTML-Demo und nächste Schritte

**Nächstes iOS-Release-Paket (28.12.2026):** Integriertes Display statt aufgesetzter Rückmeldung/Radar, variable mehrschichtige Explosionen für normale Gegner, klar erkennbare passive Großwracks. In PR #23 umgesetzt und noch ungeprüft. [Neue Abnahmekriterien](ABNAHME.md#nächste-visuelle-abnahme-28122026). Gemini übernimmt den TestFlight-Schritt; der vorangegangene Upload durch Gemini ist laut Christoph erfolgt, Buildnummer hier nicht verifiziert. Kein Build, Test, Upload oder Merge für das neue Grafikpaket erfolgt.

[Demo_V25](../demo/index.html) verbessert die Rückmeldung beim Andocken und die Platzierung der Wörter. Die Live-Version enthält Wortkapseln mit Andockring, eine Multiple-Choice-Korrektur und den Wechsel zwischen Sternorbit und Trümmerfeld. Funksprüche sind für später zurückgestellt. Der modulare Engine-Build bleibt ein eigener Auftrag.

**Demo_V26 im PR:** Das Sternjäger-Cockpit rahmt die Spielfläche mit Instrumenten und einer großen Wortanzeige ein. Bei jedem Eintritt ins Trümmerfeld wechselt die Variante. Das zweite Feld zeigt ein Wrack links, lose Trümmer an beiden Seiten und einen Mondrand rechts. Die Mitte bleibt für Wörter und Geschosse frei. Die Hintergründe bewegen sich gemeinsam und blenden fünf Sekunden lang ineinander über. Die Wortkorrektur fragt nach der deutschen Bedeutung der berührten Kapsel.

## Aktueller iOS-Paketplan (vor dem modularen Engine-Build)

**Boss 1 (28.12.):** Eigenständiger Schildcode-/Rumpfkampf mit sechs Alpha-Effekten und animierter Zerstörung; kompaktes Korrekturterminal und vollständiger Titel. Implementiert in PR #23, noch ungeprüft. Nächster Schritt: eine gebündelte, ausdrücklich freigegebene Simulator-Abnahme, kein Upload ohne separate Freigabe.

**Historisches Paket (27.12.):** Lange iOS-Endlosstrecke 3:50 mit zwölf verschiedenen, nahtlos überblendeten Abschnitten, unabhängigem Parallax-Scrolling und ca. 316 s pro Umlauf. In PR #23; lokaler Vorabcheck und [umfangreicher Simulatorlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274) bestanden. Kleine optische Nacharbeit nach der Bildprüfung, ohne erneuten Simulatorlauf. Kein neuer TestFlight-Upload oder Merge. [Details](../ios/README.md#langstrecke-350--27122026).

Die erweiterten Themengruppen ermöglichen lokal mit der gespeicherten Schulwortliste 410 von 410 Fragen. Jede Frage hat zwei Alternativen aus derselben Gruppe mit getrennten hinterlegten Bedeutungen. Die frühere Auswertung ergab 42 Fragen. Die Änderung steht im iOS-Branch und wartet auf die Spielprüfung.

| Paket | Stand / nächster Schritt |
|---|---|
| I1 · Simulator zuverlässig | Vor neuem Lauf den flüchtigen XCTest-Zeitmarker absichern. Xcode-Parameter wie beim letzten Funktionslauf vorab prüfen. |
| I2 · Visuelle Abnahme | Langstrecke 3:50 historisch vollständig abgenommen (24 PNGs), neue Displaykonsole, kalte Wracks und Animationen müssen in einem freigegebenen Lauf visuell abgenommen werden. |
| I3 · Grafik abschließen | Neue Console-Slices, sechs VFX-Sprites und vier Wrack-Sprites integriert; Animation und Randabdeckung auf Gerät noch nicht geprüft. |
| I4 · Spiel/Lernen | Offline-Gasttest für Build 4.1 bestanden. Live-Katalog liefert 410 Wörter; der Themenfilter ergab im Prüflauf 42 Fragen. Wiederholung, Gerätegrenzen und PIN-/XP-Fluss sind offen. |
| I5 · TestFlight | Gemini meldete laut Christoph den zwischenzeitlichen Upload. Neue Grafikversion erst nach Freigabe; Gemini nutzt den vorhandenen manuellen Codemagic-Workflow fürs persönliche Team. |

[Aktueller Stand und Übergabe](UEBERGABE.md) · [Prüfkriterien](ABNAHME.md#ios-simulator-und-funktionsabnahme). Keine Arbeit am Learning-Backend, Walldorf, BMW oder AUTEC.

**Historisches Paket nach 5.2:** Original-Parallax-Kulisse und kompakter Cockpit-Logo-Rahmen; nach zwei jeweils freigegebenen Sichtläufen und bestandener Abnahme neuer interner TestFlight-Build. Ausgangspunkt: Upload 1.0 (5.2), [GitHub](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52134649557).

## Freigabepolitik
- Tests nur nach ausdrücklicher Freigabe durch Christoph, auch nach einem Deployment. Die laufende Cloudflare-Bereitstellung kann über ihren Status verfolgt werden. [Arbeitsregeln](../AGENTS.md)
- Die Schritte 1–4 beschreiben die ursprüngliche Grundlagenphase. Der aktuelle Demo-Auftrag steht im Abschnitt oben.
- Änderungen über eigene Branches und Pull Requests vorbereiten. Merge nach main und Live-Veröffentlichung benötigen die entsprechende Freigabe. Die Walldorf-Anbindung und ihre Testumgebung bleiben ein eigener Auftrag.
- Vor Schritt 5 Anforderungen bestätigen bzw. Abweichungen sammeln. Erst Toolchain aufbauen, danach Testumgebung, danach Entwicklung.
- Priorität: Bedienung und korrekte Trennung Action/Lernen, dann Engine, dann Content, dann Zusatzmodi.
- GitHub ist maßgeblicher gemeinsamer Arbeitsstand. Kleine Commits, Tests dokumentieren, keine fremden Repo-Änderungen.

## Entscheidungsregister
| ID | Entscheidung | Status |
|---|---|---|
| D01 | Projekttitel Word Invaders – Battle for English | Nutzerentscheidung |
| D02 | Normales Auto-Feuer unabhängig von Wortzielen | Nutzerkritik und überarbeitetes Konzept |
| D03 | Feste Wortoptionen, separater Steuerbereich; keine unbeabsichtigte Antwort | Historischer Entwurf, für die aktuelle HTML-Demo durch D14 ersetzt |
| D04 | iPhone zuerst, Laptop ebenfalls | Aktuell HTML-Demo, Engine später |
| D05 | TypeScript, Phaser 4, Vite, Cloudflare Workers/D1, später Durable Objects | Architekturvorschlag aus Gespräch; Versionswahl in Schritt 5 |
| D06 | 410 Schulvokabeln aus dem Learning-Backend, falsche Antworten 0 XP | In Word Invaders live |
| D07 | 60 s / 3 Leben / 10 Startwörter / 10 Lern-XP / 25 Action-Punkte | Historische V3-Referenz, heutige Runde ohne Limit |
| D08 | Schreibaufgaben zwischen Missionen; gemeinsame Walldorf-Lernstufen und XP-Regel (Üben bis 10 je Wort/Tag) | 20 Schreib-XP zurückgestellt; keine abweichende Lernlogik |
| D09 | Elternkontrolle, Offline-Einzelspieler, kein öffentliches Leaderboard im ersten Release | Architektur-/Sicherheitsannahme, vor Release konkretisieren |
| D10 | Marken-/Titelschutzprüfung vor einer öffentlichen Vermarktung | Offen, gleichnamige Spiele bekannt |
| D11 | Echtes iPhone nicht verfügbar in Chat-Prototypprüfung | Offen; Freigabeblocker |
| D12 | Exakte Auswahlregeln/Touch-Protokoll sowie Server-Offline-Strategie | Dokumentierte Designentscheidung, in Schritt 5–9 testen |
| D13 | Das Learning-Backend verwaltet den Lernstand. Spielstände und Action-Punkte bleiben im jeweiligen Spiel. | Word Invaders ist angeschlossen. Walldorf bleibt zurückgestellt. |
| D14 | Endlosflug, freie X/Y-Steuerung und ein Wortbonus im Spielfeld | Bestandteil von Demo_V25 |
