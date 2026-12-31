# Technische Architektur und Schnittstellen

## WI1/WI2 – 31.12.2026 (PR #31)
Sichere Wiederanmeldung und Offline-Neustart im Entwicklungsbranch: getrennte HttpOnly/Secure/SameSite=Strict-Geräte-/Kind-Cookies, im iOS-Quellcode getrennte Keychain-Einträge (ThisDeviceOnly); keine Tokens, PIN oder Kopplungscodes im JS-Speicher. Lokale, profil-/generations-/versionsgebundene Aufgaben und einzeln persistierte Ereignisse mit stabilen IDs; Abmeldung auch offline, Abgleich beim Reconnect, Reset-Schutz, keine lokalen Lern-XP. Maximal 24 h Offline-Fortsetzung der zuletzt online bestätigten Sitzung auf einem vertrauenswürdigen Gerät; kein neuer Offline-Login, keine neue Wortreservierung. Statische öffentliche Web-Assets offline via Service Worker (Cache-Version aus Build-Inhalt, API nie gecacht).
**Entwicklungsstand, nicht live:** [Details, Tests und Freigabegates](DRAFT13-INTEGRATION.md). iOS-Keychain-Quellcode nicht kompiliert; TestFlight/Simulator bei Gemini. Historische v1-Angaben unten gelten nur für Altversionen.

Die [aktuelle HTML-Demo V25](SPIELKONZEPT.md#aktuelle-html-demo) läuft mit Phaser 4. Ihr Worker liefert das Spiel aus und verbindet es über das Service Binding `LEARNING_BACKEND` mit der Lern-API. Die folgenden Engine- und V3-Abschnitte dokumentieren Entwürfe. Der [implementierte API-Vertrag](https://github.com/chris79az/Learning-Backend/blob/main/docs/LB5.md) gilt für die laufende Demo.

## Aktueller iOS-Aufbau (PR #23, V26)

- SwiftUI/WKWebView lädt das lokal gepackte Phaser-Spiel, keine reine Online-Webhülle. [Paket](../ios/package-game.mjs), [native Ansicht](../ios/App/WordInvaders.swift).
- iOS-CSS überlagert die vollflächige Kamera mit freigestelltem HUD, Radar und dynamischen Anzeigen; native Safe Areas und Strebenbegrenzung. Web-Demo bleibt von iOS-Layout getrennt.
- [Native API](../ios/App/GameAPI.swift) bindet vorhandene Word-Invaders-Endpunkte an; kein Datenbankzugriff aus der App. Separate [Simulator-App](../ios/project-simulator.yml) ersetzt nur die API durch [Offline-Mock](../ios/SimulatorSupport/OfflineGameAPI.swift) und erzeugt vier feste Gast-Szenen über den Simulator-Paketmodus. Der Web-/TestFlight-Build enthält diese Fixture nicht.
- [Manueller Simulator-Workflow](../.github/workflows/ios-simulator.yml) ohne Signing/Apple-Secrets; Fastlane Snapshot. [iOS-Details und Prüfstand](../ios/README.md). Neue Infrastruktur ungeprüft, keine weiteren Läufe/Uploads ohne Freigabe.

## 1. Technologiestack und Laufzeit
| Bereich | Ziel |
|---|---|
| Client | TypeScript strict, Phaser 4, Vite, HTML/CSS für native UI |
| Rendering | Phaser WebGL, Canvas-Fallback wenn tragfähig; Originalgrafik und später Asset-Atlas |
| Hosting | Cloudflare statische Assets + Workers API, getrennte Staging-/Live-Konfiguration |
| Datenbank | Cloudflare-D1 des Learning-Backends für Wortbestand, Profile und Lernfortschritt. Word Invaders nutzt das Service Binding. |
| Offline | IndexedDB für Wort-/Asset-Version und Event-Outbox, Service Worker/PWA nach Freigabe |
| Tests | Vitest für reine Logik; Playwright für Browser/Viewport-Emulation; echter Safari-iPhone-Test manuell |
| Multiplayer später | Durable Objects + WebSockets, serverautoritativ; noch keine Ressourcen |
| Native App später | Capacitor optional, webbasiertes Release zuerst |
| Versionsverwaltung | GitHub, Lockfile und minimale CI ab Schritt 5 |

Genaues Node-LTS-/Phaser-/Tooling-Release und API-Kompatibilität in Schritt 5 anhand offizieller Dokumentation und Test festschreiben, nicht hier raten. Kein Framework zusätzlich, keine KI-Laufzeit. Kosten und Limits in Schritt 6 gegen aktuelle Tarife/Bestand prüfen; Kostenlosigkeit nicht garantieren.

## 2. Schichten und Modulgrenzen
```mermaid
flowchart TD
  UI[HTML UI: HUD / Antwort / Steuerung] --> IN[Input Adapter]
  IN --> C[Session Controller]
  C --> A[Action Core]
  C --> L[Learning Core]
  L --> C
  A --> R[Phaser Renderer]
  C --> UI
  C --> S[Persistence Port / Outbox]
  S --> API[Word Invaders Worker / API-Adapter]
  API --> W[Abgesicherte gemeinsame Walldorf Lern-API]
  W --> D[(Walldorf D1)]
  API --> G[(Optionale separate Action-Speicherung)]
```
| Modul | Zuständigkeit / Ausschluss |
|---|---|
| Session Controller | Zustände, Mission, Pause, Routing validierter Kommandos, Bonus-Ereignisse. Keine Browser-/DB-Abhängigkeit in Kernregeln. |
| Input Adapter | Pointer-/Touch-/Keyboard-Kanal, Besitz pro Pointer, Frage-ID-Snapshot, Abbruch. Keine Bewertung oder Kollision. |
| Action Core | Zeit, Schiff, bewegliche Gegner, normale Schüsse/Gefahren, Action-Punkte, Leben, Schild, Bonusdauer. Keine Wörter, Learning-XP oder Schreibbewertung verändern. |
| Enemy/Wave Config | Datenbasierte Spawn- und Angriffsmuster, Typen und Wellen; validierte Konfiguration. |
| Collision Engine | Ausschließlich Action-Layer-Kollisionen; keine Wortziele in gewöhnlichen Kollisionsgruppen. |
| Learning Core | Item-Auswahl, eindeutige Optionen, Bewertung pro Versuch, Feedback, Wiederholung, Lern-XP-Ereignis. Keine Positions-/Physikabhängigkeit. |
| UI / Renderer | Anzeigen, Aktionen weiterreichen, Spezialstrahl animieren. Keine Autorität über Punkte, Leben, XP. |
| Asset Manager | Assets zentral laden, Version und Fallback; keine externen fremden Assets ohne Rechte. |
| Persistence Port | Persistieren, Laden, Offline-Outbox, Rückmeldung; Speicheradapter austauschbar. |
| Word Invaders Worker / gemeinsamer Lern-API-Adapter | Authentifizierter Zugriff auf die künftig abgesicherte Walldorf-API; kein eigenes Lernledger und kein direktes D1-Binding. |
| Multiplayer Adapter (später) | Server-Zustandsreplikation/Verbindungsstatus; keine direkte UI-Kopplung. |

Abhängigkeit: reine TS-Domäne kennt weder Phaser noch DOM noch Cloudflare. Adapter hängen von Ports der Domäne ab. Keine gegenseitigen Kreisimporte zwischen Action und Learning. Session Controller ist einzige Brücke. Event-Daten sind unveränderlich; Renderer projiziert State, darf ihn nicht heimlich mutieren.

## 3. Zukünftige Verzeichnisstruktur (keine Ordner/Scaffolding jetzt)
```
src/
  core/                   # pure domain, clock, shared types
  action/                 # movement, enemies, collision, score
  learning/               # selection, attempts, validation, feedback
  session/                # state machine, commands, integration
  adapters/input/         # DOM pointer, touch, keyboard
  adapters/render/        # Phaser scenes, native UI bindings
  adapters/storage/       # IndexedDB, API adapter, outbox
  config/                 # typed mission / difficulty / enemy configs
  ui/                     # native controls, responsive shell
worker/                   # Action-API, auth und Adapter zur gemeinsamen Lern-API
migrations/               # nur eigene Action-Daten falls erforderlich; kein Walldorf-Schema
tests/unit/
tests/integration/
tests/e2e/
public/assets/            # original assets and licenses
reference/archive/        # preserved chat prototypes
docs/
```
Keep initial project single package unless real need for workspace. Shared DTO/schema can be a dependency-free boundary folder. No copy of demo source into production; use reference behavior as acceptance criteria.

## 4. Zustandsmodelle und Timing
Session: idle → running → paused → running → ended → idle/start; terminal paths from running on time/objective zero lives. On pause freeze game clock, pending feedback, projectile movement, spawn, bonus, invulnerability; clear pointer ownership and key state. Resume reset wall-clock baseline (no catch-up). Restart creates new session ID; no stale callbacks/events allowed.
Question: none → awaiting_answer → feedback → none/awaiting_answer; no transition from movement/normal hit. One active question ID per session, one accepted attempt ID per question. Question feedback exists even if mission ends; unattempted question discarded or persisted as pending without counting wrong.
Action simulation can use fixed timestep 60 Hz with bounded accumulator/max catch-up, render at device refresh separately; no frame-dependent speeds. Interpolation only for render. All durations use game clock, wall timestamps only for persistence/scheduling. Random generator injectable with seed for reproducible tests; production uses suitable random seed. Pause on blur/visibility/pagehide; on resume never auto-fire or advance offline clock retroactively.

### Input contract der V3-Referenz
Data shape (design only, not code): MoveIntent(sessionId, normalizedX 0..1, inputSource); SelectAnswer(sessionId, questionId, optionId, gestureId); PauseIntent; ResumeIntent; RestartIntent.
- Control input x maps from actual content bounding box, clamped. Game ships respect safe margins. Pointer captured when possible, fallback TouchEvent for older input runtime, native range keyboard/input fallback. Coordinate transforms once at adapter.
- Answer press stores pointer/gesture ID, question ID, target option, start position. Accept only valid same-target release while playing/current question, within target bounds, travel below chosen threshold (demo 16 CSS px). Reject cancel, drag, stale ID, disabled state, duplicate. Pointerdown doesn't submit. Native keyboard/assistive click only once; suppress duplicate synthetic click after pointer/touch.
- Dedicated slider/drag area and native answer buttons; no click listener on Canvas for answers. Pointer ownership is exclusive: steering can't turn into answer. Clear on pause, change, capture loss; prevent scrolling only within steering surface. No double-tap/longpress requirement. Track one steering pointer and one answer pointer independently, in either start order. Starting, releasing or cancelling either gesture leaves the other active. Ignore extra pointers for an occupied role. Single-finger play remains supported.
- Render answer labels and in-field word labels from same immutable option array/IDs; same order throughout question/feedback. Option targets anchored to layout, not physics positions.

### Collision and event contracts der V3-Referenz
| Layer | Intersects | Emits |
|---|---|---|
| NormalShot | ActionEnemy only | EnemyDestroyed(enemyId, scoreDelta) once |
| EnemyShot / hazard | Player / shield only | PlayerDamaged or ShieldConsumed |
| WordTarget | no physics overlap for ordinary shots | none |
| SpecialBeam (visual) | selected option ID only; no physics | animation after AnswerResolved |
| Player / motion | defined bounds | PositionChanged; no learning event |

Answer command flow: UI valid press → Controller verifies session/question/phase and unique gesture → Learning Core computes evaluation → emits AnswerResolved(attemptId, wordId, optionId, correct, correctText, xpDelta) → Controller optionally applies BonusGranted → renderer shows text and beam to target → persistence queue (gemeinsame API; lokale XP nur vorläufig). No damage event on AnswerResolved. Normal scoring and Action Core cannot call the learning evaluation API. XP and ActionScore are separate integer counters; normal collision never changes XP.

### Historische Testparameter der V3-Referenz
MissionConfig { id, durationSec, initialLives, waves, actionDifficulty, attackSlowFactor }; EnemyConfig { id, health, movement, firePattern, score }; WeaponConfig { id, rate, speed, duration }; LearningConfig { itemCount, choices, feedbackSec, repeatGap, mode, rewardPolicy }. Values from V3 reference (60 s, 3 lives, 25 normal points, 10 Demo-XP (ohne Tagesgrenze; produktiv Walldorf-Regel), 8 s Doppellaser, 2.15 s feedback) initial test fixtures, not production balancing. No dynamically evaluated remote code. Validate finite ranges and references before starting a mission.

## 5. Gemeinsames Lernsystem / Datenhoheit (Schritt 8)
**Aktueller Stand:** Word Invaders nutzt die Ziel-D1 des Learning-Backends mit 410 Schulvokabeln. Der Worker liefert die freigegebenen Profilvornamen über `GET /api/profile-options`. Anmeldung und Antwortspeicherung laufen über `/api/session` und `/api/answers`. Der Elternbereich nutzt ein eigenes Service Binding. Walldorf und seine Daten bleiben zurückgestellt.

```mermaid
flowchart TD
  WI[Word Invaders] --> W[Word Invaders Worker / Adapter]
  W --> LA
  P[Elternbereich] --> LA[Learning-Backend]
  LA --> DB[(Learning-Backend D1)]
  W --> A[(Optionale eigene Action-Daten)]
```

### 5.1 Historische Walldorf-Quellcodeprüfung
Grundlage: chris79az/walldorf-adventure auf GitHub, main, gelesen am 26.12.2026:
- [packages/backend/db.ts](https://github.com/chris79az/walldorf-adventure/blob/main/packages/backend/db.ts) (Blob 8230a2bf): players(id, name, unit), words(en PRIMARY KEY COLLATE NOCASE, de, means, unit, source, pos, removed), answers(n, id UNIQUE, player, word, kind, ok, chapter, at, day), saves, resets(game, learn) und meta.
- [packages/backend/api.ts](https://github.com/chris79az/walldorf-adventure/blob/main/packages/backend/api.ts) (Blob 8f324cc9): GET /api/spieler, POST /api/stand; letzterer nimmt heute clientseitig geliefertes ok, kind, word und day an, dedupliziert per id, liefert Wortliste/Katalogmarke, Antworten und Abenteuerstände. Kein sicherer unveränderter Integrationspfad für zusätzliche Anwendungen.
- [packages/vocab-core/index.ts](https://github.com/chris79az/walldorf-adventure/blob/main/packages/vocab-core/index.ts) (Blob a4bf7367): id(en)=en.toLowerCase(), replay rekonstruiert Lern-XP, Lernkasten/Boxen und tägliche Berechtigung aus Antworten; kind=word 30 XP, practice 10 XP, erste Antwort je Wort/Art/Tag verbraucht Berechtigung unabhängig von Korrektheit. Früh vor Fälligkeit korrekt erhöht die Box nicht. Fehler setzt Box 1. Keine separate XP-Tabelle erforderlich.
- [packages/backend/gate.ts](https://github.com/chris79az/walldorf-adventure/blob/main/packages/backend/gate.ts) (Blob e6fe2c80): vorhandener gemeinsamer Gerätezugang/cookie, kein nachgewiesener profilgebundener App-übergreifender Zugriff. Offene Links dürfen niemals automatisch Zugriff auf Kinderprofile der Lern-API gewähren.

### 5.2 Historischer Entwurf einer Walldorf-Anbindung
| Daten | Führende Quelle und Nutzung |
|---|---|
| Profil | Walldorf players.id; bewusste profilgebundene Verknüpfung, niemals Name allein oder frei vom Client gewählte ID |
| Wort/Unit | vorhandenes words.en, kanonischer Schlüssel en.toLowerCase(), Katalogmarke meta.woerter; nur aktive zugelassene Schulwörter; read-only Cache |
| Antworten | bestehender Walldorf-Antwortledger; eindeutig namespaced Versuch-ID, servervalidiert, kind=practice für Word Invaders |
| Lern-XP/Lernkasten | gemeinsame replay-Regel über alle bestätigten Antworten, keine lokalen autoritativen Summen; gemeinsame tägliche XP-Berechtigung |
| Reset | Walldorf resets.learn als Generation der Lerndaten; jeweils prüfen, veraltete Offline-Versuche verwerfen |
| Abenteuerstände | nur Walldorf saves, Word Invaders liest/schreibt sie nicht |
| Action-Stand | lokal bzw. eigene Word-Invaders-Persistenz, niemals Walldorf saves; keine gemeinsamen Action-Resets |
| Eltern | bestehender zentraler Elternbereich, neue gemeinsame API muss dieselben autorisierten Zugriffs-/Lösch-/Reset-Regeln respektieren |

Word Invaders benutzt bei der späteren Integration semantisch kind=practice und einen reservierten Herkunftswert chapter=word-invaders für Kompatibilität mit dem vorhandenen Ledger (genauer Vertrag und mögliche Nebenwirkungen auf Statistiken erst im Integrationstest prüfen). IDs z.B. wi:<UUID>, innerhalb der vorhandenen Längenbegrenzung. Keine de-facto-PK-Änderung, keine neuen Tabellen oder Migration ohne separate Genehmigung. Falls die sichere Integration zusätzliche serverseitige Tickets oder eine eindeutige Fragebindung erfordert, zunächst isoliertes Testschema und kompatiblen Übergang entwerfen; Produktivschema erst nach ausdrücklicher Freigabe.

## 6. Historischer API-Entwurf und weiterführende Synchronisierung

Für V25 gilt der [LB5-Vertrag](https://github.com/chris79az/Learning-Backend/blob/main/docs/LB5.md). Die nachfolgende Skizze beschreibt den älteren Entwurf.
Neue, separat freizugebende, versionierte Schnittstelle auf Walldorf-Seite; keine Nutzung des ungeprüften bestehenden /api/stand als allgemeine Schreib-API. Word Invaders nutzt einen austauschbaren LearningPort und zunächst Mock/Fixture; spätere authentifizierte Server-zu-Server-Anbindung mit minimalem Zugriff (z.B. Service Binding nach technischer Prüfung), keine Datenbankzugangsdaten im Browser. Der bestehende Walldorf-Client muss über einen kompatiblen Übergang denselben autoritativen Bewertungs- und Synchronisierungsweg nutzen; andernfalls ist die gemeinsame Lern-API nicht sicher produktionsreif. Bestehende Historie bleibt erhalten und wird nicht nachträglich umbewertet.

Vorgeschlagene Verträge, keine implementierten Endpunkte:
| API-Vertrag | Inhalt |
|---|---|
| GET /api/learning/v1/catalog | aktive Schulwörter, Units, Varianten, Katalogmarke; bedingtes Laden |
| GET /api/learning/v1/profile | autorisierte verknüpfte Spieler-ID, Unit, Reset-Generation |
| GET /api/learning/v1/progress | kanonischer Lernstand, bestätigte XP, Lernkasten, Cursor/Revision, Reset-Generation |
| POST /api/learning/v1/questions | profilgebundene Frage-ID, Version, Wortschlüssel, Richtung, erlaubte Optionen und Gültigkeit; Auswahl nach gemeinsamem Lernkasten |
| POST /api/learning/v1/attempts | Versuch-ID, Frage-ID, ausgewählte Option oder Eingabe, Katalogversion, Reset-Generation; Server bestimmt korrekt/falsch, Tagesberechtigung, XP und Revision |
| POST /api/learning/v1/sync | geordnete Offline-Outbox, Cursor, Katalogmarke, Generation; bestätigte/abgelehnte IDs, kanonischer Fortschritt |

Kein vom Client behauptetes ok/xp/day als Autorität. Server validiert Identität, Profilbindung, immutable Frage/Ticket, Kandidatenmenge, Wortversion, Zeit und Generation, wertet selbst aus; keine Entscheidung aus physischer Kollision. Tagesgrenze und Zeitstempel gemeinsam festlegen und kompatibel mit bestehenden Antworten halten, z.B. definierte Zeitzone statt beliebiger Client-Uhr; keine rückwirkende Umwertung. Atomare Speicherung und Deduplizierung je Versuch UND Frage; exakte Retries geben dieselbe Bestätigung zurück, Konflikte werden abgelehnt. Gleichzeitige korrekte Versuche aus beiden Apps ergeben für denselben Wort-/Übetag höchstens eine XP-Zuteilung. Gemeinsame deterministische Sortierung/Rekonstruktion einschließlich zeitgleicher Antworten sicherstellen. Bestehende XP-Regeln gem. vocab-core: Üben bis 10, Abenteuer-Wortfrage bis 30 pro Wort/Art/Tag beim ersten Versuch; keine zusätzlichen 20 Schreib-XP ohne gemeinsam freigegebene Änderung. Spielbonus unabhängig von XP.

### Beispiel
Carlos beantwortet in Word Invaders window korrekt. Das Spiel gewährt sofort Doppellaser; API bestätigt die Antwort in Walldorf und gegebenenfalls +10 Lern-XP. Beim nächsten Sync zeigt Walldorf denselben neuen Stand. Übt Carlos danach dasselbe Wort am selben Tag in Walldorf freiwillig, wird der Versuch protokolliert, aber keine zweite Übungs-XP-Zuteilung erzeugt. Abenteuer-XP-Kategorie bleibt nach vorhandener Regel getrennt. Wird Lernreset ausgelöst, synchronisieren beide Apps die neue Generation und alte ausstehende Versuche werden nicht wieder eingespielt.

## 7. Offline, Sicherheit und stufenweise Einführung
- Offline-Caches sind ausschließlich abgeleitet und profil-/katalogversionsgebunden. Lokales Spiel bleibt möglich; Lernversuche in IndexedDB-Outbox mit eindeutiger ID, Fragebeleg, Wortversion, Reset-Generation. Sofortige lokale Korrektur/Spielbonus, XP nur ausstehend; nach Serverbestätigung gemeinsame Revision übernehmen. Ohne autorisierte Verknüpfung kein Upload; lokale Gastversuche nicht still einem anderen Kind zuordnen. Offline-Versuche sind trotz Validierung kein Beweis ehrlichen Spielens; nur für Lernzwecke, keine kompetitiven Ranglisten. Offline-Ticket-/Katalogstrategie und zulässiges Alter/Datum vor Freigabe gemeinsam festlegen.
- Reconnect, App-Start/-Rückkehr, nach Antwort und nach Missionsende: synchronisieren; bei Netzfehler begrenztes Backoff, keine doppelten Buchungen. Kein Network im Action-Loop. Konflikte/katalogveraltete Versuche explizit behandeln; Lernreset verwirft veraltete Daten, kein Wiederaufleben durch Offline-Gerät. Nicht bestätigte XP nicht mit globaler Summe addieren. Zwei Geräte parallel müssen dieselbe Autorität und denselben Lernstand rekonstruieren.
- Gemeinsamer Gerätecookie allein reicht nicht: sichere profilgebundene Autorisierung, legitime Profilverknüpfung, nur notwendige Zugriffsrechte, kurze Sitzungs-/Tokenlebensdauer, Schutz vor CSRF/Origin-Angriffen, Replay, Rate-Limits, keine exportierten Daten anderer Kinder. Keine Übernahme eines bestehenden Walldorf-Cookies über Origins. Eltern-PIN/Reset/Export/Löschung bleiben in Walldorf; keine zweite Eltern-Datenhaltung.
- Tests ausschließlich mit Mock und separater Test-Walldorf-D1/Kopie ohne echte Kinderprofile sowie isolierten Word-Invaders-Testdaten. Keine Produktivverbindung, keine produktiven Bindings, keine Live-Migration in Schritt 8 ohne separate explizite Freigabe. Erst Vertrag/Kompatibilität, dann autorisierte Staging-Integration, Regressionsprüfung von Walldorf sowie Rückfallplan; erst danach Entscheidung über Live-Anbindung. Bei Backend-Ausfall bleibt Arcade spielbar; Lernstatus ausstehend oder Gastmodus.
- Minimale Daten, keine Werbetracker, keine Secrets/realen Profile im Repository, keine fremden Asset-/KI-APIs. Offline-/PWA-Versionen bei sicherem Zeitpunkt aktualisieren, nie mitten in Mission. Kosten/Berechtigungen und Datenschutz vor Release prüfen.

## 8. Rendering and performance
Logical game coordinates independent of CSS viewport; fit contained responsive canvas without distortion, DPR cap for GPU/memory, fixed native UI layout. Aim stable 60 FPS on target iPhone (goal, not proven); measure frame duration, dropped frames, long tasks and memory after multiple restarts. Object pooling for shots/particles, bounded entity counts and repeated listener cleanup. No per-frame network/DOM layout writes; update HUD on changed values or bounded rate. Pause RAF/simulation when hidden; dispose on unmount. No sound requirement; reduced motion setting still preserve collision telegraphing.
Test physical iPhone Safari portrait/landscape, 320/375/390/430 CSS widths via emulation, laptop keyboard and 1x/2x/3x DPR checks. Browser address bar changes cannot obscure controls. Use viewport-fit/safe area CSS for standalone/PWA and appropriate dynamic height; avoid fixed viewport assumptions; layout fallback scroll if necessary. Actual device data mandatory for acceptance.

## 9. Multiplayer later, not built
Authoritative fixed-tick simulation in one Durable Object per room; WebSocket join/leave/reconnect with session IDs and sequence numbers, clients send MoveIntent/SelectAnswer, server validates timings and collisions, snapshots/interpolation. Separate action match score and profile learning XP. Room limits/backpressure, timeout/disconnect fairness, simple co-op first; no public free-text chat or child identifiers. No client-authoritative scores. Prototype only after stable singleplayer and separate privacy/security design. No match/room schema or code now.

## 10. Phase limits
No npm install, no src/, worker/, migrations, workflows, environment or Cloudflare deployment in steps 1–4. Die Architekturänderung zum gemeinsamen Lernsystem ist ausschließlich Dokumentation; keine Änderung an Walldorf. Integration choices are proposed architecture, verify official current behavior/tool versions and service costs before implementing. See ABNAHME.md for criteria and roadmap for gate order.
