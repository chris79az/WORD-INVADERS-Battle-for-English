# Draft.13 – gemeinsames Lernsystem (Word Invaders)
Stand 31.12.2026 · codex-autec · Entwicklungsstand, nicht veröffentlicht.

## Verbindliche Basis
- Colibra/main: docs/REVIEW_GESAMT.md und docs/KONZEPT.md, insbesondere Kapitel 8; Colibra bestimmt Pädagogik.
- Learning-Backend/main `5d1f917`: docs/api/README.md §15, docs/api/openapi.yaml und echter Mock.
- Basis des Spielcodes: `codex/ios-testflight @ e8eb8ac` (aktuelle Cockpit-/Boss-Fassung); nicht mit älterem Web-main überschreiben. PR #30 enthält die frühere Konzeptplanung; dieses Dokument beschreibt den tatsächlichen Stand.
- Keine Übernahme alter v1-Demo-Profile oder Lernstände, kein paralleles Schreiben nach v1.

## Implementiert
| Regel | Umsetzung |
|---|---|
| Gemeinsames Tagesbudget | GET /v2/me/next; Server reserviert neue Bedeutungen. Keine lokale Neuwortplanung. Anzeige newToday vom Server. Eine neue Bedeutung wird beim ersten gezielten Anzeigen mit `mode:introduce` erfasst (auch wenn übersprungen). Kein XP dafür. Neue Aufgaben sind nur am reservierten Berliner Tag spielbar. |
| Bekannte Bedeutungen | Server-Plan, `mode=practice` als Fallback, Ausschluss der letzten drei Bedeutungen; bei kleinem Pool erneute Practice-Abfrage ohne Ausschlüsse. Keine Mengenbegrenzung. Keine geeignete Aufgabe oder keine Verbindung: Endlosflug ohne Frage. |
| XP | Auswahl in beiden Richtungen, `skill:read, help:choices, mode:game`; optional freier Abruf und Hörmission mit `help:none`. Nur bestätigte Server-XP; lokale Spielpunkte und Boni getrennt. Keine Gast-Lern-XP oder v1-Buchungen. |
| Korrektur | Richtige Übersetzung im Cockpit, kein Lebensverlust allein durch Wortfehler; gleiche Aufgabe nach zwei anderen Erstversuchen mit firstAttemptEventId / correction. Keine zusätzlichen Lern-XP. Verpassen eines Bonus ist kein Antwortversuch. |
| Pakete | GET /v2/me/packages; serverbestätigte 70%-/Zwei-Tages-Regel, keine lokal berechneten Freischaltungen. |
| Mi Tiempo | GET /v2/me/reward; nur Serverstand, einschließlich countPerSkill. Keine eigenen Minutenvergabe oder Belohnungsbuchung. |
| Boss | Schild durch Treffer öffnet Rumpf; vollständig ohne Lernfragen gewinnbar. Optionaler Schildcode aus drei bekannten servergeplanten Aufgaben im Pausenmenü, Fehler/Skip kein zusätzlicher Schild oder Schaden. |
| Hörmission | Freiwillig und ruhig im Menü; Audio per vorhandener Gerätesprachausgabe, verborgener Wortlaut, beliebig oft anhören, Textantwort serverseitig bewertet; unpassender Pool = keine Mission. |
| Kontext | Keine erfundenen Beispielsätze. Erkennbar doppeldeutige, überlappende oder als confusable markierte Bedeutungen werden vorsorglich ausgelassen. Verlässliche redaktionelle Kontextfreigabe fehlt im Backend. |
| Offline | Bereits geladene gültige Aufgaben im Arbeitsspeicher; Tageswechsel invalidiert neue Reservierungen. Profilgebundene Outbox mit stabiler Event-ID (lokale Speicherung, kein Bearer in localStorage); Retry/Duplikate; bei unbestätigten Kontakten keine neuen Abrufe. Nach Neustart erneute Kopplung/Anmeldung und Nachsync. |
| Profiles | v2-Gerätekopplung + Kinder-PIN, pro Profil getrennte Outbox. Token nur im Arbeitsspeicher. Gastmodus separat mit Beispielaufgaben ohne gemeinsame Lern-XP. Elternansicht zeigt nur bestätigte eigene Übersicht; ausführlicher Elternbereich bleibt Educador. |

## Test
`LEARNING_BACKEND_DIR=/pfad/zum/Learning-Backend node --test tests/draft13.test.mjs` (Backend `5d1f917`, Node 24, npm ci im Backend). Der Test lädt die tatsächliche Clientklasse aus demo/index.html, den echten Word-Invaders-Worker und den unveränderten Backend-Mock. Kein Internetdienst oder echter Account.
- 1/1 Integrationstest (mehrere Assertions): Kopplung, PIN, Server-XP 1/3, Wiederholung, Antwortverlust/Deduplikation, Offline-Ausgang/Neustart/Nachsync, zweite App sieht gemeinsamen Stand, Practice ohne neue Reservierungen, Einführung/Skip ohne XP, ungültige Reservierung nach Tageswechsel, Kontextfilter, Pakete/Reward, deaktivierter Proxy außerhalb Freigabe und Routen-Allowlist.
- JS-Syntaxcheck des Inline-Spiels und Workers grün; kein vollständiger Browser-/Spieltest, kein iOS-/Simulator-Test. Native Bridge-Änderung ist Quellcode, nicht gebaut.
- Test prüft Client-Vertrag, nicht serverseitige echte D1-Parallelität, dauerhafte Paketfreischaltung, Langzeittests über 28 Tage, visuelle Abnahme, tatsächliche Audioausgabe oder sämtliche Boss-Hitpfade.

## Offen / Freigabegates
1. Backend: geprüfte Kontextdaten und stabile Kennzeichnung mehrdeutiger Wörter; dauerhafte Paketfreischaltung unabhängig von Katalogänderung; echte Konkurrenz- und Offlinefälle prüfen. Die Mock-Antworten sind nicht Produktionsnachweis. API v2 noch nicht live.
2. App: sichere persistente Gerätekopplung (Web HttpOnly/Native Keychain; aktuell nur RAM-Tokens, ein neuer Kopplungscode nach Neustart kann erforderlich sein), vollständig profilgebundener Cache für Offline-Neustart (aktuell nur Outbox bleibt), unabhängige Sicherheitsprüfung gespeicherter Lernereignisse/Reset und Fehlermeldungen, Browser-Spielabnahme und Plattformtests. Kein Offline-Login bzw. kein selbst erzeugter neuer Plan.
3. DRAFT13_ENABLED ist standardmäßig aus; die v2-Proxy-Weitergabe ist nur in explizit aktiviertem Mock-Test möglich, spätere Aktivierung/Deployment separat nach Christophs Freigabe. Alte Live-Version bleibt unverändert.
4. Integration in main nach Abstimmung mit PR #30 und aktuellem iOS-Branch; native Abnahme, iOS-Build und TestFlight ausschließlich Antigravity/Gemini. Keine Änderungen an Codemagic, Signatur, Upload-Trigger oder Workflows.

## Reproduzierbarkeit
Der Test benötigt den originalen Backend-Mock aus dem genannten Commit (mit npm ci). Repo-Vertrag: `demo/index.html`, `src/worker.mjs`, `ios/App/GameAPI.swift`. Der bestehende v1-Code des Workers verbleibt für Altclients; die neue Spielseite verwendet ausschließlich v2. Kein zusätzlicher produktiver Dienst und keine neue Abhängigkeit im Spiel.
