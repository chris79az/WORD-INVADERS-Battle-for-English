# Prüf- und Abnahmeplan

## WI1/WI2 – 31.12.2026 (PR #31)

**Abnahme WI2:** 5/5 Mock-Vertragstests + 1/1 zusammenhängender Chromium/Phaser-Spieltest grün. Darin: Kopplung, Hörmission (Signal zweimal, Text verborgen), freie Mission überspringen, richtig/falsch andocken ohne Lernschaden, bestätigte XP, Pause/Weiter, Web-Shell offline neu laden und wieder anmelden, Boss ohne Fragen mit 12 Schild-/24 Rumpftreffern und Zerstörungsphase, Schildcode überspringen/Fehler/3× richtig, Korrektur nach zwei verschiedenen Aufgaben. Grafiktexturen synthetisch; Audio-Aufruf geprüft, keine Sound-/Optik- oder native Abnahme.

Sichere Wiederanmeldung und Offline-Neustart im Entwicklungsbranch: getrennte HttpOnly/Secure/SameSite=Strict-Geräte-/Kind-Cookies, im iOS-Quellcode getrennte Keychain-Einträge (ThisDeviceOnly); keine Tokens, PIN oder Kopplungscodes im JS-Speicher. Lokale, profil-/generations-/versionsgebundene Aufgaben und einzeln persistierte Ereignisse mit stabilen IDs; Abmeldung auch offline, Abgleich beim Reconnect, Reset-Schutz, keine lokalen Lern-XP. Maximal 24 h Offline-Fortsetzung der zuletzt online bestätigten Sitzung auf einem vertrauenswürdigen Gerät; kein neuer Offline-Login, keine neue Wortreservierung. Statische öffentliche Web-Assets offline via Service Worker (Cache-Version aus Build-Inhalt, API nie gecacht).
**Entwicklungsstand, nicht live:** [Details, Tests und Freigabegates](DRAFT13-INTEGRATION.md). iOS-Keychain-Quellcode nicht kompiliert; TestFlight/Simulator bei Gemini. Historische v1-Angaben unten gelten nur für Altversionen.

## Kurztest für die aktuelle HTML-Demo

[Demo_V25](../demo/index.html) ist für die Veröffentlichung ohne Tests freigegeben. Tests starten ausschließlich nach ausdrücklicher Freigabe durch Christoph, auch nach einem Update oder Deployment. Ein simulierter Touch-Test und eine echte iPhone-Safari-Abnahme werden getrennt im [Changelog](../CHANGELOG.md) ausgewiesen. Für V24 wurde kein Spieltest gestartet.

Nach entsprechender Freigabe sind für die nächsten Kapsel- und Weltvarianten zwei kurze Szenarien vorgesehen: Ein langes und ein kurzes Wort einhändig lesen und am Ring andocken. Danach bewusst vorbeifliegen und im Trümmerfeld prüfen, ob Ring, Wort und Geschosse erkennbar bleiben.

## iOS-Simulator und Funktionsabnahme

**Nur nach separater Freigabe:** genau ein Lauf auf iPhone 17 Pro Max, ein Build, ein XCTest; vier App-Starts in festen Offline-Gastzuständen. [Workflow](../.github/workflows/ios-simulator.yml), [Screenshot-Routine](../ios/SimulatorUITests/CaptureScreenshots.swift). Abnahme anhand der tatsächlichen PNGs, nicht allein anhand des Build-Status.

| Aufnahme | Visuelles Kriterium |
|---|---|
| 01-Start | Logo, Pause und Instrumente unter sicheren Bildschirmabständen; lesbare Schiffsauswahl. |
| 02-Flug | durchgehendes Spielfeld, kein doppeltes Radar, sichtbare Streben, Kapsel/Andockring/Schiff/Schüsse lesbar; rund 69 % zentrale Sichtfeldhöhe als bisheriger Vergleichswert, kein unnötiger Platzverlust. |
| 03-Wortkorrektur | Deutsche Frage und drei lesbare Antworten, kein Überdecken der Streben. |
| 04-Korrektur-Feedback | Rückmeldung und Weiterfliegen sichtbar, innerhalb des Fensters. |

[Originalvorlage](../ios/Artwork/flight.png). Der [Einzellauf vom 27.12.2026](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261) der Reparatur `6c996cb` hat alle vier visuellen Kriterien erfüllt. Ein Build, ein XCTest ohne Fehler, vier PNGs und Fastlane-Log. Details zur Sichtprüfung und zum Wechsel von iOS 26.4.1 auf 26.5 stehen im [Prüfbefund](../ios/README.md#sichtprüfung-der-simulator-reparatur--27122026). [Aufnahmen und Log](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261/artifacts/17981641547).

Bei Fehlern verfügbare Bilder und Log sichern, Ursache dokumentieren, keine automatische Wiederholung. Der Fehlerpfad wurde im erfolgreichen Einzellauf nicht ausgeführt.

Für den iOS-Endloshintergrund ab `2554c5f` zusätzlich einen vollständigen Umlauf mit Orbit, rechter und linker Wrackpassage sowie Zyklusübergang abnehmen. Die Orbitkulisse muss durchgehend sichtbar bleiben. Die Wracks ziehen an den Seiten durchs Bild. Der Scout-Rumpf misst 46 × 28 Spieleinheiten. Der Einzellauf erreichte Start, Orbit und ersten rechten Wrackeinflug. Der erneute Zugriff auf den flüchtigen Zeitmarker brach den Test ab. Die vollständige Sichtabnahme steht aus. [Prüfbefund](../ios/README.md#endlosflug-scout-und-live-wortliste-nach-build-41)

Die separate, lesende Live-Prüfung bestätigte HTTP 200 und 410 eindeutige Schulwörter. Die App-Auswahl ergab 42 spielbare Fragen. PIN-Anmeldung und gespeicherter Lernfortschritt waren außerhalb des Prüfumfangs.
 
**Grenze:** Festgelegte Gast-Szenen prüfen Darstellung, nicht echte Touch-Bewegung, zeitabhängigen Spielablauf oder Backend. In einem später getrennt freizugebenden Funktionspaket werden Einhandsteuerung, Bewegungsgrenzen, Andockradius, Vorbeiflug, Treffer, Wortkorrektur ohne Extra-XP, Wiederholung, Pause, Trümmerfeld, lange Wörter und Lernfortschritt mit synthetischen Testdaten geprüft. Die echte Dynamic Island und kleinere Displays benötigen eigene Geräteprüfung. Kein TestFlight ohne ausdrückliche Freigabe.

### Nächste visuelle Abnahme (28.12.2026)

Aktuelles Grafikpaket PR #23; noch keine Laufprüfung. Die alten vier Screenshot-Szenen allein sind keine Abnahme der neuen Animationsabläufe. Nach Christophs ausdrücklicher Freigabe in **einem** gebündelten Simulatorlauf mit Offline-Gastprofil prüfen:

| Bereich | Erwartung |
|---|---|
| Unteres Display | Text innerhalb der realen Metallkonsole, kein altes Radar, kein frei schwebender Rahmen; beide Seiten bündig, keine Naht zwischen Slices, Sockel bis zum unteren Rand; Home-Geste unverdeckt. |
| Textfälle | kurze und lange Übersetzungen, zweizeilige Punkte/Bonus-Meldung, lange Korrektur/Statusmeldung, leeres Display; kein Abschneiden, kein Überlagern des Textes durch Streben, keine unnötig stehende GUI-Fläche. |
| Steuerung | Scout bis in beide unteren Ecken ziehen; nicht hinter Streben/Display gelangen, Sichtfeld-/Touch-Zuordnung bleibt korrekt wenn das Display wächst. |
| Abschüsse & Wortbonus | mehrere normale sowie Elite-Gegner nacheinander abschießen, anschließend mehrere gleichzeitig durch korrekte Wortwahl räumen. Unterschiedliche Explosionen mit Flash, Expansion, Rauch und bewegten Funken beobachten. Effekte verschwinden, verdecken keine Kapsel; keine neuen Treffer, Punkte/XP unverändert. |
| Passives Wrack | Kreuzer, Ringstation und Frachter aus beiden Richtungen im Hintergrund erkennen (Zeitmarken oder normale Partie); deutlich kalt und zerstört, kein Leuchteffekt/Target-HUD, Schüsse/Kollisionen haben keine Auswirkung. Boss als einziges intaktes Großschiff klar unterscheidbar. |
| Boss | bestehende Schild-/Quiz-/Rumpf- und Zerstörungsanimation unverändert; normales Spiel setzt nach dem Boss fort. |
| Langstrecke | fortlaufende 3:50-Kulisse mit 12 Kacheln; kein Sprung, keine statische Bildumschaltung, keine sichtbare Objekt-Teleportation. |

Ausgangsbild war Christophs Gerät: Rückmeldung schwebte oberhalb des Radars; neue Screenshots erst nach Freigabe. Bei der späteren TestFlight-Installation auf echtem Gerät nochmals Home-Inset und Textpassung prüfen. Kein Upload ohne separate Freigabe; Gemini ist für Upload zuständig.

## Historische Referenz und spätere Engine-Abnahme

Die folgenden V3-Szenarien halten frühere Spielregeln und geplante Engine-Prüfungen fest. Die aktuelle Demo folgt dem [aktuellen Spielkonzept](SPIELKONZEPT.md#aktuelle-html-demo). Die historischen Prüfnachweise liegen im [Demo-Archiv](../reference/archive/README.md).

## Grundprinzip
Fehler, die Lernfortschritt verfälschen, Eingaben falsch interpretieren, Leben/Spielzugang durch Wortfehler beeinflussen oder Bedienelemente abschneiden, sind Release-Blocker. Identische Eingabewege in logischen Tests und Browser-E2E prüfen. Keine Live-Freigabe ohne passende grüne Suite sowie echte iPhone- und Laptop-Abnahme; tatsächliche Resultate je Release mit Commit/Version, Gerät, OS/Browser, Datum, Ergebnis und Abweichung dokumentieren.

| ID | Schritt / Szenario | Erwartung | Methode |
|---|---|---|---|
| A01 | Start ohne Fingerkontakt, einige Sekunden warten | Auto-Feuer läuft, normale Gegner treffen, kein Wortversuch | Unit/E2E |
| A02 | Langsam und schnell von ganz links nach ganz rechts, zurück; Auto-Feuer läuft | Schiff folgt bis zu Grenzen; 0 Wortversuche/XP allein durch Bewegung | Unit/E2E/Gerät |
| A03 | Normale Schüsse durch alle drei Wortdrohnen, Doppellaser/weitere Waffen | Wortziel unverändert, keine Lernbewertung | Unit/E2E |
| A04 | Steuerfinger über eine Antwortfläche ziehen und dort loslassen | Kein Antwortversuch; Steuerung endet sauber | E2E/Gerät |
| A05 | Antwort antippen, auf andere Antwort/außerhalb ziehen, zurück, loslassen | Keine Bewertung bei relevantem Drag; keine Doppelantwort | Unit/E2E/Gerät |
| A06 | Pointercancel, Capture-Loss, App-Hintergrund während Press | Keine Bewertung; erneutes Antippen funktioniert | Unit/E2E/Gerät |
| A07 | Bewusst auf richtige Antwort tippen; verschiedene Schiffpositionen | Genau ein Spezialstrahl auf gewählte Position, bis 10 gemeinsame XP bei Tagesberechtigung, Bonus unabhängig von XP/Position | Unit/E2E |
| A08 | Bewusst auf falsche Antwort tippen | 0 XP, keine direkte Änderung Leben/ActionScore; korrekte Übersetzung sichtbar, Wiederholung | Unit/E2E |
| A09 | Antwort mehrfach tippen/Keyboard + synthetischer Click/Doppeltap | Pro Frage höchstens ein Versuch/Bonus/XP, keine Antwort der nächsten Frage | Unit/E2E/Gerät |
| A10 | Finger aufs Wort während eines Wechsels/Pause, erst danach loslassen | Stale Frage/Pointer abweisen | Unit/E2E |
| A11 | Mit einem Finger steuern, mit dem zweiten antippen, in beiden Aufsetzreihenfolgen. Danach Abbruch einer Geste und zusätzliche Finger prüfen. | Schiff folgt dem Steuerfinger. Gültiges Antippen zählt genau einmal. Abbruch betrifft nur die jeweilige Geste. Zusätzliche Finger übernehmen keine belegte Rolle. | E2E/echtes iPhone (Safari) |
| A12 | Frage ignorieren bis Missionsende; keine Vokabel beantwortet | Mission normal beendbar, 0 XP, 0 Falschantworten | Unit/E2E |
| A13 | Falsche Antwort, zwei andere Fragen, erneut vorlegen | Mindestens zwei andere Versuche wenn möglich, sonst später; keine direkte Endlosschleife | Unit |
| A14 | Sehr lange/mehrdeutige Wörter, gleiche Schreibvarianten, kleine Unit | Drei eindeutig verschiedene Optionen oder Item auslassen; kein ambiges Grading | Unit/Content |
| A15 | Gemeinsamer Wortbestand und Unit-Zuordnung | Gemeinsamen Walldorf-Bestand validieren (Ziel 445 aktive Schulwörter); gleiche Schlüssel/Units/Varianten, keine zweite Datenbank | Datenprüfung |
| A16 | Freie Eingabe korrekte/akzeptierte/unerlaubte Variante | Gemeinsame Walldorf-Bewertung (Üben bis 10 bei Tagesberechtigung), 0 falsch; Korrektur; genau ein Versuch | Unit/Integration |
| A17 | Normaler grüner Gegner zerstört | Nur ActionScore z.B. +25, keine Lern-XP | Unit/E2E |
| A18 | Roter Treffer mit/ohne Schild, mehrere überlappende Treffer | Schild zuerst, normale Lebensabnahme einmal mit Unverwundbarkeit; Lernen unverändert | Unit |
| A19 | Feedback/Bonus aktiv während Pause/Appwechsel | Zeit/Physik/Bonus/Feedback eingefroren; Rückkehr explizit, kein Catch-up | Unit/Gerät |
| A20 | Neustart nach Sieg/Niederlage mehrfach | Kein altes Projektil/Pointer/Frage/Bonus; keine zusätzlichen RAF/Listener; bestätigte Historie bleibt | Unit/E2E |
| A21 | Rotation, Adressleisten/Safe Areas, 320/375/390/430 px | Kein Clipping/Überlappung; Bedienflächen ≥44 px; natürliche Scroll-Fallback; keine globale Scrollsperre | E2E/Gerät |
| A22 | Einhandbedienung mit Daumen, ohne Halten/Mehrfinger | Bewegung, Antwort, Pause ohne Abdeckung/gleichzeitige Geste praktikabel | Echtes iPhone/Nutzertest |
| A23 | Laptop Maus/Keyboard, Tab/Enter, native Fokuszustände | Gleiche Logik; kein Tastaturzwang für Touch | E2E/Laptop |
| A24 | Wörter, Schaltflächen, Feedback, Spielscore gut lesbar | Auch bei großer Schrift/mehrzeiligem Feedback, Farbe nicht einziges Signal | Visuell/Gerät |
| A25 | 60 FPS Ziel, mehrere Runden/hohe Entity-Dichte | Framezeit/Long Tasks/Memory messen, keine ungebremsten Listen/Leaks, spielbar | Echtes iPhone/Profiling |
| A26 | Offline nach initialem Download; offline Antwort, Neustart, Sync | Weiter spielen, pending XP, persistente Outbox, korrekt bestätigter Ledger | Integration/E2E |
| A27 | Doppelte Requests, Retry, zwei Geräte parallel | Idempotenz pro Attempt/Question, konsistente Summen, keine Doppel-XP | API/D1 |
| A28 | Fremdes Profil, falsche Session, abgelaufene/gefälschte Tickets | Abweisen, keine Daten-/XP-Änderung, keine Secrets/Stacktraces | API/Security |
| A29 | Profilwechsel/Reset/Export/Löschung, DB-Migration | Gemeinsame Lernhistorie pro autorisiertem Profil; getrennte Spielresets; korrekte Berechtigungen/Datenintegrität | API/E2E |
| A30 | Mehrere Missionen mit Kindern und Eltern freiwillig testen | Hinweise zur Motivation, Lesbarkeit, Zeitdruck, Wiederholungen und Frust sammeln; keine erfundene Lernwirksamkeit | Nutzertest |
| A31 | Angriffsdichte bei Frage gegenüber aktionsreichem Abschnitt | Keine unumgehbare Gefahr; Frage ohne Druck beantwortbar; Boni nicht nötig zum Gewinnen | Unit/Balance/Gerät |
| A32 | UI/Canvas/Fragewechsel überlagert, reduzierte Bewegung | Word-Lane/Antwort-Reihenfolge konsistent, keine verdeckten Wörter, Cues erkennbar | E2E/Gerät |
| A33 | Separates Staging, keine Live-Freigabe | Testdaten/Secrets/DB getrennt, kein unbeabsichtigtes Deployment | CI/Review |

## Gemeinsames Lernsystem – zusätzliche Freigabekriterien (Schritt 8)
| ID | Szenario | Erwartung |
|---|---|---|
| A34 | Dasselbe verknüpfte Profil beantwortet Wort in Word Invaders, anschließend Walldorf laden; umgekehrt | Gemeinsame Versuchshistorie, XP, Lernkasten und Fälligkeit; kein separater Lernstand |
| A35 | Dasselbe Wort als Übung in beiden Spielen am selben Tag, inkl. zuerst falsch und danach richtig | Erste Übungsantwort verbraucht Tagesberechtigung, maximal 10 XP; falsche 0; Spielbonus korrekt auch ohne XP; Abenteuer-Kategorie unverändert |
| A36 | Parallele Antworten und Retry bei Netzverlust, abgelaufene oder fremde Frage-ID | Keine Doppelbuchung, eindeutige kanonische Revision, fremden Zugriff ablehnen |
| A37 | Eltern-Lernreset während Word Invaders offline ist | Alte Generation wird abgelehnt, kein Wiederaufleben des Lernstands; neuer Versuch nach Sync möglich |
| A38 | Word-Invaders-Spielreset, Walldorf-Abenteuerreset | Je nur eigener Spielstand; gemeinsamer Lernfortschritt unberührt |
| A39 | Profilwechsel, gleichnamige Kinder, andere Geräte, unautorisierte Spieler-ID oder offener Walldorf-Link | Verknüpfung anhand autorisierter Spieler-ID, keine fremden Daten, kein stilles Gast-Upload |
| A40 | Katalogänderung, entfernte Wörter, unterschiedliche Versionen/Units | Gemeinsame Version/Identität, keine zweite Wortliste, alte Versuche explizit behandeln |
| A41 | Staging-Integration / Rollback / fortbestehender Walldorf-Client | Nur isolierte Mock-/Testdaten; Walldorf-Regression, bestehende Historie erhalten; produktive Bindings, Änderungen oder Deployment erst separat genehmigen |
| A42 | Alter Client übermittelt frei ok/day oder manipulierte XP | Bestehende Schwachstelle vor gemeinsamer Live-Freigabe absichern; Server validiert selbst |
| A43 | Elternbereich liest Fortschritt beider Spiele, Export/Löschung | Gemeinsame Daten/Autorisierung; keine doppelte Elternverwaltung, keine Action-Stand-Vermischung |

## Abnahmestufen
1. Planungsphase: Links/Dokumente konsistent, Scope-Grenze, Demo-Herkunft + unveränderte Fragmente, reproduzierbarer Referenztest, Remote-Commits nachgewiesen.
2. Engine-Phase: A01–A13, A17–A24, A31–A32 als Mindestumfang für ersten vertikalen Durchstich. A21/A22/A25 echte Geräteprüfung vor Alpha. E2E und Geräteprüfung getrennt protokollieren.
3. Lerndaten/Backend: A14–A16, A26–A29, A33–A43, gemeinsame API- und Walldorf-Regressionsprüfung, fehlende Profil-/Datenschutzdetails schließen. Vor Live zusätzlich echte Geräteprüfung und freiwilliger Nutzertest (A30).
4. Ausbau später: separate Multiplayer-/Boss-/Modus-Abnahmekriterien, keine Pflichtlernbarrieren.

## Bekannte Einschränkungen der V3-Referenz
- Simulierte Canvas-/DOM-/Pointer-/Touch-Events bestätigen Logik, keine echte Safari- oder Layout-Runtime. Keine FPS-/Lesbarkeits-/Ergonomiefreigabe.
- Wiederholte Gesten und grundlegende Datentrennung geprüft; Browser-spezifische Click-/Pointer-Reihenfolge, Safari-Adressleisten, echte Rotation und Rendering noch offen.
- 12 Demo-Wörter, lokal berechnete XP, kein Backend/Offline-Sync/PWA, keine echte Unit-Auswahl/Profile/Schreiben. Kein endgültiges Spieldesign/Balancing.
- Keine Engine-Änderungen in Grundlagenphase. Bei Prüfabweichung keine stillschweigende Änderung der archivierten Demo.
