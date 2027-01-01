# Großer Code Review – Word Invaders / Draft.13

**Status: vorbereitet, nicht freigegeben.** 31.12.2026 · codex-autec · [PR #31](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/31), `codex/wi-draft13-mock`.
Untersuchter Quellstand: `03203075ad4cfad9ed07344f533f746cb051fb02`; anschließender Aufräumcommit entfernt ausschließlich zwei nach statischer Referenzsuche ungenutzte Variablen und konsolidiert Dokumentation. Keine erneuten Tests/Builds in dieser Runde.

## 1. Auftrag für den unabhängigen Reviewer
Prüfe zuerst AGENTS.md und HANDOVER.md. Vergleiche den vollständigen PR, nicht nur den letzten Commit. Prüfe Abweichungen zur Basis, konkrete Fehlerpfade, Datenschutz, Spielbarkeit, Vertragskonformität, Performance und Wartbarkeit. Dokumentiere je Befund Priorität, Datei/Funktion, Reproduktion (oder statischen Beleg), erwartetes Verhalten, Fixvorschlag und Abnahmekriterium. Keine Änderungen ohne Auftrag; keine Tests ohne separate ausdrückliche Freigabe. Keine Produktionsdaten oder Kinderkonten verwenden. Codemagic, iOS-Workflows, Signatur, Upload-Trigger und TestFlight sind ausschließlich Sache von Antigravity/Gemini. Keine Änderungen an anderen Repos.

**Vergleichsstände (zu Beginn der Vorbereitung):**
- main: `a656a282d885d558d6cdb80c289337a2b81efdd5` (nicht live verifiziert)
- iOS-Quellbasis: `codex/ios-testflight @ e8eb8accd070043403dfa82d296080d50a8aef20` (kein Nachweis eines installierten Builds)
- Learning-Backend: `5d1f917`, API v2 draft.13, nicht live.
- Colibra: `ec89e09`, verbindliches Lernkonzept, insb. docs/KONZEPT.md, REVIEW_GESAMT.md und MI_TIEMPO.md.
- [Integrationsvertrag und letzte Testnachweise](DRAFT13-INTEGRATION.md). Historische v1-Angaben sind nicht Vertragsgrundlage. Vor Merge aktuellen Git-Stand aller relevanten Branches erneut abgleichen; Konflikte mit PR #30/iOS nicht stillschweigend überschreiben.

## 2. Systemlandkarte / Prüfumfang
| Schicht | Einstieg | Verantwortung |
|---|---|---|
| Action und UI | [demo/index.html](../demo/index.html), [ios/flight.js](../ios/flight.js), [ios/boss.js](../ios/boss.js) | Flug, Gegner, Treffer, VFX, Boss, Wortkapseln, Cockpit; Lernen darf Action nicht blockieren. |
| Lernclient | demo/index.html: LearningV2, prepareNext, syncV2, Missions-/Korrekturlogik | Serverpläne, Cache, Outbox, Ereignisse; keine lokale Berechnung gemeinsamer XP/Freischaltungen. |
| Web-Transport | [src/worker.mjs](../src/worker.mjs): draft13 | getrennte Device/Child-Cookies, eingeschränkter Proxy, DRAFT13_ENABLED standardmäßig aus; alte v1-Route separat. |
| Offline Web | [demo/sw.js](../demo/sw.js), [scripts/build.mjs](../scripts/build.mjs) | öffentliche Shell, Build-Cacheversion, keine API-Antworten im Cache. |
| Native Transport | [ios/App/GameAPI.swift](../ios/App/GameAPI.swift), [ios/App/Draft13Store.swift](../ios/App/Draft13Store.swift) | feste Origin, Bridge, Keychain-Record mit zwei Credentials, iOS-Paket; native Bestätigung fehlt. |
| Vertrag/Nachweise | [tests/draft13.test.mjs](../tests/draft13.test.mjs), [tests/draft13-browser.test.mjs](../tests/draft13-browser.test.mjs) | Original-Mock und Chromium/Phaser mit Fixtures; keine echte D1-/Geräteabnahme. |

Datenfluss: Kopplung → Geräte-Cookie → Profilwahl/PIN → Kind-Cookie → Snapshot/Serverplan → Anzeige/Antwort → einzeln persistierte Event-ID → Batch-Sync/Receipt → bestätigte XP, Pakete, Mi Tiempo. Offline nur zuletzt autorisierter Spieler, gültige Serveraufgaben, keine neue Reservierung. Gast/kein Plan = Action ohne gemeinsame Lern-XP.

## 3. Befunde aus der statischen Vorprüfung
P0 = Freigabeblocker; P1 = vor Produktivfreigabe klären; P2 = Wartbarkeit/UX, keine eigenmächtige Großrefaktorierung. Die folgenden Risiken sind aus dem Quellcode abgeleitet, nicht als reproduzierte Produktionsfehler zu behandeln. Alle bleiben offen bis zu unabhängigem Befund und Nachweis.

| ID | Priorität | Befund / Codebeleg | Erwartung / Abnahme | Zuständig |
|---|---|---|---|---|
| R01 | P0 | LearningV2.restore erfasst Cache vor Netzwerk-Awaits und kann ihn danach bei Netz-/5xx-Fehlern hydratisieren, ohne die aktuelle Sitzungsmarke erneut abzugleichen. forget betrachtet fehlende sessionId als Eigentum. Ein gleichzeitiger Logout/Profilwechsel könnte alte Anzeige reaktivieren oder neuen Cache löschen. | Verzögerte Restore-/Logout-Antworten und zweiter Tab; kein fremdes/stales Profil, kein Löschen neuer Sitzungen. Epoch-/Ownership-Check nach jedem Await, auch bei Fehlern. | WI |
| R02 | P0 | LearningV2.flush prüft Ownership vor POST, danach verarbeitet es Ergebnis anhand des aktuellen this.snapshot und löscht über this.prefix(). verify/metrics können parallel laufen; spät eintreffende Generation/Versionswerte können einen frisch bestätigten Stand überschreiben, dropStaleEvents könnte neue Events entfernen. | Deterministischer Test mit verzögerter Antwort, Reset/Profilwechsel zwischen Request und Receipt, parallelem Verify. Immutable Request-Kontext, keine Rückwärtsbewegung der Generation, Receipt nur für ursprünglichen Batch/Scope, keine Datenverluste. | WI + Backend |
| R03 | P1 | LearningV2.loadEvents prüft nur eventId/generation vor occurredAt.localeCompare; Sortierung zweier gleichzeitig eingeführter Wörter nicht antisymmetrisch. LocalStorage-Zugriff kann bei Quota/Browserpolitik fehlschlagen. Aufbewahrung alter profilbezogener Outbox-Einträge ist zu klären. | Beschädigte/alte Einträge, volles oder gesperrtes Storage, gleicher Zeitstempel; Action bleibt benutzbar, keine unbemerkten Buchungen/Verluste, datensparsame Frist und sichtbarer Sync-Status. | WI + Backend |
| R04 | P1 | restore setzt bei fehlender gültiger Cache-Ablaufzeit lokal now+LEASE; echte serverseitige Session-Laufzeit und Widerruf sind offline nicht prüfbar, Cache ist nicht zusätzlich verschlüsselt. Versionsvergleich deckt nicht ausdrücklich eine Eltern-Einstellungsrevision ab. | Kein neuer Offline-Login; Offline-Lease nie länger als autorisierte Laufzeit, Revocation/Settings beim Reconnect; Entscheidung zu vertrauenswürdigen Geräten, Speicherfrist und verbindlicher API-Auskunft. | WI + Backend + Colibra |
| R05 | P1 | LearningV2 persistiert Introduce-/Antwort-Event und Aufgabenstatus in getrennten Schreibvorgängen. Neustart dazwischen kann Task-Replay mit neuer ID ergeben. Korrektur bei sehr kleinem Pool darf nicht festhängen. | Abbruch an jedem Persistenzpunkt, Retry nach verlorener Antwort; keine doppelte XP/Mi-Tiempo-Buchung, keine ungültige Einführung, keine Korrekturblockade. | WI + Backend |
| R06 | P1 | /next reserviert vor clientseitigem Aussortieren; keine geprüften contextId/Beispielsätze und keine ausdrückliche dauerhafte Freischaltung im Draft.13-Backend. Appübergreifende echte Parallelität noch nicht getestet. | Katalog-/Kontextfreigabe durch Colibra, Backend liefert passende eindeutige Aufgaben oder keine; nicht nutzbare Reservierungen behandeln; 70 Prozent/2 Tage, Reset und dauerhafte Unlock-Regel serverseitig nachweisen. | Backend + Colibra |
| R07 | P1 | Service Worker lädt neue Navigation vom Netz, Assets cache-first; Versionsmischung bei Update/alten Tabs möglich. Offline vor erfolgreichem Install nicht garantiert. | Kaltstart, erster Offline-Aufruf, Update mit offenen Tabs, fehlendes Asset; konsistente Shell, keine API-Daten im Cache, kein Lernverlust. | WI |
| R08 | P1 | Native Bridge/Keychain-Quelle nicht kompiliert. Cookie-Attribute, mehrere Set-Cookie-Header, Reinstall-Marker, Logout/401 und Transportfehler sind plattformspezifisch. | Gemini prüft echte native Wiederanmeldung/Keychain, Offline-Neustart, Trennung der beiden Credentials, Reinstall/Logout/401, keine JS-Tokens. | Antigravity/Gemini |
| R09 | P1 | Browser-Nachweis nutzt synthetische Texturen, SpeechSynthesis-Ersatz, deterministische Hooks; kein optischer/akustischer Nachweis und kein echter Touch-/Tastatur-Gesamtlauf. | Reale Assets, Rand/Safe Area/Cockpittext, Boss/Explosionen/Wracks, Eingabe, Pause, Audio, lange Runde und FPS/Speicher auf Zielgeräten. | WI (Web) / Gemini (iOS) |
| R10 | P2 | Ein großer Inline-Block enthält Lernen, UI und Action; alte deaktivierte Radio-/Challenge-Pfade und historische v1-Routen sind noch vorhanden. | Referenz-/Abhängigkeitsanalyse, modulare Trennung in kleinen Schritten samt Paketierung und Regression; keine blinde Entfernung alter Kompatibilitätswege. | WI |
| R11 | P2 | LearningV2.lastRejected wird durch einzelne Sync-Batches/Reset-Pfade aktualisiert; bei Offline/ungültigen Events muss UI klar zwischen bestätigtem Stand und ausstehendem Sync unterscheiden. | Mehrere Batches gemischter Receipts und Offline-Metriken; Eltern/Kinder sehen keine behaupteten unbestätigten XP, verständliche Rückmeldung, keine sensiblen Logs. | WI |

## 4. Review-Matrix – verbindliche Pädagogik
| Anforderung | Nachweisstand / noch zu prüfen |
|---|---|
| Gemeinsames Tagesbudget nur neuer Bedeutungen | Mock belegte Reservierung/Tag; zugleich echte Apps/Geräte, Berliner Mitternacht inkl. Zeitumstellung, ungenutzte Reservierungen und 2–3 vorab reservierte Wörter noch belegen. |
| Bekannte Bedeutungen unbegrenzt | Practice, kleine Pools/Excludes und Offline-Replay; keine lokale Neueinführung; Fälligkeit/Variation über lange Runde, keine Zwangsfragen. |
| XP 1/3/0 | Auswahl/freie Erstversuche im Mock; appübergreifend keine Doppelbuchung bei Retry/Korrektur; Spielpunkte getrennt. |
| Pakete 70 Prozent an zwei unterschiedlichen Tagen | Serveranzeige; Kontextnachweise und dauerhaftes Unlock fehlen als belastbarer Nachweis. |
| Wiedererkennen ≠ freier Abruf | Serververtrag, drei fällige Erfolge/28-/7-Tage-Pilotregel; keine lokale Umdeutung, serverseitige Kontextvariation prüfen. |
| Mi Tiempo | Serveranzeige countPerSkill; Ausschluss nicht anrechenbarer Aktionen und Retry/Tagwechsel über Apps prüfen. |
| Korrekturen und Kontext | Zwei andere Bedeutungen vor Korrektur; keine XP. Unklare Wörter vorsorglich auslassen; geprüfte Kontexte fehlen. |
| Spielcharakter / Boss / Hören | Boss ohne Vokabeln, Überspringen möglich; optionale ruhige Hörmission ohne Zeitdruck mit Wiederholung; Gastflug immer ohne gemeinsame Lernbuchung. |

## 5. Abnahmeplan nach Freigabe (noch nicht ausgeführt)
- **A – konzentrierter Code-/Diff-Review:** sämtliche R01–R11 nachprüfen; insbesondere Request-/Session-Zustandsmaschine und Datenisolation. PR-Änderungen zu Hauptbranch und iOS-Basis erfassen. Findings als offene Liste mit Zuständigkeit; unabhängige Bestätigung.
- **B – automatisierte lokale Regression:** die beiden Befehle in DRAFT13-INTEGRATION.md, plus neue gezielte deterministische Tests für R01–R05 (erst nach Fix-/Testfreigabe). Nur synthetische Daten, kein Produktionsaufruf. Ein zusammenhängender Prüfdurchlauf sinnvoller als wiederholte Volltests.
- **C – Web-Abnahme:** tatsächliche Assets, Desktop/Tastatur und mobile Browser/Touch; Koppeln, Gast, Sessionverlust, Offline-Neustart, Sync, Reset, Wortvarianten, optionale Missionen, Boss ohne Fragen, Langlauf und Update-Cache. Befunde/Screenshots dokumentieren.
- **D – Backend-Vertragsabnahme:** echte isolierte Testdatenbank, zwei Kinder und mehrere Apps/Geräte, gleichzeitige Reservierung/Events, Duplikate, Settings, Reset, contextId/Unlock und vollständige Berichte. Backend-Entwickler liefert Nachweis, kein Zugriff auf Walldorf erforderlich.
- **E – Native Abnahme:** ausschließlich Gemini; ein genehmigter iOS-Lauf mit echten Assets und Keychain-Szenarien; anschließend separate Produktions-/Releaseentscheidung. Keine neue Signatur, keine Trigger durch Codex.

**Letzter historischer Nachweis:** WI2 5/5 Mock-Vertragstests + 1/1 Chromium/Phaser-Spieltest (Fixtures), JS-Syntax grün auf dem Stand vor diesem Aufräumcommit. Kein erneuter Lauf, kein echter Backend-/iOS-/Gerätetest. Die grüne alte Prüfung ist keine Freigabe für den neuen Commit.

## 6. Review-Ergebnis und Definition of Done
- [ ] Unabhängiger Reviewer hat alle Schichten, Vertragsregeln und R01–R11 bewertet; neue Befunde ergänzt.
- [ ] P0 behoben und reproduzierbar nachgewiesen; P1 abgeschlossen oder ausdrückliche Risikoentscheidung vor Freigabe; P2 geplant.
- [ ] Code/Doku konsistent, Teststand mit Commit/Datum/Umgebung/Ergebnis belegt; keine physischen Geräteprüfungen vortäuschen.
- [ ] Backend- und Colibra-Entwickler bestätigen ihre Gates; keine eigene pädagogische Neudefinition durch WI.
- [ ] Git-Stände abgeglichen; separate Freigabe vor Merge, Deployment, v2-Aktivierung und iOS-Release. Vor Veröffentlichung Rückfallversion und sichere Trennung v1/v2 prüfen.
- [ ] HANDOVER und Changelog aktualisiert, keine Fremdänderungen überschrieben.

**Aufräumgrenze:** Die alten v1-Notizen bleiben als historische Referenz; keine Branches, Assets, Workflows, Testfixtures oder Kompatibilitätsrouten gelöscht. Veraltete mehrfach kopierte Statusabsätze werden durch Links zur maßgeblichen Integrationsdoku ersetzt. Kein allgemeiner Code-Freeze über andere Agenten hinweg.
