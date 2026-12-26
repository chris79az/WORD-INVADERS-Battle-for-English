# Technische Architektur und Schnittstellen
Stand: 26.12.2026 · Entwurf für den geplanten Neustart, keine Engine-Implementierung

## 1. Technologiestack und Laufzeit
| Bereich | Ziel |
|---|---|
| Client | TypeScript strict, Phaser 3, Vite, HTML/CSS für native UI |
| Rendering | Phaser WebGL, Canvas-Fallback wenn tragfähig; Originalgrafik und später Asset-Atlas |
| Hosting | Cloudflare statische Assets + Workers API, getrennte Staging-/Live-Konfiguration |
| Datenbank | Cloudflare D1 (SQL) für Profile, Wortbestand, Lernfortschritt, bestätigte Events |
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
  S --> API[Worker API]
  API --> D[(D1)]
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
| Worker / Learning API | Autoritative Lernbewertung und Profilzugriff, Schema- und Versionsprüfung, Idempotenz. |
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
worker/                   # API, auth, D1 repositories
migrations/               # schema versions, test data separate
tests/unit/
tests/integration/
tests/e2e/
public/assets/            # original assets and licenses
reference/demo/           # preserved chat prototypes, not production
docs/
```
Keep initial project single package unless real need for workspace. Shared DTO/schema can be a dependency-free boundary folder. No copy of demo source into production; use reference behavior as acceptance criteria.

## 4. Zustandsmodelle und Timing
Session: idle → running → paused → running → ended → idle/start; terminal paths from running on time/objective zero lives. On pause freeze game clock, pending feedback, projectile movement, spawn, bonus, invulnerability; clear pointer ownership and key state. Resume reset wall-clock baseline (no catch-up). Restart creates new session ID; no stale callbacks/events allowed.
Question: none → awaiting_answer → feedback → none/awaiting_answer; no transition from movement/normal hit. One active question ID per session, one accepted attempt ID per question. Question feedback exists even if mission ends; unattempted question discarded or persisted as pending without counting wrong.
Action simulation can use fixed timestep 60 Hz with bounded accumulator/max catch-up, render at device refresh separately; no frame-dependent speeds. Interpolation only for render. All durations use game clock, wall timestamps only for persistence/scheduling. Random generator injectable with seed for reproducible tests; production uses suitable random seed. Pause on blur/visibility/pagehide; on resume never auto-fire or advance offline clock retroactively.

### Input contract
Data shape (design only, not code): MoveIntent(sessionId, normalizedX 0..1, inputSource); SelectAnswer(sessionId, questionId, optionId, gestureId); PauseIntent; ResumeIntent; RestartIntent.
- Control input x maps from actual content bounding box, clamped. Game ships respect safe margins. Pointer captured when possible, fallback TouchEvent for older input runtime, native range keyboard/input fallback. Coordinate transforms once at adapter.
- Answer press stores pointer/gesture ID, question ID, target option, start position. Accept only valid same-target release while playing/current question, within target bounds, travel below chosen threshold (demo 16 CSS px). Reject cancel, drag, stale ID, disabled state, duplicate. Pointerdown doesn't submit. Native keyboard/assistive click only once; suppress duplicate synthetic click after pointer/touch.
- Dedicated slider/drag area and native answer buttons; no click listener on Canvas for answers. Pointer ownership is exclusive: steering can't turn into answer. Clear on pause, change, capture loss; prevent scrolling only within steering surface. No double-tap/longpress requirement. Track one steering pointer and one answer pointer independently, in either start order. Starting, releasing or cancelling either gesture leaves the other active. Ignore extra pointers for an occupied role. Single-finger play remains supported.
- Render answer labels and in-field word labels from same immutable option array/IDs; same order throughout question/feedback. Option targets anchored to layout, not physics positions.

### Collision and event contracts
| Layer | Intersects | Emits |
|---|---|---|
| NormalShot | ActionEnemy only | EnemyDestroyed(enemyId, scoreDelta) once |
| EnemyShot / hazard | Player / shield only | PlayerDamaged or ShieldConsumed |
| WordTarget | no physics overlap for ordinary shots | none |
| SpecialBeam (visual) | selected option ID only; no physics | animation after AnswerResolved |
| Player / motion | defined bounds | PositionChanged; no learning event |

Answer command flow: UI valid press → Controller verifies session/question/phase and unique gesture → Learning Core computes evaluation → emits AnswerResolved(attemptId, wordId, optionId, correct, correctText, xpDelta) → Controller optionally applies BonusGranted → renderer shows text and beam to target → persistence queue. No damage event on AnswerResolved. Normal scoring and Action Core cannot call the learning evaluation API. XP and ActionScore are separate integer counters; normal collision never changes XP.

### Demo baseline parameters and configuration
MissionConfig { id, durationSec, initialLives, waves, actionDifficulty, attackSlowFactor }; EnemyConfig { id, health, movement, firePattern, score }; WeaponConfig { id, rate, speed, duration }; LearningConfig { itemCount, choices, feedbackSec, repeatGap, mode, rewardPolicy }. Values from V3 reference (60 s, 3 lives, 25 normal points, 10 XP, 8 s Doppellaser, 2.15 s feedback) initial test fixtures, not production balancing. No dynamically evaluated remote code. Validate finite ranges and references before starting a mission.

## 5. Data model (logical; migrations later)
- vocabulary(word_id PK, dataset_version, unit_id, de, en, part_of_speech, active, provenance); word_variant(word_id, language, normalized, variant_id), word_unit(unit_id, display, order). Stable IDs across corrections; publish explicit version and mapping. Multiple units per word if needed via junction, unique word identity separate.
- profile(profile_id PK, parent_account_id nullable/local device scope, nickname, created_at, settings); parent account/device authentication and PIN separate secret hash, session via HttpOnly Secure SameSite cookie when web auth applies. Never store real name unnecessarily.
- learning_attempt(attempt_id PK, profile_id, session_id, question_id, word_id, dataset_version, direction, mode, selected_option_id or typed normalized answer, evaluated_correct, xp, client_seq, server_time, unique(profile_id,session_id,question_id)).
- progress(profile_id, word_id, attempts, correct, last_seen, next_due, stage, write_success, version, PK(profile_id,word_id)). Derivable from confirmed attempt ledger. Aggregate transactionally with attempt write; no duplicate increments.
- question_ticket(question_id PK, profile_id, session_id, word_id, dataset_version, immutable option_ids, mode, direction, expiry, version); server-issued for online canonical assessment. Offline flow below.
- session_summary(session_id PK, profile_id, start/finish, mode, action_score, status, schema_version). Local ActionScore is not proof of competitive score; server-verified multiplayer only later.
- sync metadata: client event IDs, status queued/confirmed/rejected, schema version. Store timestamps UTC; timezones only display.
- Foreign key constraints, indexes on (profile_id,next_due), (profile_id,server_time), unit, unique attempt keys. Retention and deletion with dependent records; no personal test data committed.

## 6. API contracts (proposed endpoints, not implemented)
JSON HTTPS, /api/v1; authenticated profile scope per request, bounded payload, schema validate, rate limits; stable IDs; standard errors with code, no stack traces.
| Endpoint | Purpose / fields | Authority |
|---|---|---|
| GET /vocabulary?version=&unit= | datasetVersion, word records/variants, units, checksum; cache policy | versioned word catalog |
| GET /profiles | authorized profile list | server |
| POST /profiles | nickname/settings, parental/session context | server |
| POST /sessions | profileId, missionId, datasetVersion, clientSessionId | server validates/returns session ID |
| POST /questions/batch | sessionId, unit/mode, limit | server issues immutable question tickets and option IDs; correctness not trusted from client |
| POST /attempts | attemptId, sessionId, questionId, optionId or typedWord, clientSeq, datasetVersion | server resolves item, evaluates, writes once, returns canonical correctText/xp/updated stage |
| POST /sync | device/clientSessionId, bounded ordered offline event batch | validates each event, returns confirmed/rejected/pending IDs and progress version |
| GET /progress | profile scope, revision, unit | confirmed learning totals |
| POST /sessions/{id}/finish | session summary/status, no trusted competitive score | server records action summary (unverified) |
| DELETE /profiles/{id} | parental authorization / data deletion | server only |

Canonical evaluation: do not accept client-supplied correct/xp as authoritative. Server looks up ticket/item, option and selected ID; for offline-generated options validate known word/version/candidate set, selected ID and eligibility, then score independently. Unique attempt identity and question identity protect against duplicate delivery; conflicting duplicate payload rejected, exact replay returns original result. D1 batch/transaction semantics and race/concurrent devices tested in step 8. Unauthorized or stale version rejects explicit error; no silent XP increase. Use retry/backoff only for transient failures; validation errors visible and pending status resolved.

## 7. Offline, security and children
Offline singleplayer/word cache: first download authorized vocabulary version/assets. When offline, play local deterministic question selection; local immediate feedback and bonus, local XP shown as pending. Queue only genuine explicit attempts with unique IDs, immutable question data and catalog version; server recalculates during sync. Offline events cannot prove an honest player; cap/validate as educational low-stakes data, never use as competitive ranking evidence. Reject unknown versions or mark pending upgrade; do not silently re-score against current catalog. No network needed for movement or shots; app remains playable when API unavailable. Cross-device conflicts resolve with immutable event ledger and versioned aggregate; no last-write-wins on XP totals. Clear/rebuild cache safely on reset.
- Minimize data, no telemetry by default, avoid collecting device fingerprints. Parental access scoped; salted strong PIN hashing/rate limiting, cookie flags, origin/CSRF checks, authZ every profile endpoint, TLS, secure headers/CSP, no plaintext secrets. Public static assets contain no secret.
- Separate local test/staging/live D1, service endpoints, secrets. No production data in staging. Database migration tested on disposable DB, backup/rollback strategy before live. Logging pseudonymous/no raw child-entered text where unnecessary. Rights/privacy review before launch.
- No AI API in runtime. No external asset downloads at runtime unless expressly approved. Offline pack license/provenance tracked.
- Service worker versioning: don't hot-swap app mid-mission, update when safe; cache separate versions, invalidate safely. If offline first install not complete, clear localized error and retry.

## 8. Rendering and performance
Logical game coordinates independent of CSS viewport; fit contained responsive canvas without distortion, DPR cap for GPU/memory, fixed native UI layout. Aim stable 60 FPS on target iPhone (goal, not proven); measure frame duration, dropped frames, long tasks and memory after multiple restarts. Object pooling for shots/particles, bounded entity counts and repeated listener cleanup. No per-frame network/DOM layout writes; update HUD on changed values or bounded rate. Pause RAF/simulation when hidden; dispose on unmount. No sound requirement; reduced motion setting still preserve collision telegraphing.
Test physical iPhone Safari portrait/landscape, 320/375/390/430 CSS widths via emulation, laptop keyboard and 1x/2x/3x DPR checks. Browser address bar changes cannot obscure controls. Use viewport-fit/safe area CSS for standalone/PWA and appropriate dynamic height; avoid fixed viewport assumptions; layout fallback scroll if necessary. Actual device data mandatory for acceptance.

## 9. Multiplayer later, not built
Authoritative fixed-tick simulation in one Durable Object per room; WebSocket join/leave/reconnect with session IDs and sequence numbers, clients send MoveIntent/SelectAnswer, server validates timings and collisions, snapshots/interpolation. Separate action match score and profile learning XP. Room limits/backpressure, timeout/disconnect fairness, simple co-op first; no public free-text chat or child identifiers. No client-authoritative scores. Prototype only after stable singleplayer and separate privacy/security design. No match/room schema or code now.

## 10. Phase limits
No npm install, no src/, worker/, migrations, workflows, environment or Cloudflare deployment in steps 1–4. Integration choices are proposed architecture, verify official current behavior/tool versions and service costs before implementing. See ABNAHME.md for criteria and roadmap for gate order.
