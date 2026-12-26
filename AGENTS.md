# AGENTS.md – WORD INVADERS – Battle for English

Diese Regeln gelten für alle Agenten und Mitwirkenden im Repository chris79az/WORD-INVADERS-Battle-for-English. Stand: 26.12.2026.

## 1. Auftrag und Grenzen
- Eigenständiger, originaler Arcade-Weltraum-Shooter mit integriertem Englischtraining für Kinder von 11–14 Jahren. Kein Nachbau fremder Spiele, keine fremden Grafiken, Musik, Level oder Quelltexte ohne nachgewiesene Rechte.
- Vollständiger Projekttitel: **WORD INVADERS – Battle for English**.
- Walldorf Adventure bleibt eigenständig. Ab Schritt 8 nutzen beide Spiele das gemeinsame Walldorf-Lernsystem (Profile, Wortbestand, Historie, XP, Lernkasten, Elternbereich). Walldorf bleibt Datenhoheit; kein zweiter autoritativer Lernbestand und kein direkter D1-Zugriff durch Word Invaders. Bis zur separaten Freigabe weder Walldorf-Repository noch Datenbank, Worker, API oder Deployment ändern. Zunächst mit Mock und isolierten Testdaten testen.
- Im aktuellen Auftrag ausschließlich Schritte 1–4: Regeln, Konzept, Architektur, Referenzdemo. Kein Engine-Code, keine Abhängigkeiten installieren, keine Cloudflare-Einrichtung.
- Verbindliche Produktregeln in docs/SPIELKONZEPT.md, technische Ziele in docs/ARCHITEKTUR.md, Prüfkriterien in docs/ABNAHME.md. docs/ROADMAP.md definiert die Reihenfolge. Die Referenzdemo dokumentiert einen Prototyp, nicht die endgültige Implementierung. Bei Widerspruch gelten zuerst ausdrückliche Nutzerentscheidungen, dann diese Dokumente. Abweichungen dokumentieren.

## 2. Arbeitsablauf
- Engine zuerst, Grafik und Zusatzfunktionen später. Kleine, logisch abgeschlossene Arbeitspakete; keine ungefragten Nebenbaustellen.
- Vor Änderungen: aktuellen Branch, Arbeitsstand und betroffene Anforderungen lesen; bestehendes nicht blind überschreiben. AGENTS.md und die unmittelbar relevanten Dokumente lesen, keine unnötigen Vollscans.
- Für Implementierung ab Schritt 5 eigene Branches (codex/<thema>, claude/<thema>), Pull Requests, keine parallelen Änderungen derselben Dateien ohne Abstimmung. Zentrale Arbeitsreservierung über ein GitHub-Issue (anzulegen, wenn Entwicklung startet).
- Commit je abgeschlossenem Arbeitspaket; Zwischenergebnisse auf GitHub sichern. Commit-Nachricht benennt Umfang, Prüfergebnis und bekannte Einschränkungen in der Übergabe. Keine Force-Pushes, keine destruktiven Resets, keine verdeckten Änderungen.
- main ist die freigegebene Basis. Erstinitialisierung der Dokumentation ist ausdrücklich erlaubt; später kein Merge/Live-Deployment ohne Freigabe. Staging getrennt; keine automatische Live-Veröffentlichung.
- Dokumentation, Tests und Implementierung derselben Änderung in einem PR aktuell halten. Relevante Sicherheits- und Datenschutzrisiken sofort transparent machen.
- Rückfragen nur wenn ein erheblicher Konflikt oder irreversible Entscheidung nicht verantwortbar auflösbar ist; sonst sinnvolle Annahmen dokumentieren. Keine unnötigen Bestätigungen verlangen.
- Effizient arbeiten: nur betroffene Tests während der Umsetzung; einmal passende Gesamtsuite vor Freigabe. Kein dauerndes Wiederholen identischer Tests oder unnötige Screenshots.
- Abschlussmeldung kurz: erledigt, Commit/PR, Testergebnis, offene Einschränkungen, nächster Schritt. Nie einen Test, echte Geräteprüfung oder Deployment behaupten, der nicht durchgeführt wurde.

## 3. Unverhandelbare Spielregeln
- Normales Auto-Feuer trifft ausschließlich normale Gegner. Wortziele können nur durch eine bewusst gewählte Antwort ausgelöst werden. Ein Wechsel der Schiffsposition darf keinen Wortversuch erzeugen.
- Nur eindeutiges Loslassen derselben Antwortfläche zählt; Ziehen, Abbruch, Überkreuzen, Mehrfachtaps, Steuerung und normale Geschosse dürfen keine Antworten auslösen. Pro Frage genau ein Versuch.
- Falsche Antwort: 0 Lern-XP, sofort sichtbare richtige Übersetzung, später erneut vorlegen; kein Lebensverlust/kein Zurücksetzen als Folge der falschen Antwort. Keine Verwechslung von Spielpunkten und Lern-XP.
- Lernsystem nicht als Zwangssperre für Spielfortschritt. Nicht beantwortete Wörter sind keine Fehler. Bonuswaffen belohnen richtige Antworten, Basiswaffen bleiben stets nutzbar.
- iPhone zuerst: getrennte Steuer- und Antwortbereiche, Einhandbedienung ohne Pflicht zur gleichzeitigen Bedienung; große Touch-Ziele, lesbare Einzelwörter, ausreichend Platz für Safari-Leisten und Safe Areas. Desktop ebenfalls unterstützen.
- Lern-XP serverseitig verbindlich über die künftig abgesicherte gemeinsame Walldorf-Lern-API; lokale Offline-Werte vor Bestätigung als ausstehend kennzeichnen. Identische Profil-/Wortidentität, Bewertungs- und Wiederholungsregeln, Reset-Grenzen, keine Doppelverbuchung. Richtige Antwort gewährt Spielbonus auch wenn nach Walldorfs Tagesregel keine Lern-XP mehr anfallen. Keine dauerhaften KI-Abfragen im Spiel, keine Mikrofon-/Spracherkennungspflicht.
- Vor jeder GUI-Änderung die zuletzt freigegebene Referenz prüfen. Neue GUI-Abnahme auf iPhone (echtes Safari-Gerät) und Laptop; Emulation ist keine Gerätefreigabe. Vor Live-Freigabe automatisierte Tests grün.

## 4. Sicherheit und Verantwortung
- Keine Secrets, Zugangsdaten, echten Kinderprofile oder privaten Schuldaten committen. Kein öffentliches Leaderboard mit Klarnamen. Minimale Datenerhebung, Elternkontrolle, keine manipulative Kauf-/Belohnungsmechanik.
- Keine Anmeldung, Cloud-Ressourcen, kostenpflichtigen Dienste oder neue externe Anbieter ohne passende Freigabe. Keine Veröffentlichung des bereits anderweitig verwendeten Namens ohne separate Namens-/Rechteprüfung.
- Bereits vorhandenen Code nur übernehmen, wenn Herkunft und Rechte klar sind. Keine fremden Levels, Sprites oder Soundtracks nachbauen.

## 5. Aktuelle Grenze
Schritte 1–4 sind Grundlagen. Die HTML-Referenzen bleiben unverändert im Archiv; spätere Engine unabhängig entwickeln. Freigabepflicht und Roadmap gelten auch für Claude/Codex und weitere Mitwirkende.
