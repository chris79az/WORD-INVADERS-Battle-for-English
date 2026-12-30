# Spiel- und Lernkonzept

**28.12.2026 · LB11 – Word Invaders (Code-Anbindung, noch nicht live abgenommen):** Die zentrale D1 enthält bereits 3.000 Vokabeln, 77 Lernpakete und 2.107 Wortbeziehungen. Der authentisierte `/api/catalog`-Proxy liefert freigeschaltete Wörter und Paketfortschritt; Client bindet Cache an Profil-ID und Reset-Generation. Automatische serverseitige Freischaltung nach 70 % zweifach richtig an getrennten Bestätigungstagen. Aktives Lernpaket wird bei Fragen priorisiert; bekannte Bedeutungsüberschneidungen und Wortbeziehungen werden nicht als falsche Optionen verwendet; verwandte offene Wörter können nach Fehlern als reguläre Wiederholungsfragen folgen. Bestehende Spielpunkte und Lern-XP-Regeln bleiben unverändert. Gast/alte API behält 410 Wörter bzw. Beispielwörter. Offline ohne zuvor verifizierte Sitzung startet nur öffentliches Gastlernen. Keine neue D1-Migration. LB10 = spätere gemeinsame Integrationsabnahme ohne Migration alter Demo-Daten. Walldorf bleibt außen vor. Keine iOS-Tests, Signierung oder TestFlight durch Codex; Gemini erhält die Code-Übergabe.

**Word Invaders – Battle for English**

## Aktuelle HTML-Demo

**V25:** Der Andockring leuchtet bei Annäherung auf und zieht sich bei Kontakt sofort zusammen. Das Wort steht mittig im dunklen Feld. Die Kapsel passt ihre Breite an das Wort an.

Der Endlosflug führt durch Sternorbit und Trümmerfeld. Andocken zählt innerhalb des sichtbaren türkisen Rings. Eine falsche Kapsel pausiert den Flug bis zur Multiple-Choice-Korrektur ohne zusätzliche XP. Das Wort kommt nach zwei weiteren Antworten erneut. Am Rundenende stehen Spielpunkte und Lern-XP getrennt.

**Zukünftige Idee – Funksprüche:** Ein kurzer englischer Funkspruch zum Hören und Mitlesen kündigt ein konkretes Ereignis an, etwa einen Flankenangriff. Wer den Spruch richtig übersetzt, erhält vorab eine sichtbare Warnung. Der Ablauf aus V23 bleibt im Spielcode erhalten und ist über `RADIO_ENABLED` ausgeschaltet.

- Endlosflug mit drei Startleben und höchstens fünf Leben. Das Spiel endet bei null Leben.
- Das eigene Schiff folgt dem Finger relativ in X und Y. Ziehen funktioniert überall im Spielfeld. Am Laptop gehen auch die Pfeiltasten. Die Waffe feuert automatisch auf normale Gegner.
- Oben steht ein deutsches Wort. Im Feld erscheint ein englischer Kandidat nach dem anderen. Die Schiffsmitte muss zum Einsammeln in den türkisen Andockring. Schüsse fliegen durch die Kapsel.
- Richtig: 50 Spielpunkte, Druckwelle und ein verfügbarer Zusatzbonus aus Bonusleben, Doppellaser oder Einmalschild. Danach wechselt das gesuchte Wort. Das Learning-Backend bestätigt die Lern-XP angemeldeter Profile.
- Falsch: Der Flug pausiert zur Wortkorrektur. Danach folgt entsprechend den Trefferregeln ein Treffer und die nächste Frage. Vorbeigeflogene Wörter zählen als unbeantwortet.
- Flankenjäger zeigen eine Warnlinie vor dem ersten gezielten Schuss. Maximal acht Gegner sind gleichzeitig aktiv.
- Die [Grafikbibliothek](../ASSETS.md) beschreibt Schiffe, Kapsel und Weltgrafiken. Die [Roadmap](ROADMAP.md#aktuelle-html-demo-und-nächste-schritte) sammelt die Vorschläge für die nächste Iteration.

## Pädagogisches Zielkonzept für die Umstellung auf API v2 (30.12.2026)

**Status:** Entwicklungsauftrag / Soll-Zustand, noch nicht implementiert oder getestet. Die Regeln der aktuellen V25/LB11-Demo oben beschreiben weiterhin den Ist-Stand. Bei der künftigen v2-Umstellung gelten die folgenden Ziele; frühere Lernregeln (insbesondere v1-XP und öffentliche Profilauswahl) sind dafür keine Vorgabe. Verbindlicher technischer Vertrag: [Learning-Backend API v2](https://github.com/chris79az/Learning-Backend/blob/main/docs/api/README.md).

**Quellcode-Abgleich und Umsetzungspakete:** [Umsetzungsplan v2](UMSETZUNGSPLAN-V2.md). Verbindliche Colibra-Produktregel (Commit 81e3def): Carlos (11/Klasse 6) Start 2, Minimum 0, Maximum 4 neue Bedeutungen pro Tag; bekannte Bedeutungen unbegrenzt. Pädagogische Entscheidungen sind geklärt; API-/Mock-Abstimmung läuft, keine Implementierung.

Word Invaders bleibt ein eigenständiges, schnelles Actionspiel. Der pädagogische Lernstand wird gemeinsam mit Colibra geführt; Educador verwaltet Kinderprofile und Elternvorgaben. Keine Migration alter Demo-Profile, Lern-XP oder Fortschritte; vorhandene Altdaten nicht verändern. Die 3.000 Vokabeln, 77 Lernpakete und 2.107 Wortbeziehungen einschließlich Klassenstufen und Themen bleiben als gemeinsamer Bestand erhalten.

| Bereich | Ziel für die nächste Lernsystem-Generation |
|---|---|
| Wortauswahl | Individuell aus gemeinsamen Lernzuständen planen, fällige/unsichere Wörter zuerst; passende bekannte Wörter als Spielvorrat. Zufall nur innerhalb der pädagogischen Auswahl. |
| Neue Wörter | Adaptive, appübergreifende Obergrenze pro Kind und Berliner Kalendertag; für Carlos Start 2, Minimum 0, Maximum 4 neue Bedeutungen insgesamt (nicht je App). Der gemeinsame Server bestimmt die Grenze; keine eigene WI-Quote. |
| Fehler | Sprachfehler kosten weder Leben noch Spielpunkte und verbrauchen auch keinen Schild. Kurze wertschätzende Korrektur; normale Gegner-/Kollisionsschäden bleiben unabhängig. Vorbeifliegen oder Abbruch ist kein Sprachfehler. |
| Wiederholung | Zeitlich verteilte Wiederholungen über mehrere Tage anhand der zentralen Fälligkeit; kurze spielinterne Korrektur ersetzt keine spätere selbstständige Wiederholung. |
| Lern-XP | Gemeinsame Bewertung nach API v2. Auswahlantworten als `help: choices` melden, im Zielstand draft.13 1 XP für qualifizierte richtige Auswahl, 3 XP für qualifizierten freien Erstversuch. Spielpunkte und Waffenboni bleiben davon unabhängig. |
| Lernpakete | Freischaltungen nach differenziertem gemeinsamen Lernfortschritt, unter Berücksichtigung anderer angebundener Apps; 70 % des Vorgänger-Pflichtbestands an je zwei verschiedenen richtigen Tagen; qualifizierte Auswahl zählt, kein Colibra-Zwang. |
| Hörverstehen | Optionale kurze englische Funksprüche als spätere Erweiterung, ohne Mikrofonpflicht oder Spielzwang. Echte Hör-Aufgaben dürfen den vorgelesenen Zieltext nicht gleichzeitig anzeigen; nur tatsächlich unterstützte/korrekt gemeldete Aufgaben zählen als Lernnachweis. |
| Datenschutz | Keine Kindernamen oder Profillisten auf der öffentlich erreichbaren Startseite. Erst nach gültiger Gerätekopplung erlaubte Profile anzeigen; tatsächliche Kindsitzung per PIN. Gastspiel ohne personenbezogene Daten bleibt möglich. |

### Appübergreifende Wortplanung und Dauer des Spiels

- Die Obergrenze betrifft **nur neue Bedeutungen**, nicht bekannte, bereits eingeführte oder fällige Vokabeln. Bekannte Wörter dürfen ohne pädagogische Tagesobergrenze wiederholt werden. Damit kann das Spiel auch bei null verbleibenden neuen Wörtern als Endlosflug weiterlaufen.
- Keine erzwungene Einführung neuer Wörter zum Auffüllen einer Spielrunde. Bei ausgeschöpftem Budget auf bereits eingeführte/bekannte Übungswörter zurückgreifen; ohne geeigneten Bestand Gast-/Actionmodus anbieten, keine ungeplanten neuen Wörter als personalisiertes Lernen verbuchen.
- Die adaptive Colibra-Formel ist verbindlich, technisch noch nicht implementiert. Atomare Reservierung je Kind/Tag/senseId vor Ausgabe, Einführung beim ersten absichtlichen Zielkontakt, bekannte Wörter unbegrenzt; Eltern-/Prüfungslisten innerhalb desselben Budgets. Vorgeschlagen: `GET /v2/me/next` liefert `newToday {limit, used, remaining}`; erst nach abgestimmter Vertragsfreigabe darauf bauen.
- Offline weiterhin spielbar: personalisiertes Lernen nur mit zuvor legitimiertem Profil und sicherem, vom Backend bereitgestelltem Bestand; keine offline erfundene Neuwort-Zuteilung. Ereignisse mit stabiler ID und ursprungstreuen Versionsangaben profilgebunden puffern, nach Wiederverbindung idempotent senden und serverbestätigte Zustände übernehmen.

**Verbindliche pädagogische Quelle:** [Colibra/KONZEPT.md, Kapitel 8, Commit 81e3def](https://github.com/chris79az/Colibra/blob/81e3def/docs/KONZEPT.md#verbindliche-lernregeln-für-lernspiele-zielstand-draft13). Nur der Colibra-Entwickler entscheidet über das gemeinsame wissenschaftliche Lernkonzept; WI setzt dieses spielgerecht um, Backend bewertet zentral, Educador zeigt und erklärt. Draft.12 und v1 bleiben bis zur gesondert freigegebenen Umstellung unverändert; die nachfolgenden Regeln sind Zielstand draft.13.

- **XP:** richtige qualifizierte Auswahl (choices) 1 XP, richtiger freier Erstversuch ohne Hilfe 3 XP; höchstens eine Chance je Kind × senseId × Fähigkeit × Berliner Tag appübergreifend, der erste bewertbare Erstversuch verbraucht sie. Kein XP für Fehler, Korrektur, Tipp/Lösung, unbekannt, Skip, Einführung, Selbstvergleich ohne objektive Bewertung oder Duplikat. Andere tatsächlich belegte Fähigkeiten bleiben getrennt. Keine rückwirkende XP-Neuberechnung.
- **Pakete:** ceil(70 % des vollständigen versionierten Pflichtbestands im Vorgängerpaket); je Bedeutung mindestens zwei unterschiedliche Berliner Tage mit richtiger qualifizierter Erstantwort ohne Tipp/Lösung, Auswahl zählt. Kein Rückverschließen bei Fehlern, kein Colibra-Zwang; Freigabe hebt Budget/Elternvorgaben nicht auf.
- **Kontexte:** Antwortpositionen und Varianten wechseln. Eindeutige Vokabeln: sinnvolle Varianten genügen. Mehrdeutige/verwechslungsanfällige: geprüfter eindeutiger Satz oder Situation erforderlich, bei langfristigem Nachweis mindestens ein späterer anderer geprüfter Kontext; ohne eindeutigen Kontext nicht anbieten. Keine Synonyme als falsch, Auswahl ist kein Nachweis freien Schreibens.
- **Langfristig sicher wiedererkannt:** pro Bedeutung und rezeptiver Fähigkeit (Lesen/Hören), getrennt vom selbstständigen Abruf: drei richtige qualifizierte fällige Erstversuche an verschiedenen Tagen, letzter mindestens 28 Kalendertage nach erstem und mindestens 7 nach vorherigem gültigen Erfolg; mindestens zwei Aufgabenvarianten, bei kontextabhängigen Wörtern zwei geprüfte Kontexte. Fehler/weiß nicht/Lösungshilfe unterbrechen Erfolgsfolge; erneutes Üben. Frühe Wiederholung verschiebt Nachweis nicht, Skip ist kein Fehler.
- **Lange Action:** bei ausreichendem bekannten Pool Pilotmischung etwa 60 % fällige/unsichere, 25 % Beziehungen/Verwechslungen, 15 % sicher beherrschte, überschneidungsfrei; wenn möglich drei andere Bedeutungen zwischen Wiederholungen, Ausnahme freiwillige Korrektur. Keine neuen Wörter erzwingen, keine Mengenobergrenze für bekannte Wörter. Bei kleinem/leeren Pool Action ohne Frage.
- **Boss:** jederzeit rein durch Action besiegbar, Lernfragen freiwillige Alternative/Zusatz, keine Lernhürde. **Hören:** freiwillige ruhige Missionen, wiederholbare Audioausgabe ohne Zeitdruck, Überspringen/Stummschalten, sichtbarer Zieltext = kein Hörnachweis, kein Mikrofon. Lern-XP, Mi Tiempo und Spielpunkte getrennt.

**Abgleich mit [Colibra/main 81e3def](https://github.com/chris79az/Colibra/commit/81e3def):** Kapitel 8, [SCHNITTSTELLEN](https://github.com/chris79az/Colibra/blob/81e3def/docs/SCHNITTSTELLEN.md), [MI_TIEMPO](https://github.com/chris79az/Colibra/blob/81e3def/docs/MI_TIEMPO.md) und [ROADMAP](https://github.com/chris79az/Colibra/blob/81e3def/docs/ROADMAP.md) gelesen. Die WI-Regeln aus 1935042 gelten unverändert; die Walldorf-Ergänzungen präzisieren die gemeinsame Semantik. Kein eigener WI-Skill: Wiedererkennen und freier Abruf sind getrennte Nachweisstufen des passenden serverdefinierten Skills, DE→EN-Format und Skill-Mapping noch technisch zu bestätigen. Mi Tiempo zählt ausschließlich serverbestätigte erste Bearbeitung passender Elternziel-Aufgaben (Bedeutung × Fähigkeit nach gemeinsamen Reward-Regeln); Fehler und erlaubte Hilfe können zählen, kein Mehrfachversuch, Korrektur, Skip, bloßer Kontext, XP, Abschuss oder Spielzeit. Educador bestätigt. Keine eigenständige pauschale Wort/Tag- oder Hilfesperre setzen. [Backend-Abstimmung](https://github.com/chris79az/Learning-Backend/issues/29#issuecomment-8222243858).

### API-Anbindung und fachliche Abnahme

- Die bestehende deutsche Frage mit englischen Auswahlkapseln muss mit dem Backend ausdrücklich als geeigneter Aufgabentyp samt Richtung, Fähigkeit und Hilfe abgestimmt werden. Keine Auswahlantwort als freie Erinnerung/Schreibfähigkeit oder als `help: none` melden. Die in draft.12 dokumentierte `choose_meaning`-Aufgabe (read) verwendet fremdsprachiges Wort und Bedeutungswahl; nicht ungeprüft auf die umgekehrte WI-Richtung übertragen.
- Nur tatsächlich unterstützte Aufgaben planen und passende Antworten gemäß dem freigegebenen v2-Vertrag senden; freie Eingaben ggf. separat und freiwillig außerhalb schneller Action-Phasen, keine Pflicht zum Schreibtrainer. Keine eigenen XP-/Gedächtnismodell-Regeln. Korrekturen mit Bezug zum Erstversuch melden, ohne zusätzliche XP oder Gedächtnisfortschritt; Mi Tiempo ausschließlich serverseitig nach gemeinsamen Regeln.
- Akzeptanzkriterien für die spätere, gesondert freizugebende Abnahme: (1) Wechsel Colibra ↔ WI überschreitet das gemeinsame Neuwortbudget nicht; WI läuft mit bekannten Wörtern weiter. (2) Falsche Antwort löst Korrektur statt Lebens-/Schildverlust aus. (3) Zeitlich fällige Wörter und gemeinsame Paketfortschritte werden berücksichtigt. (4) Auswahl und Korrektur werden korrekt klassifiziert und erzeugen keine unzulässigen XP, Korrekturen keine zusätzlichen Mi-Tiempo-Aufgaben. (5) Profilnamen sind vor Kopplung nicht öffentlich abrufbar oder sichtbar; Offline-Ereignisse werden exakt einmal dem richtigen Kind zugeordnet. (6) Action-Score, Waffen, Leben durch echte Gegner und Endlosflug bleiben unabhängig vom Lernbudget.
- Nächster Schritt: WI-Entwickler gleicht die Anforderungen mit dem aktuellen v2-Vertrag ab, klärt die offenen Backend-Punkte mit den zuständigen Entwicklern und legt einen Umsetzungsplan vor. Keine Produktivmigration oder Veröffentlichung ohne gesonderte Freigabe; Tests nur nach ausdrücklicher Testfreigabe.

## Produktziel und ursprüngliche Grundlagen

Die folgenden Abschnitte halten den früheren Entwurf und die weiterführende Produktplanung fest. Für Steuerung, Treffer und Zeitlimit der aktuellen Demo gilt der Abschnitt oben.

## 1. Produktziel, Zielgruppe, Grenzen
Ein eigenständiges, motivierendes Arcade-Weltraumspiel für 11–14-Jährige, das englische Einzelwörter trainiert. Primär iPhone/Safari, sekundär Laptop. Ein Spieler soll freiwillig kurze Missionen wiederholen und nebenbei seinen Schulwortschatz aufbauen. 20 Minuten freiwilliges Spielen und 50–100 Wortversuche sind langfristige Motivations-/Durchsatzhypothesen, keine Pflicht, kein bewiesener Lernerfolg. Kinder müssen jederzeit aufhören können.
- Eigene Welt, Schiffe, Gegner, Levels und Grafik. Genre: vertikaler Weltraum-Shooter.
- Lernen und Handlung nicht vermischen: Reaktionsgeschwindigkeit oder ungeübte Finger dürfen nicht als Vokabelfehler zählen.
- Kern: kurze Einzelspielermissionen, deutsch → englisch und später englisch → deutsch; Auswahl einzelner Schul-Units. Schreiben als eigener Ergänzungsmodus zwischen Missionen/kurz üben, nie im laufenden Ausweichkampf.
- Kein Sprach-/Mikrofonzwang, keine Satzübersetzung im Release 1. Die Referenzdemo ist stumm; Musik und Geräusche sind nicht verbindlich entschieden und nicht Teil der Engine-Grundlage.
- Keine Werbung, Käufe, offene Chats oder manipulative Streak-Strafen im geplanten ersten Release. Multiplayer erst später, niemals als funktionsloser Button.

## 2. Historische Spielschleife der V3-Referenz
1. Profil/Unit (später) und Mission wählen. Kurzstart ohne Wiederholungszwang.
2. Raumschiff unten, Auto-Feuer läuft selbständig. Normale Gegner und rote Geschosse; Bewegung horizontal, Treffen und Ausweichen.
3. Eine deutsche Vokabel erscheint in einer festen Fragezeile. Drei eindeutige englische Optionen in festen Schaltflächen; violette Wortdrohnen spiegeln sie positionsgleich.
4. Normale Geschosse passieren Wortdrohnen. Nur bewusste Auswahl einer der drei Antworten startet einen Spezialschuss genau auf die gewählte Wortdrohne (keine physische Zielberechnung nötig). Das normale Spiel bleibt aktiv.
5. Richtige Antwort: sichtbare Bestätigung, Lern-XP falls nach gemeinsamer Tagesregel berechtigt und zeitlich begrenzte Waffenbelohnung. Falsche Antwort: korrekte Übersetzung sichtbar, keine XP, kein direkter Lebensverlust, später Wiederholung.
6. Bei Feedback bleibt die Anordnung unverändert, Optionen gesperrt. Danach neue Frage; keine Frage-Automatik durch Schiffsbewegung. Ohne Antwort keine Bewertung; Mission endet unabhängig von beantworteten Fragen.
7. Mission endet regulär bei Ziel/Timer oder wenn Leben durch normale Treffer aufgebraucht sind. Ergebnis getrennt nach Action und Lernen; freiwillige Wiederholung, keine künstliche Wartezeit.

### Beispiel
Frage „Fenster“; links door, Mitte window, rechts wall. Schiff steht links. Spieler zieht nach rechts; normale grüne Gegner können getroffen werden, Wortdrohnen bleiben unbeschädigt. Tippt bewusst auf window, Spezialstrahl trifft die Wortdrohne Mitte (unabhängig von Schiffsposition). Bei bestehender XP-Berechtigung 10 Lern-XP; Doppellaser unabhängig davon. Tippt bewusst auf wall: 0 Lern-XP, „Fenster = window“, keine direkte Auswirkung auf Leben. Dieselbe Vokabel erscheint nach anderen Wörtern erneut.

## 3. Historische Steuerung und Anzeige
### Hochformat iPhone in der V3-Referenz
- Kopf: kurze Titelkennung, Pause; Spielpunkte, Leben, Lern-XP, Missionsfortschritt.
- Dominantes Spielfeld: normale Gegner, rote Gefahren, drei fest positionierte/lesbare violette Ziele. Keine Auswahl durch Antippen der Spielwelt im Kernkonzept.
- Feste Fragezeile, direkt darunter drei gleich große native Antwortflächen (Zielgröße mindestens 44×44 CSS-Pixel, im Prototyp mindestens 48 px hoch). Eindeutige Wortbeschriftung unabhängig von Farbe.
- Permanente Feedback-Zeile mit ausreichend Platz für längstes Wort; richtige Antwort und Fehler textlich unterscheiden.
- Separater horizontaler Steuerstreifen am unteren Rand: Finger aufsetzen/ziehen/loslassen; das Schiff bleibt an der letzten Zielposition, Auto-Feuer läuft weiter. Keine Eingabe in oberen Bereichen nötig. Keine feste Fingerhaltepflicht und keine gleichzeitigen Gesten bei Einhandbedienung.
- Multitouch: Mit einem Daumen weitersteuern und mit dem anderen eine Antwort antippen. Einhandbedienung bleibt möglich: den Steuerstreifen kurz loslassen, antippen und weitersteuern.
- Beim Ziehen Pointer dem Steuerbereich zuordnen und Bewegung bis Ende/Abbruch verfolgen; keine Antwort bei Drag über Antwortfelder. Antworten nur bei Down/Up im selben Feld, gleicher Frage-ID, ohne relevante Ziehbewegung oder Abbruch. Keyboard-/Assistenz-Aktivierung über native Buttons zählt ebenfalls genau einmal. Während Feedback gesperrt; Gesten beim Pause-/Fragewechsel bereinigen.
- Scrollen außerhalb des Steuerstreifens zulassen; keine globale Scrollsperre. Safe Areas, dynamische Browserleisten, große Schrift, Orientierung und 320–430 CSS-px prüfen. Bei zu kleiner Höhe scrollbare Gesamtansicht statt abgeschnittener Bedienelemente.
- Pause jederzeit; beim Verlassen, Tabwechsel oder Hintergrund automatisch pausieren. Uhr/Physik/Power-ups stoppen; bei Rückkehr explizit fortsetzen, keine Zeitsprünge.
- Desktop: Pfeile bzw. Maus/Steuerstreifen, Tab/Enter für Antworten, Pause. Keine Tastaturpflicht auf iPhone.
- Querformat ist Ziel, Layout in eigener UI-Abnahme spezifizieren (Gameplay links, Antwort/Steuerung rechts oder unten; Reihenfolge konsistent). Keine Behauptung, dass Querformat schon abgenommen ist.

### Lesbarkeit/Barrierearmut
Keine blinkenden Zwangseffekte, keine alleinige Rot/Grün-Codierung (Formen, Wörter und Texte unterscheiden). Kontrast, Systemschrift, native Fokuszustände, größere Texte ohne Überlappungen, reduzierte Effekte bei systemseitiger Bewegungseinstellung als Soll. Kein Sound für Bedienbarkeit erforderlich. Ergebnis nicht ausschließlich über Animation/Farbe vermittelt.

## 4. Historische Regeln für Action
| Objekt | Verhalten | Treffer/Folge |
|---|---|---|
| Normale Gegner | Eigene Form, beweglich, Angriffsmuster | Laser treffen, Spielpunkte; keine Lern-XP |
| Wortdrohne | Feste Lanes, geschützte Form, Optionstext | Nur Spezialschuss durch gültige Antwort |
| Rote Gefahren | Sichtbare Projektile | Bei Kollision Leben -1 oder Schild verbrauchen; kurze Unverwundbarkeit |
| Schiff | Horizontale Bewegung, Auto-Feuer | Kein Schießen nötig; normale Geschosse unabhängig vom Lernen |
| Power-ups | Durch richtiger Wortantwort ausgelöst | Befristeter Doppellaser, optional Schild; keine automatische Wortwahl |

- Keine unumgehbaren Angriffe. Bei offenen Wortfragen geringere Angriffsdichte, deutliche Geschosse, genug Ausweichraum. Normale Gefahren können weiterhin treffen, aber ein falsches Wort darf niemals einen Schaden auslösen. Schwierigkeit unabhängig vom Lernniveau konfigurierbar.
- Keine Schleife, die ohne Eingabe automatisch eine Antwort erzeugt; auch eine volle Bildschirmlaser-Attacke oder ein Boss darf keine Wortfrage lösen.
- Ein Spezialtreffer dient als visuelle Rückmeldung, Sprache wird nicht durch physische Kollision bewertet. Bei falscher Antwort kann die gewählte Drohne einen neutralen/negativen Effekt zeigen; die richtige wird markiert.
- Keine erzwungenen Lernstopps, kein Zeitdruck auf eine einzelne Wortfrage. Missionstimer ist Spielparameter; ignorierte/bei Ende offene Frage ist unbeantwortet, nicht falsch. Bei Feedback mit letzter Mission endet die Aktion, die Korrektur bleibt im Ergebnis verfügbar.
- Levelziele: zunächst Überleben/Punkte, später Wellen/Bossgegner. Ein Boss ist ohne Lernbonus besiegbar; richtig beantwortete Wörter können Alternativangriffe/Schutz freischalten. Keine Pflichtlernbarriere.
- Replay darf neue Gegner-/Wortreihenfolge haben. Neustart setzt Aktion/Power-ups/temporäre Fragen sauber zurück, bestätigte langfristige Lernhistorie bleibt.

## 5. Lernsystem
### Gemeinsame Datenbasis
Das Learning-Backend liefert Word Invaders die 410 aktiven Schulvokabeln und verwaltet Profile, Antworten, Lern-XP und den Elternbereich. Word Invaders greift über seinen Worker und ein Service Binding auf die Lern-API zu. Fällt die Wortliste aus, bleiben zwölf Beispielwörter für Gastspiele nutzbar.

Der Wortschlüssel ist das englische Wort in Kleinschreibung. Der Katalog enthält Übersetzungen, Bedeutungsvarianten, Units und eine Versionsmarke. Varianten derselben Bedeutung sollen bei der Fragenerzeugung nicht als falsche Optionen erscheinen.

### Bewertung
Die folgende Tabelle dokumentiert den historischen Entwurf. Die Spielwirkung einer Wortkollision steht unter [Aktuelle HTML-Demo](#aktuelle-html-demo).

| Ereignis | Gemeinsame Lern-XP | Action-Auswirkung |
|---|---:|---|
| Richtige Auswahl (ein Versuch) | bis 10 nach Tagesregel | Bonuswaffe auch ohne XP |
| Falsche Auswahl | 0 | Kein Verlust von Leben/Spielpunkten; Korrektur |
| Richtige freie Worteingabe (später) | nach gemeinsamer Regel (derzeit Üben bis 10) | Lernmodus, keine Pflicht |
| Falsche freie Worteingabe | 0 | Richtige Schreibweise zeigen |
| Nicht beantwortet / Mission endet / Pause | 0 | Keine Fehlerbuchung |
| Normaler Gegner zerstört | 0 | Action-Score |
| Wiederholtes Event/Mehrfachtap | 0 zusätzlich | Idempotent |

Aktuell vergibt Walldorf 10 XP fürs Üben (kind=practice), 30 XP für Abenteuer-Wortfragen (kind=word), jeweils höchstens einmal pro Wort, Art und Tag. Der erste Versuch des Tages verbraucht die XP-Berechtigung dieser Art auch bei einem Fehler. Word Invaders zählt als Üben; Wechsel zwischen Spielen, Wiederholungen und Neustarts setzen die Berechtigung nicht zurück. Die frühere Idee 20 XP fürs Schreiben ist zurückgestellt; eine andere Bewertung benötigt gemeinsame Freigabe. Der Action-Bonus bleibt unabhängig von der Lern-XP-Berechtigung. Schreibbewertung und Varianten müssen nach gemeinsamer freigegebener Regel bewertet werden, keine unscharfe KI. Lern-XP nur gemeinsam serverseitig bestätigt; Offline-Anzeige ausstehend, keine doppelten Summen.

### Wortplanung und Wiederholung
- Kandidaten aus aktiver Unit/gewähltem Bestand. Priorität auf fällige, unsichere, falsch beantwortete und dann neue Wörter; zufällige Reihenfolge innerhalb einer Priorität.
- Eine richtige und zwei verschiedene plausible falsche Optionen; keine doppelten Optionen oder ebenfalls richtigen Varianten. Bei nicht ausreichend sicheren Optionen anderes Wort wählen.
- Stabile Frage-ID und Wortschlüssel; jeder Versuch genau einmal. Falsche Antworten nach mindestens zwei anderen beantworteten Fragen erneut anbieten, falls möglich, sonst nächste Mission/Übungsrunde.
- Gemeinsamer Walldorf-Lernkasten, keine eigenen Schwellen: aktuell Box 1–5, Anzeige neu/falsch/richtig/sicher und Fälligkeiten nach 0/1/3/8/30 Tagen für Box 1–5. Falsche Antwort setzt auf Box 1; frühe richtige Wiederholung vor Fälligkeit erhöht die Box nicht. Identische Berechnung über sämtliche Antworten beider Spiele. Änderungen nur gemeinsam freigeben.
- Auswahlmodus und freie Eingabe getrennt auswerten. Kurz üben (5 Wörter), freies Üben (Unit auswählen), Arcade-Modus. Kein doppeltes Item in einer Kurzrunde; Wiederholung erst später.
- Report: beantwortet, korrekt, falsch, Lern-XP (bestätigt/ausstehend), fällige/unsichere Wörter. Wörterbuch, Lernfortschritt und freies Training als separate Funktionen.

## 6. Progression und Modi
Der aktuelle Einzelspieler-Prototyp ist ein Endlos-Shooter. Kampagne, Challenges und zusätzliche Modi bleiben spätere Ausbauideen.
- Kampagne: Erde, Asteroidenraum, Alien-Galaxie, Mutterschiff als eigene Themen; Originaldesigns. Boss-/Wellenlogik später.
- Survival, Challenge, Koop, kompetitiver Multiplayer, Tagesaufgabe, Ranglisten: spätere Ausbaustufen, nicht versteckt in Release 1.
- Schwierigkeitsgrade beeinflussen Gegnerzahl/-geschwindigkeit/Attacken, nicht Wortkenntnisse. Kein höherer XP-Ertrag nur durch schnelle Reaktion; Eltern/Spieler wählen in getrennten Einstellungen Lern-Unit und Action-Level.
- Kosmetik, Punkte und Waffen nur als spielerische Belohnungen. Keine Lootboxen, Echtgeldkäufe oder Pay-to-Learn.

## 7. Profile, Datenschutz und Eltern
In Word Invaders erscheint die freigegebene Profilauswahl am normalen Spiel-Link. Nach Eingabe der Spiel-PIN bestimmt die Sitzung, zu welchem Profil Antworten gehören. Der zentrale Elternbereich hat einen eigenen Zugang und zeigt nur die zugeordneten Profile. Eltern können deren Spiel-PIN ändern. Lernreset, Profillöschung und eine spätere Verknüpfung mit Walldorf bleiben offen. Spielpunkte werden getrennt vom Lernfortschritt geführt.

## 8. Referenz und offene Entscheidungen
Version 3 zeigt: 60 Sekunden, drei Leben, 10 Startwörter aus zwölf, Wiederholung, lokal 10 XP je richtiger Antwort (ohne Tagesgrenze; nicht maßgeblich für die spätere Synchronisierung), 25 Punkte pro normalem Gegner, 8 s Doppellaser, Schild nach jeder dritten richtigen Auswahl. Das sind historische Referenzwerte. Die aktuelle Demo verwendet die Regeln aus dem Abschnitt oben.
Offen: tatsächlicher iPhone-Gerätetest und Einhand-Ergonomie, gemeinsame fachliche Freigabe eventuell geänderter Lernregeln, Endbalance, Prüfung des gemeinsamen Walldorf-Wortbestands und API-Freigabe, endgültige Grafik/Sound, Querformat, Profile/Offline-Sync-Freigabe, Namens-/Rechteprüfung. Änderungen erst in den dafür vorgesehenen Schritten, keine Engine im Grundlagenauftrag.
