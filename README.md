# WORD INVADERS – Battle for English

Eigenständiges Action-Lernspiel für Kinder von 11–14 Jahren. Weltraumkämpfe mit kontinuierlichem Auto-Feuer, klar getrennten Wortzielen und einem gezielten Englisch-Lernsystem. Primär iPhone/Safari, zusätzlich Laptop.

## Einstieg
- [Arbeitsregeln](AGENTS.md)
- [Spiel- und Lernkonzept](docs/SPIELKONZEPT.md)
- [Technische Architektur](docs/ARCHITEKTUR.md)
- [Abnahmekriterien](docs/ABNAHME.md)
- [Roadmap und Entscheidungen](docs/ROADMAP.md)
- [Referenzprototypen und Reproduktion](reference/demo/README.md)

## Status
Grundlagenphase, Stand 26.12.2026: Die in ChatGPT entwickelte Version 3 ist ein eigenständiger HTML-Prototyp mit Demo-Wortliste, keine Phaser-Engine. Die veröffentlichungsfähige Anwendung, Anbindung an den vorhandenen Walldorf-Wortbestand (Zielbestand 445) und die gemeinsame Lern-API, Online-Synchronisierung, Multiplayer, Cloudflare-Staging und reale iPhone-Abnahme sind noch nicht umgesetzt.

Der Titel ist als Projektname festgelegt. Gleichnamige öffentlich bekannte Spiele existieren; Marken-/Titelschutz und Verfügbarkeit vor öffentlicher Vermarktung gesondert klären. Der Code und die Grafiken sollen eigenständig entstehen.

## Gemeinsames Lernsystem (Schritt 8)
Walldorf ist die führende Quelle für Profile, Vokabeln, Units, Antworten, Lern-XP, Lernkasten und Elternverwaltung. Word Invaders ergänzt Lernereignisse über eine künftig abgesicherte API; Action-Punkte, Missionen und Spielstände bleiben separat. Die Integration ist geplant, nicht umgesetzt. Keine Änderungen an der Walldorf-Datenbank oder deren Anwendung ohne separate Freigabe.

## Aktuelle Spielreferenz
[Version 3, lokal im Browser öffnen](reference/demo/word-invaders-v3-standalone.html). Kein Hosting nötig; das GitHub-Webinterface zeigt HTML grundsätzlich als Quelltext. Für einen Spieltest Datei herunterladen und lokal öffnen. Keine Registrierung und keine Datenübertragung.

Keine Engine-Entwicklung vor Abschluss und Freigabe der Planungsphase.
