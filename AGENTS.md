# AGENTS.md – WORD INVADERS – Battle for English

Diese Regeln gelten für alle Agenten und Mitwirkenden im Repository chris79az/WORD-INVADERS-Battle-for-English. Stand: 26.12.2026.

## 1. Auftrag und Grenzen
- Eigenständiger, originaler Arcade-Weltraum-Shooter mit integriertem Englischtraining für Kinder von 11–14 Jahren. Kein Nachbau fremder Spiele, keine fremden Grafiken, Musik, Level oder Quelltexte ohne nachgewiesene Rechte.
- Vollständiger Projekttitel: **WORD INVADERS – Battle for English**.
- Walldorf Adventure bleibt eigenständig. Word Invaders bindet zuerst die Schulwortliste des Learning-Backends an (LB9). Das Learning-Backend übernimmt nach dem Datenumzug die gemeinsamen Lerndaten. Word Invaders greift über die API zu. Änderungen am Walldorf-Repository sowie produktive Datenbank-, Worker-, API- und Deployment-Änderungen brauchen jeweils eine eigene Freigabe. Lokal mit Mock und synthetischen Testdaten prüfen. [Entwicklungsplan](https://github.com/chris79az/Learning-Backend/blob/main/ENTWICKLUNGSPLAN.md)
- Aktuell iterieren wir an der eigenständigen HTML-Demo unter [`demo/index.html`](demo/index.html). Seit Demo_V13 zeichnet sie mit Phaser 4 (Nutzerentscheidung 26.12.2026, zunächst als Vorschau). Der vollständige Engine-Build laut Architektur und die produktive Walldorf-Anbindung sind spätere Schritte mit eigenem Auftrag.
- Für Arbeit an der Demo gelten die ausdrücklichen Nutzerentscheidungen und der Abschnitt [Aktuelle HTML-Demo](docs/SPIELKONZEPT.md#aktuelle-html-demo). Architektur, Abnahmeplan und Roadmap unterscheiden den Prototyp vom späteren Engine-Build. Frühere Spielvarianten stehen im Changelog und im Archiv.

## 2. Arbeitsablauf
- **Entwicklungsmodus (Nutzerentscheidung 26.12.2026, ersetzt für die HTML-Demo abweichende Freigaberegeln unten):** Nach kurzem, bestandenem Browser-Test darf der Agent den PR selbst nach main mergen. Jeder Merge geht über Workers Builds automatisch live; die feste Adresse zeigt immer den neuesten Stand. Freigaben gelten wieder, sobald andere Kinder das Spiel nutzen.
- Die HTML-Demo in kleinen, nachvollziehbaren Schritten weiterentwickeln. Den späteren Engine-Build getrennt planen.
- Vor Änderungen: aktuellen Branch, Arbeitsstand und betroffene Anforderungen lesen; bestehendes nicht blind überschreiben. AGENTS.md und die unmittelbar relevanten Dokumente lesen, keine unnötigen Vollscans.
- Pro Demo genau einen gemeinsamen Arbeitsbranch und einen Pull Request verwenden. Dort bleiben Demo-Code, Grafiken und Changelog zusammen. Claude und Codex arbeiten für dieselbe Demo auf diesem Branch und stimmen Änderungen an denselben Dateien ab. Für den späteren Engine-Build wird die Arbeit weiterhin über GitHub-Issues koordiniert.
- Commit je abgeschlossenem Arbeitspaket; Zwischenergebnisse auf GitHub sichern. Commit-Nachricht benennt Umfang, Prüfergebnis und bekannte Einschränkungen in der Übergabe. Keine Force-Pushes, keine destruktiven Resets, keine verdeckten Änderungen.
- main ist die freigegebene Basis. Erstinitialisierung der Dokumentation ist ausdrücklich erlaubt; später kein Merge/Live-Deployment ohne Freigabe. Staging getrennt; keine automatische Live-Veröffentlichung.
- Jede Demo-Iteration im selben PR dokumentieren: Demo-Version und Entscheidung in [CHANGELOG.md](CHANGELOG.md) ergänzen, bei Regeländerungen das [Spielkonzept](docs/SPIELKONZEPT.md#aktuelle-html-demo) mitziehen, bei Grafikänderungen [ASSETS.md](ASSETS.md) aktualisieren und betroffene Links prüfen. Im Übergabetext den Stand auf main, den Arbeitsbranch und die Live-Version eindeutig nennen.
- Rückfragen nur wenn ein erheblicher Konflikt oder irreversible Entscheidung nicht verantwortbar auflösbar ist; sonst sinnvolle Annahmen dokumentieren. Keine unnötigen Bestätigungen verlangen.
- Für HTML-Demos die geänderte Mechanik einmal kurz im Browser testen. Bei einer freigegebenen Veröffentlichung liefert dieselbe Cloudflare-Adresse nur die neueste Demo aus. Die umfangreiche Geräte- und Release-Abnahme ist Teil des späteren Engine-Builds.
- Abschlussmeldung kurz: erledigt, Commit/PR, Testergebnis, offene Einschränkungen, nächster Schritt. Nie einen Test, echte Geräteprüfung oder Deployment behaupten, der nicht durchgeführt wurde.

## 3. Aktuelle Spielregeln und Lernsystem

- Endlosflug ohne Rundentimer mit freier Bewegung in X/Y. Die Runde endet beim letzten verlorenen Leben.
- Auto-Feuer trifft normale Gegner. Jeweils ein englischer Wortbonus treibt durchs Feld. Die Übersetzung wird durch Berührung mit dem eigenen Schiff ausgewählt.
- Richtiges Wort: 50 Spielpunkte, 10 lokale Demo-Lern-XP, Druckwelle mit Räumung von Gegnern und Schüssen sowie sechs Sekunden Doppellaser. Falsches Wort: Treffer nach den Schutzregeln des Spiels, richtige Übersetzung anzeigen, keine Lern-XP. Vorbeifliegen zählt als unbeantwortet.
- iPhone zuerst. Steuerung durch Ziehen im Spielfeld, mit Einhandbedienung und lesbaren Wörtern. Desktop unterstützt die Pfeiltasten.
- Lern-XP werden später serverseitig über die abgesicherte API des Learning-Backends bestätigt. Lokale Demo-Werte sind davon getrennt. Richtige Antworten belohnen das Spiel auch bei ausgeschöpfter Tagesgrenze für gemeinsame XP. Keine dauerhaften KI-Abfragen im Spiel, keine Mikrofonpflicht.

## 4. Sicherheit und Verantwortung
- Keine Secrets, Zugangsdaten, echten Kinderprofile oder privaten Schuldaten committen. Kein öffentliches Leaderboard mit Klarnamen. Minimale Datenerhebung, Elternkontrolle, keine manipulative Kauf-/Belohnungsmechanik.
- Keine Anmeldung, Cloud-Ressourcen, kostenpflichtigen Dienste oder neue externe Anbieter ohne passende Freigabe. Keine Veröffentlichung des bereits anderweitig verwendeten Namens ohne separate Namens-/Rechteprüfung.
- Bereits vorhandenen Code nur übernehmen, wenn Herkunft und Rechte klar sind. Keine fremden Levels, Sprites oder Soundtracks nachbauen.

## 5. Aktuelle Grenze
Jede neue Iteration baut auf der aktuellen HTML-Demo auf. Das Archiv dokumentiert frühere Mechaniken. Claude und Codex verwenden die beschriebenen PR-, Dokumentations- und Freigaberegeln gemeinsam.
