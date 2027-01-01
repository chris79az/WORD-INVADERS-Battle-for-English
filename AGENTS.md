# AGENTS.md – Word Invaders – Battle for English

Diese Regeln gelten für alle Agenten und Mitwirkenden im Repository chris79az/WORD-INVADERS-Battle-for-English. Stand: 26.12.2026.

## 1. Auftrag und Grenzen
- Eigenständiger, originaler Arcade-Weltraum-Shooter mit integriertem Englischtraining für Kinder von 11–14 Jahren. Kein Nachbau fremder Spiele, keine fremden Grafiken, Musik, Level oder Quelltexte ohne nachgewiesene Rechte.
- Vollständiger Projekttitel: **Word Invaders – Battle for English**.
- Walldorf Adventure bleibt eigenständig. Word Invaders bindet zuerst die Schulwortliste des Learning-Backends an (LB9). Das Learning-Backend übernimmt nach dem Datenumzug die gemeinsamen Lerndaten. Word Invaders greift über die API zu. Änderungen am Walldorf-Repository sowie produktive Datenbank-, Worker-, API- und Deployment-Änderungen brauchen jeweils eine eigene Freigabe. Lokal mit Mock und synthetischen Testdaten prüfen. [Entwicklungsplan](https://github.com/chris79az/Learning-Backend/blob/main/ENTWICKLUNGSPLAN.md)
- Aktuell iterieren wir an der eigenständigen HTML-Demo unter [`demo/index.html`](demo/index.html). Seit Demo_V13 zeichnet sie mit Phaser 4 (Nutzerentscheidung 26.12.2026, zunächst als Vorschau). Der vollständige Engine-Build laut Architektur und die produktive Walldorf-Anbindung sind spätere Schritte mit eigenem Auftrag.
- Für Arbeit an der Demo gelten die ausdrücklichen Nutzerentscheidungen und der Abschnitt [Aktuelle HTML-Demo](docs/SPIELKONZEPT.md#aktuelle-html-demo). Architektur, Abnahmeplan und Roadmap unterscheiden den Prototyp vom späteren Engine-Build. Frühere Spielvarianten stehen im Changelog und im Archiv.

## 2. Arbeitsablauf
- **Tests brauchen jedes Mal Christophs ausdrückliche Erlaubnis.** Das gilt auch für Browser-, Geräte-, Live- und kurze Funktionschecks nach Änderungen oder Deployments. Eine Freigabe zur Umsetzung oder Veröffentlichung ist keine Testfreigabe.
- Die HTML-Demo in kleinen, nachvollziehbaren Schritten weiterentwickeln. Den späteren Engine-Build getrennt planen.
- Vor Änderungen: aktuellen Branch, Arbeitsstand und betroffene Anforderungen lesen; bestehendes nicht blind überschreiben. AGENTS.md und die unmittelbar relevanten Dokumente lesen, keine unnötigen Vollscans.
- Pro Demo genau einen gemeinsamen Arbeitsbranch und einen Pull Request verwenden. Dort bleiben Demo-Code, Grafiken und Changelog zusammen. Claude und Codex arbeiten für dieselbe Demo auf diesem Branch und stimmen Änderungen an denselben Dateien ab. Für den späteren Engine-Build wird die Arbeit weiterhin über GitHub-Issues koordiniert.
- Commit je abgeschlossenem Arbeitspaket; Zwischenergebnisse auf GitHub sichern. Commit-Nachricht benennt Umfang, Prüfergebnis und bekannte Einschränkungen in der Übergabe. Keine Force-Pushes, keine destruktiven Resets, keine verdeckten Änderungen.
- main ist die freigegebene Basis. Erstinitialisierung der Dokumentation ist ausdrücklich erlaubt; später kein Merge/Live-Deployment ohne Freigabe. Staging getrennt; keine automatische Live-Veröffentlichung.
- Jede Demo-Iteration im selben PR dokumentieren: Demo-Version und Entscheidung in [CHANGELOG.md](CHANGELOG.md) ergänzen, bei Regeländerungen das [Spielkonzept](docs/SPIELKONZEPT.md#aktuelle-html-demo) mitziehen, bei Grafikänderungen [ASSETS.md](ASSETS.md) aktualisieren und betroffene Links prüfen. Im Übergabetext den Stand auf main, den Arbeitsbranch und die Live-Version eindeutig nennen.
- Rückfragen nur wenn ein erheblicher Konflikt oder irreversible Entscheidung nicht verantwortbar auflösbar ist; sonst sinnvolle Annahmen dokumentieren. Keine unnötigen Bestätigungen verlangen.
- Nach einer ausdrücklich erteilten Testfreigabe nur den vereinbarten Umfang prüfen. Bei einer freigegebenen Veröffentlichung liefert dieselbe Cloudflare-Adresse die neueste Demo aus.
- Abschlussmeldung kurz: erledigt, Commit/PR, Testergebnis, offene Einschränkungen, nächster Schritt. Nie einen Test, echte Geräteprüfung oder Deployment behaupten, der nicht durchgeführt wurde.

## 3. Aktuelle Spielregeln und Lernsystem

- Endlosflug ohne Rundentimer mit freier Bewegung in X/Y. Die Runde endet beim letzten verlorenen Leben.
- Auto-Feuer trifft normale Gegner. Jeweils ein englischer Wortbonus treibt durchs Feld. Die Übersetzung wird durch Berührung mit dem eigenen Schiff ausgewählt.
- Richtiges Wort: 50 Spielpunkte, Druckwelle und ein verfügbarer Zusatzbonus. Bei einer falschen Kapsel pausiert der Flug für eine Multiple-Choice-Korrektur ohne Extra-XP. Der Treffer folgt den Spielregeln, und das Wort kommt nach zwei weiteren Antworten wieder. Vorbeifliegen zählt als unbeantwortet.
- Demo_V25 führt durch Sternorbit und Trümmerfeld. Funksprüche sind deaktiviert und bleiben als spätere Idee im Spielkonzept.
- iPhone zuerst. Steuerung durch Ziehen im Spielfeld, mit Einhandbedienung und lesbaren Wörtern. Desktop unterstützt die Pfeiltasten.
- Die Lern-XP angemeldeter Profile werden im Learning-Backend bestätigt und gespeichert. Gast-XP und Spielpunkte bleiben lokal. Richtige Antworten belohnen das Spiel auch bei ausgeschöpfter Tagesgrenze für Lern-XP. Keine dauerhaften KI-Abfragen im Spiel, keine Mikrofonpflicht.

## 4. Sicherheit und Verantwortung
- Keine Secrets, Zugangsdaten, echten Kinderprofile oder privaten Schuldaten committen. Kein öffentliches Leaderboard mit Klarnamen. Minimale Datenerhebung, Elternkontrolle, keine manipulative Kauf-/Belohnungsmechanik.
- Keine Anmeldung, Cloud-Ressourcen, kostenpflichtigen Dienste oder neue externe Anbieter ohne passende Freigabe. Keine Veröffentlichung des bereits anderweitig verwendeten Namens ohne separate Namens-/Rechteprüfung.
- Bereits vorhandenen Code nur übernehmen, wenn Herkunft und Rechte klar sind. Keine fremden Levels, Sprites oder Soundtracks nachbauen.

## 5. Aktuelle Grenze
Jede neue Iteration baut auf der aktuellen HTML-Demo auf. Das Archiv dokumentiert frühere Mechaniken. Claude und Codex verwenden die beschriebenen PR-, Dokumentations- und Freigaberegeln gemeinsam.

## Zuständigkeit iOS-Builds, Codemagic und TestFlight (Nutzerentscheidung 28.12.2026)
- **Codemagic, iOS-Builds (inkl. Simulator-Läufe) und TestFlight-Uploads** liegen ausschließlich bei **Antigravity (Gemini)**.
- **ChatGPT/Codex** bearbeitet nur Spielentwicklung und Backend-Anbindung. Codex startet **keine** Codemagic-Builds, keine GitHub-Actions-Läufe für iOS und keine TestFlight-Uploads und ändert codemagic.yaml, ios/submit-testflight.txt und .github/workflows/ios-*.yml nicht.
- Braucht eine Änderung einen iOS-Test oder neuen TestFlight-Build, wird das in der Übergabe notiert; Antigravity übernimmt den Lauf.


## Übergabe & Agenten-IDs (/HANDOVER.md)
- **Einstieg:** Zu Beginn nur /AGENTS.md und /HANDOVER.md lesen; weitere Fachdateien erst bei Bedarf öffnen. Bei Widerspruch zwischen /HANDOVER.md und Git gilt **immer Git**.
- **Agenten-IDs (keine echten E-Mail-Adressen ins Repo!):** Bekannte IDs im Schema <ki>-<konto>: codex-martha, codex-autec, codex-icloud, codex-gmail, codex-googlemail, claude-<konto>, gemini-<konto>, `antigravity-googlemail.
- **Nachfrage-Regel:** Kennst du deine eigene Agenten-ID bereits, nutze sie direkt **ohne nachzufragen**. Frage Christoph **nur**, wenn du deine ID vergessen hast oder nicht eindeutig weißt.
- **Aktualisierung:** Zu Beginn einer Aufgabe Aktiv durch (ID, Branch, Thema) in /HANDOVER.md eintragen. Nach Teilschritten, vor Unterbrechungen und am Ende /HANDOVER.md mit ISO-8601-Zeitstempel aktualisieren – **niemals** fremde Einträge blind überschreiben. Beim Merge auf main den Stand konsolidieren.
- **Kurz & vollständig:** Kein festes Zeilenlimit, aber kein Tagebuch. Unter Erledigt stehen nur die letzten **3 Meilensteine**; ältere Historie liegt in Git / CHANGELOG.md bzw. Archivdateien.
- **Reine Doku-Commits:** Mit [skip ci] committen, damit keine unnötigen Builds/Deployments starten.

## Verbindlicher Aufgabenabschluss (Definition of Done)
- **Start:** Auf `main` zuerst `/AGENTS.md` und `/HANDOVER.md` lesen, aktuellen Git-Stand prüfen; erst danach gezielt weitere Dateien öffnen.
- **Auftrag & Aufwand:** Vor größeren Arbeiten Umfang, Zeit und geschätzten Token-Verbrauch mit Christoph absprechen. Bei Mehrbedarf stoppen und erneut Freigabe einholen; keine eigenmächtigen Zusatzentwicklungen.
- **Abschluss:** Vereinbarten Umfang umsetzen und prüfen, betroffene MD-Dateien sofort mitpflegen (inkl. vorhandener Skill-Anleitungen, wenn sich deren Ablauf ändert), `/HANDOVER.md` mit Agenten-ID, ISO-8601-Zeitstempel, Stand, offenen Punkten und tatsächlichem Prüfergebnis aktualisieren. Fremde Einträge bewahren. Keine Tests, Builds oder Deployments außerhalb der jeweiligen Freigabe.
- **GitHub:** Doku mit dem Arbeitspaket committen und pushen (reine Doku: `[skip ci]`). Commit und Branch auf GitHub prüfen. Nach freigegebenem Merge auch `main` verifizieren; sonst offen gebliebenen Merge ausdrücklich melden.
- **Fertigmeldung:** Erst nach dieser Checkliste; kurz Ergebnis, Doku, Commit/PR, Prüfstatus und offene Punkte nennen. Niemals unerledigte Arbeit oder einen nicht erfolgten Merge als abgeschlossen melden.


## Draft.13-Entwicklungsbranch (31.12.2026)
Abweichende historische v1-Spiel-/XP-Regeln oben werden in diesem Branch durch das verbindliche Colibra-Lernkonzept und [docs/DRAFT13-INTEGRATION.md](docs/DRAFT13-INTEGRATION.md) ersetzt. Freigaberegeln und Zuständigkeit Antigravity bleiben vollständig bestehen.


## WI1/WI2 – lokale Abnahme
Mock- und Browser-Testaufbau in docs/DRAFT13-INTEGRATION.md. [CODE_REVIEW.md](docs/CODE_REVIEW.md) enthält die aktuellen Review-Gates und den Prüfauftrag. API v2 bleibt deaktiviert bis Freigabe; keine echten Kinderprofile in Tests. Browser-Abnahme ersetzt keinen iOS-Build. Native Keychain- und Simulatorprüfung durch Antigravity.


## Unveränderlicher Cloudflare-Snapshot (Christoph, 01.01.2027)
`https://word-invaders-snapshot-20270101.sjczg55sg8.workers.dev/` ist dauerhaft eingefroren. Keine Änderungen, Redeployments, automatische Builds, Bindings, Umbenennung oder Löschung. Neue Versionen ausschließlich getrennt veröffentlichen. Stand: `4324d8d`, Cloudflare `bd27886c`.
