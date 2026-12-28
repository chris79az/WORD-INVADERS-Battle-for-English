# Roadmap und Freigaben

**Produktivstand (28.12.2026):** Word Invaders Web `7f41bdbb`, 100 % Ready, main `98df521` (PR #27); Learning-Backend LB11 `4ffd836f`; Elternportal LB6 `fe64b8dc`. Kein authentisierter Live-Profiltest oder nativer iOS-Test. Die LB12-Arbeitsbranches sind nicht veröffentlicht.

**LB12-App – Elternbereich im Spielmenü (implementiert, ungeprüft):** Menübutton auch bei Pause/Spielende, lokale schließbare Übersicht ohne zusätzliche Elternanmeldung. Gast: nur eigene aktuelle Übungsrunde; vorhandene Spielsession: ausschließlich bestätigte Lernwerte des aktuellen Profils, Lernkästen/Fälligkeiten, lokal freigeschaltete Wörter und Paketstatus; kein Abruf fremder Profile. Vollständiges Elternportal mit personenbezogenen Profil-/Verwaltungsfunktionen bleibt geschützt (Link). Keine neue API, keine PIN-/Sitzungsabschwächung, keine D1, kein Test oder Deployment. Gemini übernimmt Integration in native App und Build/Abnahme; Link zum geschützten Portal bei Bedarf im externen Browser öffnen. Keine iOS-/Codemagic-Dateien verändert.


**LB12.1 – Arbeitsstand (nicht getestet, nicht veröffentlicht):** Persönlicher Spiel-Link aus dem Elternbereich mit `#profil=<Name>` (URL-kodiert), ohne PIN oder Sitzung. Die lokale Profilauswahl ergänzt statt ersetzt bisherige Namen; Server-Vorgaben überschreiben den Link nicht. Anmeldung weiterhin mit Spiel-PIN. Bereits angemeldete Kinder wechseln über Abmelden. Native Übergabe an Gemini nach Freigabe. Keine öffentlichen Profillisten.


**28.12.2026 · LB11 – Word Invaders (Web produktiv, authentisierte Live-/native Abnahme ausstehend):** Die zentrale D1 enthält bereits 3.000 Vokabeln, 77 Lernpakete und 2.107 Wortbeziehungen. Der authentisierte `/api/catalog`-Proxy liefert freigeschaltete Wörter und Paketfortschritt; Client bindet Cache an Profil-ID und Reset-Generation. Automatische serverseitige Freischaltung nach 70 % zweifach richtig an getrennten Bestätigungstagen. Aktives Lernpaket wird bei Fragen priorisiert; bekannte Bedeutungsüberschneidungen und Wortbeziehungen werden nicht als falsche Optionen verwendet; verwandte offene Wörter können nach Fehlern als reguläre Wiederholungsfragen folgen. Bestehende Spielpunkte und Lern-XP-Regeln bleiben unverändert. Gast/alte API behält 410 Wörter bzw. Beispielwörter. Offline ohne zuvor verifizierte Sitzung startet nur öffentliches Gastlernen. Keine neue D1-Migration. LB10 = spätere gemeinsame Integrationsabnahme ohne Migration alter Demo-Daten. Walldorf bleibt außen vor. Keine iOS-Tests, Signierung oder TestFlight durch Codex; Gemini erhält die Code-Übergabe.


LB6 produktiv bestätigt, native Neustart-/Sync-Abnahme noch offen. Name: Word Invaders – Battle for English. Siehe Übergabe/Changelog.
Stand: Demo_V25 live. Die Tabelle gibt den Rahmen für den späteren modularen Engine-Build vor.

| Schritt | Umfang | Abnahme / Gate |
|---|---|---|
| 1 | GitHub-Basis, AGENTS.md | Regeln im privaten Repo, Commit |
| 2 | Spiel- und Lernkonzept | Explizite Regeln, Fehlerfälle, iPhone-Interaktion, Grenzen |
| 3 | Architektur, Schnittstellen, Prüfplan | Modulare Zuständigkeiten, Daten-/API-Verträge, Testkatalog |
| 4 | Bisherige Referenzdemos archivieren | Originale V1–V3, kopierbarer V3-Standalone-Wrapper, reproduzierte Logiktests, bekannte Grenzen |
| 5 | Entwicklungsumgebung aufbauen | Node-LTS/Phaser/TypeScript/Vite nach aktuellem Stand festschreiben, Lockfile, Git-Workflow, Vitest/Playwright, minimale CI; kein Grafikaufwand |
| 6 | Cloudflare-Testumgebung | Staging separat mit Testdaten; kein Live-Deployment. Vorher Kosten-/Berechtigungsprüfung |
| 7 | Modulare Action-Engine | Erst Input/Spielzustand, dann Gegner/Kollisionen, dann Wort-Grenze/Feedback/Bonus; kleiner vertikaler Durchstich, Tests |
| 8 | Learning-Backend integrieren | LB6/LB11 sind im Web produktiv: PIN, Offline-Sync/Reset und Katalog mit 3.000 Wörtern. Native Abnahme offen; Walldorf bleibt zurückgestellt. |
| 9 | Spielbare Alpha | Echtes iPhone (Safari) und Laptop, Abnahme der Touch- und Lernlogik, Performanceprofil, wiederholte Spielrunden |
| 10 | Weitere Grafiken/Spielwelten/Bosse/Modi | Erst nach Abnahme der Grundlagen. Multiplayer in separatem Teilprojekt mit Protokoll und serverautoritativer Simulation |

## Aktuelle HTML-Demo und nächste Schritte

[Demo_V25](../demo/index.html) verbessert die Rückmeldung beim Andocken und die Platzierung der Wörter. Die Live-Version enthält Wortkapseln mit Andockring, eine Multiple-Choice-Korrektur und den Wechsel zwischen Sternorbit und Trümmerfeld. Funksprüche sind für später zurückgestellt. Der modulare Engine-Build bleibt ein eigener Auftrag.

Nächster Vorschlag, noch offen:

**Endloswelt:** Zuerst eine zweite Trümmerfeld-Variante vorbereiten. Wrack, lockere Trümmer und Mondrand können in späteren Runden variieren. Große Objekte bleiben an den Rändern, damit die Spielfeldmitte lesbar bleibt.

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
| D06 | 3.000 LB11-Wörter (410 Legacy), falsche Antworten 0 Lern-XP | Web produktiv |
| D07 | 60 s / 3 Leben / 10 Startwörter / 10 Lern-XP / 25 Action-Punkte | Historische V3-Referenz, heutige Runde ohne Limit |
| D08 | Schreibaufgaben zwischen Missionen; gemeinsame Walldorf-Lernstufen und XP-Regel (Üben bis 10 je Wort/Tag) | 20 Schreib-XP zurückgestellt; keine abweichende Lernlogik |
| D09 | Elternkontrolle, Offline-Einzelspieler, kein öffentliches Leaderboard im ersten Release | Architektur-/Sicherheitsannahme, vor Release konkretisieren |
| D10 | Marken-/Titelschutzprüfung vor einer öffentlichen Vermarktung | Offen, gleichnamige Spiele bekannt |
| D11 | Echtes iPhone nicht verfügbar in Chat-Prototypprüfung | Offen; Freigabeblocker |
| D12 | Exakte Auswahlregeln/Touch-Protokoll sowie Server-Offline-Strategie | Dokumentierte Designentscheidung, in Schritt 5–9 testen |
| D13 | Das Learning-Backend verwaltet den Lernstand. Spielstände und Action-Punkte bleiben im jeweiligen Spiel. | Word Invaders ist angeschlossen. Walldorf bleibt zurückgestellt. |
| D14 | Endlosflug, freie X/Y-Steuerung und ein Wortbonus im Spielfeld | Bestandteil von Demo_V25 |
