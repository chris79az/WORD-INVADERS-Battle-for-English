# Roadmap und Freigaben
Stand 27.12.2026: Demo_V25 live; Web-V26 in PR #22, iOS in PR #23. Die Tabelle gibt den Rahmen für den späteren modularen Engine-Build vor.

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

[Demo_V25](../demo/index.html) verbessert die Rückmeldung beim Andocken und die Platzierung der Wörter. Die Live-Version enthält Wortkapseln mit Andockring, eine Multiple-Choice-Korrektur und den Wechsel zwischen Sternorbit und Trümmerfeld. Funksprüche sind für später zurückgestellt. Der modulare Engine-Build bleibt ein eigener Auftrag.

**Demo_V26 im PR:** Das Sternjäger-Cockpit rahmt die Spielfläche mit Instrumenten und einer großen Wortanzeige ein. Bei jedem Eintritt ins Trümmerfeld wechselt die Variante. Das zweite Feld zeigt ein Wrack links, lose Trümmer an beiden Seiten und einen Mondrand rechts. Die Mitte bleibt für Wörter und Geschosse frei. Die Hintergründe bewegen sich gemeinsam und blenden fünf Sekunden lang ineinander über. Die Wortkorrektur fragt nach der deutschen Bedeutung der berührten Kapsel.

## Aktueller iOS-Paketplan (vor dem modularen Engine-Build)

| Paket | Stand / nächster Schritt |
|---|---|
| I1 · Simulator zuverlässig | Regulärer Aufnahme- und Artefaktpfad für `6c996cb` erfolgreich. Fehlerpfad offen. |
| I2 · Visuelle Abnahme | Vier PNGs mit der Cockpit-Vorlage verglichen und abgenommen. [Prüfbefund](../ios/README.md#sichtprüfung-der-simulator-reparatur--27122026). |
| I3 · Grafik abschließen | Im Sichtlauf keine abnahmerelevanten Abweichungen festgestellt. |
| I4 · Spiel/Lernen | Kurzer Offline-Gasttest für Start, Touch-Ziehen, richtiges und falsches Andocken, Korrektur, Punkte, XP und Pause bestanden. Wiederholung, Gerätegrenzen und Lernen mit Backend sind offen. [Prüfbefund](../ios/README.md#kurze-ios-funktionsabnahme--27122026). |
| I5 · TestFlight | Apple hat den freigegebenen internen Upload von 1.0 (4.1) ins persönliche Team bestätigt. Verarbeitung und Installierbarkeit sind offen. [Upload](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52126822533). |

[Aktueller Stand und Übergabe](UEBERGABE.md) · [Prüfkriterien](ABNAHME.md#ios-simulator-und-funktionsabnahme). Keine Arbeit am Learning-Backend, Walldorf, BMW oder AUTEC.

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
| D01 | Projekttitel WORD INVADERS – Battle for English | Nutzerentscheidung |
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
