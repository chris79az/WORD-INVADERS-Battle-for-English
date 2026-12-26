# Roadmap und Freigaben
Stand: 26.12.2026. Abgeschlossen gilt erst nach Speicherung und Nachweis. Die Reihenfolge folgt der Nutzerentscheidung.

| Schritt | Umfang | Abnahme / Gate |
|---|---|---|
| 1 | GitHub-Basis, AGENTS.md | Regeln im privaten Repo, Commit |
| 2 | Spiel- und Lernkonzept | Explizite Regeln, Fehlerfälle, iPhone-Interaktion, Grenzen |
| 3 | Architektur, Schnittstellen, Prüfplan | Modulare Zuständigkeiten, Daten-/API-Verträge, Testkatalog |
| 4 | Bisherige Referenzdemos archivieren | Originale V1–V3, kopierbarer V3-Standalone-Wrapper, reproduzierte Logiktests, bekannte Grenzen |
| 5 | Entwicklungsumgebung aufbauen | Node-LTS/Phaser/TypeScript/Vite nach aktuellem Stand festschreiben, Lockfile, Git-Workflow, Vitest/Playwright, minimale CI; kein Grafikaufwand |
| 6 | Cloudflare-Testumgebung | Staging separat mit Testdaten; kein Live-Deployment. Vorher Kosten-/Berechtigungsprüfung |
| 7 | Modulare Action-Engine | Erst Input/Spielzustand, dann Gegner/Kollisionen, dann Wort-Grenze/Feedback/Bonus; kleiner vertikaler Durchstich, Tests |
| 8 | Gemeinsames Walldorf-Lernsystem integrieren | Adapter/Mock, Profilverknüpfung, bestehender Wortbestand (Ziel 445), gemeinsame Bewertungsregeln, abgesicherte API, Offline-/Reset-Sync mit isolierten Testdaten; Walldorf-Änderungen und Live-Anbindung separat freigeben |
| 9 | Spielbare Alpha | Echtes iPhone (Safari) und Laptop, Abnahme der Touch- und Lernlogik, Performanceprofil, wiederholte Spielrunden |
| 10 | Weitere Grafiken/Spielwelten/Bosse/Modi | Erst nach Abnahme der Grundlagen. Multiplayer in separatem Teilprojekt mit Protokoll und serverautoritativer Simulation |

## Aktuelle HTML-Demo und nächste Schritte

Wir iterieren an [Demo_V13](../demo/index.html) (Phaser 4, Vorschau; live ist noch Demo_V12), dem Endlos-Shooter mit freier Bewegung und Wortboni. Die verwendeten Raumschiff-Varianten liegen in der [Grafikbibliothek](../ASSETS.md). Für Demo-Iterationen gilt ein kurzer Browser-Test, ein Changelog-Eintrag und die bestehende Cloudflare-Adresse für die freigegebene neueste Version. Schritt 5 und der Engine-Aufbau folgen bei gesondertem Auftrag.

## Freigabepolitik
- Entwicklungsmodus seit 26.12.2026: HTML-Demo nach kurzem Browser-Test direkt mergen und live schalten (siehe AGENTS.md).
- Die Schritte 1–4 beschreiben die ursprüngliche Grundlagenphase. Der aktuelle Demo-Auftrag steht im Abschnitt oben.
- Änderungen über eigene Branches und Pull Requests vorbereiten. Merge nach main und Live-Veröffentlichung benötigen die entsprechende Freigabe. Die Walldorf-Anbindung und ihre Testumgebung bleiben ein eigener Auftrag.
- Vor Schritt 5 Anforderungen bestätigen bzw. Abweichungen sammeln. Erst Toolchain aufbauen, danach Testumgebung, danach Entwicklung.
- Priorität: Bedienung und korrekte Trennung Action/Lernen, dann Engine, dann Content, dann Zusatzmodi.
- GitHub ist maßgeblicher gemeinsamer Arbeitsstand. Kleine Commits, Tests dokumentieren, keine fremden Repo-Änderungen.

## Entscheidungsregister
| ID | Entscheidung | Status |
|---|---|---|
| D01 | Projekttitel WORD INVADERS – Battle for English | Nutzerentscheidung |
| D02 | Normales Auto-Feuer unabhängig von Wortzielen | Nutzerkritik und überarbeitetes Konzept |
| D03 | Feste Wortoptionen, separater Steuerbereich; keine unbeabsichtigte Antwort | Historischer Entwurf, für die aktuelle HTML-Demo durch D14 ersetzt |
| D04 | iPhone zuerst, Laptop ebenfalls | Aktuell HTML-Demo, Engine später |
| D05 | TypeScript, Phaser 4, Vite, Cloudflare Workers/D1, später Durable Objects | Architekturvorschlag aus Gespräch; Versionswahl in Schritt 5 |
| D06 | 445 Schulvokabeln, keine Zwangsbarrieren, falsche Antworten 0 XP | Gemeinsamen Walldorf-Bestand prüfen, kein eigener Import |
| D07 | 60 s / 3 Leben / 10 Startwörter / 10 Lern-XP / 25 Action-Punkte | Historische V3-Referenz, heutige Runde ohne Limit |
| D08 | Schreibaufgaben zwischen Missionen; gemeinsame Walldorf-Lernstufen und XP-Regel (Üben bis 10 je Wort/Tag) | 20 Schreib-XP zurückgestellt; keine abweichende Lernlogik |
| D09 | Elternkontrolle, Offline-Einzelspieler, kein öffentliches Leaderboard im ersten Release | Architektur-/Sicherheitsannahme, vor Release konkretisieren |
| D10 | Marken-/Titelschutzprüfung vor einer öffentlichen Vermarktung | Offen, gleichnamige Spiele bekannt |
| D11 | Echtes iPhone nicht verfügbar in Chat-Prototypprüfung | Offen; Freigabeblocker |
| D12 | Exakte Auswahlregeln/Touch-Protokoll sowie Server-Offline-Strategie | Dokumentierte Designentscheidung, in Schritt 5–9 testen |
| D13 | Walldorf-D1 bleibt alleinige Lern-Datenhoheit; gemeinsame Profile, Vokabeln, Units, Antworten, XP und Lernkasten; getrennte Spielstände/Action-Punkte | Nutzerentscheidung 26.12.2026; nur Konzept, Adapter/Mock zuerst; Walldorf bleibt unverändert bis separate Freigabe |
| D14 | Endlosflug, freie X/Y-Steuerung und ein Wortbonus im Spielfeld | Aktuelle HTML-Demo V11 |
