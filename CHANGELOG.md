# Changelog

**Produktivstand (28.12.2026):** Word Invaders Web `7f41bdbb`, 100 % Ready, main `98df521` (PR #27); Learning-Backend LB11 `4ffd836f`; Elternportal LB6 `fe64b8dc`. Kein authentisierter Live-Profiltest oder nativer iOS-Test. Die LB12-Arbeitsbranches sind nicht veröffentlicht.

**LB12-App – Elternbereich im Spielmenü (implementiert, ungeprüft):** Menübutton auch bei Pause/Spielende, lokale schließbare Übersicht ohne zusätzliche Elternanmeldung. Gast: nur eigene aktuelle Übungsrunde; vorhandene Spielsession: ausschließlich bestätigte Lernwerte des aktuellen Profils, Lernkästen/Fälligkeiten, lokal freigeschaltete Wörter und Paketstatus; kein Abruf fremder Profile. Vollständiges Elternportal mit personenbezogenen Profil-/Verwaltungsfunktionen bleibt geschützt (Link). Keine neue API, keine PIN-/Sitzungsabschwächung, keine D1, kein Test oder Deployment. Gemini übernimmt Integration in native App und Build/Abnahme; Link zum geschützten Portal bei Bedarf im externen Browser öffnen. Keine iOS-/Codemagic-Dateien verändert.


**LB12.1 – Arbeitsstand (nicht getestet, nicht veröffentlicht):** Persönlicher Spiel-Link aus dem Elternbereich mit `#profil=<Name>` (URL-kodiert), ohne PIN oder Sitzung. Die lokale Profilauswahl ergänzt statt ersetzt bisherige Namen; Server-Vorgaben überschreiben den Link nicht. Anmeldung weiterhin mit Spiel-PIN. Bereits angemeldete Kinder wechseln über Abmelden. Native Übergabe an Gemini nach Freigabe. Keine öffentlichen Profillisten.


**28.12.2026 · LB11 – Word Invaders (Web produktiv, authentisierte Live-/native Abnahme ausstehend):** Die zentrale D1 enthält bereits 3.000 Vokabeln, 77 Lernpakete und 2.107 Wortbeziehungen. Der authentisierte `/api/catalog`-Proxy liefert freigeschaltete Wörter und Paketfortschritt; Client bindet Cache an Profil-ID und Reset-Generation. Automatische serverseitige Freischaltung nach 70 % zweifach richtig an getrennten Bestätigungstagen. Aktives Lernpaket wird bei Fragen priorisiert; bekannte Bedeutungsüberschneidungen und Wortbeziehungen werden nicht als falsche Optionen verwendet; verwandte offene Wörter können nach Fehlern als reguläre Wiederholungsfragen folgen. Bestehende Spielpunkte und Lern-XP-Regeln bleiben unverändert. Gast/alte API behält 410 Wörter bzw. Beispielwörter. Offline ohne zuvor verifizierte Sitzung startet nur öffentliches Gastlernen. Keine neue D1-Migration. LB10 = spätere gemeinsame Integrationsabnahme ohne Migration alter Demo-Daten. Walldorf bleibt außen vor. Keine iOS-Tests, Signierung oder TestFlight durch Codex; Gemini erhält die Code-Übergabe.


**Aktueller Stand (28.12.2026):** Verbindliche Schreibweise: **Word Invaders – Battle for English**. App Store Connect (persönliches Team) gespeichert: Name „Word Invaders“, Untertitel „Battle for English“, Apple-ID 6852725085. Kein TestFlight-Upload. Technische Kennungen, Bundle-ID, API-Pfade und Repo-URL bleiben unverändert.

**Historischer LB6-Produktivstand vor LB11:** Cloudflare am 28.12.2026: `learning-backend` Version `b689d1a0` (LB6 0762f8b), `learning-elternbereich` `fe64b8dc` (LB6 0762f8b) und `word-invaders-battle-for-english` `a190d4e4` (LB6 API 74632d5 auf V25 ed9ca6a), jeweils 100 % Ready. Der bereits veröffentlichte Sync-API-Code aus `69a0e29` ist inhaltlich identisch mit dem iOS-Branch und wird nun ebenfalls in main/V26 gesichert, damit spätere Web-Builds ihn nicht zurücksetzen. Keine Änderungen an D1, Bindings oder Walldorf. Codemagic 28/28 und isolierter Rückfall-/API-Test bestanden (historische Nachweise). Native End-to-End-Abnahme nach Neustart fehlt: bisheriger LB6-Simulatorlauf endete mit HTTP 401 beim lokalen Testcookie; abgesicherter Schlüsselbund-SessionStore aus `a7bd1e48` liegt bereits in PR #23. Kein neuer Test, kein Simulator, kein TestFlight. Nächste Abnahme nach gesonderter Freigabe: Anmeldung, Offline-Antworten, Neustart ohne erneute Anmeldung, einmalige XP-Buchung und Reset-Schutz.

Hier stehen die veröffentlichten HTML-Demos, die Entscheidungen zwischen den Versionen und das jeweils geprüfte Verhalten. Bei jeder neuen Demo ergänzen wir oben, was besprochen, ausprobiert und umgesetzt wurde. Vorschläge ohne Umsetzung halten wir als solche fest.

[Spielbare Demo auf Cloudflare](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/) · [Aktuelle HTML-Datei](demo/index.html) · [Archiv](reference/archive/)

## Demo_V25 · Andocken und Wortfeld

- Der Ring leuchtet bei Annäherung sanft auf und zieht sich beim Kontakt in 120 Millisekunden zusammen.
- Die Kapselbreite richtet sich nach dem dunklen Wortfeld. Lange Wörter werden bei Bedarf proportional verkleinert.
- Christoph hat die Veröffentlichung ohne Testlauf freigegeben.

## Demo_V24 · Funk zurückgestellt

- Funksprüche sind deaktiviert. Der Warnfunk bleibt im Code und ist als künftige Spielidee dokumentiert.

## Demo_V23 · Profilauswahl und Warnfunk

- Die freigegebenen Vornamen stehen direkt am normalen Spiel-Link zur Auswahl.
- Der Funkspruch kündigt einen angreifenden Jäger von rechts an. Die richtig übersetzte Warnung zeigt die Angriffsseite. Der Schutzkorridor entfällt.

## Demo_V22 · Endloswelt und Funk

- Neue Wortkapsel mit gut lesbarem Wortfeld und einem Andockring, der der Trefferfläche entspricht. Vorbeigeflogene Kapseln werden schneller abgelöst.
- Eine falsche Kapsel pausiert den Flug für eine Multiple-Choice-Korrektur ohne zusätzliche Lern-XP. Das gesuchte Wort kommt nach zwei weiteren Antworten wieder.
- Der Endlosflug wechselt fließend zwischen Sternorbit und Trümmerfeld. Ein gesprochener und lesbarer Funkspruch führt bei richtiger Übersetzung zu einer vorübergehend sicheren Passage links am Wrack.
- Die Rundenauswertung zeigt Spielpunkte und Lern-XP dieser Runde separat.
- Kurzer Browser-Test in iPhone-Emulation: Grafiken, Andocken, Vorbeifliegen, Wortkorrektur, Funkspruch, Schutzpassage und Rundenergebnis geprüft. Ein Test auf einem echten iPhone steht aus.

## Demo_V21 · Profilauswahl

- Ein persönlicher Link richtet die Profilauswahl auf dem Gerät ein. Danach auf den eigenen Namen tippen und die PIN eingeben.

## Demo_V20 · Lernstand

- Mit Spielernamen und vierstelliger PIN anmelden. Antworten und bestätigte Lern-XP werden im Learning-Backend gespeichert und beim nächsten Start geladen.
- Als Gast bleibt das Spiel sofort spielbar. Die Spielpunkte und Boni werden weiterhin im Spiel berechnet.

## Demo_V19 · Wortliste

- Lädt Schulvokabeln über den eigenen Worker und die Wortlisten-API des Learning-Backends. Bei Ausfall oder fehlendem Service Binding startet das Spiel mit den Beispielwörtern.
- Aus der Wortliste entstehen Fragen mit einer richtigen und zwei unterschiedlichen falschen Optionen. Wörter mit übereinstimmenden deutschen Bedeutungen dienen nicht als falsche Optionen.
- Kurzer Browser-Test mit erfundenem Katalog und mit fehlendem Service Binding. In beiden Fällen ließ sich eine Runde starten.
- LB7 lokal geprüft: Beide Worker waren über ein Service Binding verbunden. Die isolierte D1 lieferte sechs synthetische Wörter und der Browser startete mit einer Frage aus diesem Katalog.

## Demo_V18

[HTML-Quelldatei](demo/index.html)

- Flankenjäger kommen versetzt von den Seiten, damit das Auto-Feuer in der Mitte nicht die ganze Welle abfängt.
- Eine Linie kündigt den ersten gezielten Schuss des Flankenjägers an. Nach der Vorwarnung fliegt der Schuss in die festgelegte Richtung. Treffer oder die Druckwelle können den Jäger vorher abfangen.
- Die Obergrenze von acht Gegnern und die Wortboni bleiben gleich.
- Im Browser von Hand gestartet und angespielt.

## Demo_V17

[HTML-Quelldatei](reference/archive/Demo_V17.html)

- Gegnerdichte zwischen V15 und V16 abgestimmt. Maximal acht Gegner gleichzeitig. Einzelgegner wechseln mit Paaren und gelegentlichen Dreierformationen. Nach größeren Gruppen folgt eine längere Einflugpause. Geschwindigkeit, Flugbahnen und Wortboni bleiben gleich.
- Kurzer mobiler Browser-Test: 32 Einflüge in 40 simulierten Spielsekunden, gegenüber 17 bei V15 und 47 bei V16. Spielgefühl und Schwierigkeit auf dem iPhone sind gesondert zu beurteilen.
- Orientierung für die Rhythmik: [Valves Vortrag über Aufbau, Höhepunkte und Ruhephasen](https://steamcdn-a.akamaihd.net/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf) und [Johan Steens Shoot-'em-up-Entwicklungsbericht über feste Spawnpunkte und Wege](https://blog.bitbebop.com/game-devlog-02-spawning-points-movements/). Die Zahlen sind unsere eigenen Testwerte.

## Demo_V16

[HTML-Quelldatei](reference/archive/Demo_V16.html)

- Mehr Gegner durch klassische Zweierwellen und versetzte Dreierformationen auf fünf Anflugbahnen. Die Gegner fliegen schneller ein, die Obergrenze steigt von sechs auf zwölf.
- Der Einflug wahrt Abstand auf derselben Bahn und berücksichtigt die sichtbare Wortkapsel. Wortboni und Steuerung bleiben gleich.
- Kurzer mobiler Browser-Test: Spielstart und Gegnerabstände in 40 simulierten Spielsekunden geprüft.

## Demo_V15

[HTML-Quelldatei](reference/archive/Demo_V15.html)

- Einzelne Gegner fliegen in drei abwechselnden Bahnen ein. Eine Bahn bleibt gesperrt, solange der vorherige Gegner noch in der Einflugzone ist. Wenn keine Bahn frei ist, wartet der nächste Gegner.
- Gelegentliche Zweierformationen kommen gleichzeitig auf den äußeren Bahnen. Die Wortbahn bleibt frei. Alle Gegner haben dieselbe Grundgeschwindigkeit und driften weniger seitlich.
- Kurzer mobiler Browser-Test: Spielstart und Abstand der Gegner über 40 simulierte Spielsekunden geprüft.

## Demo_V14

[HTML-Quelldatei](reference/archive/Demo_V14.html)

- Die Druckwelle räumt bei jedem richtigen Wort Gegner und Schüsse ab. Danach wird aus den verfügbaren Boni gezogen: +1 Leben, sechs Sekunden Doppellaser oder ein Schild für einen Treffer. Aktive Boni werden nicht erneut vergeben. Bei fünf Leben entfällt Heilung. Sind alle drei gesperrt, bleibt es bei der Druckwelle und den üblichen Punkten.
- Drei Startleben, maximal fünf. Bonusleben erscheinen in Türkis.
- Gemalter Kapselrahmen passt sich der Wortbreite an. Nur der kleine sichtbare Andockpunkt zählt. Beim richtigen Einsammeln gehen die Rahmenhälften auseinander und der Kern fliegt zum Schiff.
- Gelegentlich erscheinen zwei Gegner paarweise außerhalb der Wortbahn.
- Startfehler behoben: Die Darstellung greift auf die Wortkapsel-Grafiken aus der Phaser-Szene zu. Kurz im mobilen Browser geprüft: Start per Button, sichtbare Kapsel, Druckwelle und Bonusvergabe inklusive Fünf-Leben-Grenze.

## Demo_V13 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V13.html)

- Unterbau von eigenem Canvas-Code auf Phaser 4.3.0 (WebGL) umgestellt, auf Nutzerentscheidung. Spielregeln, Werte, Grafiken, Wörter und Steuerung sind unverändert.
- Phaser liegt als Datei unter `demo/vendor/` (MIT-Lizenz liegt bei), kein externer Dienst.
- Geprüft: kurzer Starttest in Headless Chromium gegen den Build, Spiel läuft, Pause geht, keine Skriptfehler. Kein echtes iPhone.
- Bis zur Entscheidung bleibt Demo_V12 auf der festen Adresse.

## Demo_V12 · 26.12.2026 · Live

[HTML-Quelldatei](reference/archive/Demo_V12.html)

- Neue Gegner in drei Gruppen, alle mit denselben Regeln: Standard (Stachel, Bollwerk, Vanguard MK4, Shadow Raven, Apex Hunter, Crimson Reaper), Elite (Thunderbolt Gunship, Solaris EX-9, Phoenix PH-3), Boss (Titan Siege, Drake Sentinel, Goliath Dreadnought). Elite und Boss sind größer und haben eine passende Trefferfläche.
- Nicht eingebaut: die 20 Tafel-Schiffe aus Star Wars und Star Trek (fremde Rechte, AGENTS.md).
- Geprüft in Headless Chromium (iPhone-14-Profil, simulierter Touch) gegen den Build: alle drei Gruppen geladen und angezeigt, Steuerung und Treffer funktionieren. Kein echtes iPhone.

## Demo_V11 · 26.12.2026

[Aktuelle HTML-Quelldatei](reference/archive/Demo_V11.html) · [Grafikbibliothek](ASSETS.md)

- Spielerschiff auf dem Startbildschirm wählbar: Scout (Standard) oder Kanonenboot. Beide spielen sich gleich.
- Die Gegner Stachel und Bollwerk wechseln sich ab, mit den bisherigen Gegnerregeln.
- Triebwerke, Schadensmarkierungen und Doppellaser-Kanonen sind an die neuen Rümpfe angepasst. Die Schiffe werden etwas größer gezeichnet (46 bzw. 44 statt 42 Einheiten).
- Getestet in Headless Chromium 159.0.8154.112 (Playwright, iPhone-14-Profil, simulierter Touch): beide Spielerschiffe wählbar, beide Gegner erscheinen, freie Steuerung und Wortbonus mit Doppellaser funktionieren, keine Ladefehler; die archivierte V10 findet ihre Grafiken. Kein echtes iPhone und kein Safari.
- Cloudflare-Vorschau über Workers Builds erstellt; Seite und alle vier PNGs laden dort. Mit dem Merge live. Ab jetzt Entwicklungsmodus: Merge nach kurzem Test geht direkt live.

## Demo_V10 · 26.12.2026

Die Arbeitsregeln und Planungsdateien unterscheiden jetzt zwischen der aktuellen HTML-Demo und den historischen V3-Mechaniken. Die vier zusätzlichen Raumschiffe stehen in der [Grafikbibliothek](ASSETS.md) als Auswahl für die nächste Demo.

[HTML-Quelldatei](reference/archive/Demo_V10.html)

- **Endlosflug.** Das 60-Sekunden-Limit stammte aus dem ursprünglichen Missionsprototyp. Die Demo zeigt jetzt Spielpunkte, Leben und Lern-XP. Die Runde endet, sobald alle Leben verloren sind.
- Der Doppellaser bleibt ein Bonus mit sechs Sekunden Laufzeit. Wortboni und Gegner erscheinen weiter, solange die Runde läuft.
- Kurz im mobilen Browser geprüft: Nach 125 simulierten Spielsekunden läuft die Runde weiter. Sie endet erst beim letzten verlorenen Leben.

## Demo_V9 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V9.html) · [Grafikbibliothek](ASSETS.md)

### Besprochen

Die einfachen SVG-Schiffe wirkten zu schematisch. Ein gemalter Entwurf mit metallischen Oberflächen und strenger Draufsicht gab die neue Richtung vor. Schäden, Triebwerke und Zusatzwaffen sollen getrennt animierbar sein. Das Spiel bleibt 2D. Tiefe entsteht durch Darstellung, Licht und Bewegung. Phaser bleibt die geplante Open-Source-Option für einen späteren Engine-Build.

### Enthalten

- Zwei freigestellte, gemalte Schiffe als transparente PNGs. Das eigene Schiff kippt beim Lenken leicht. Die Triebwerke pulsieren und der Sternenhintergrund enthält unterschiedlich schnelle Ebenen.
- Trefferblitz und sichtbare Schadensstufen am eigenen Schiff. Bei zwei Leben ist der Rumpf beschädigt. Bei einem Leben kommen eine größere dunkle Schadensfläche und Funken hinzu.
- Ein richtiges Wort bringt weiterhin 50 Punkte und 10 Lern-XP. Eine Druckwelle zeigt den Räum-Effekt, Gegner explodieren und ihre Schüsse verschwinden. Zusätzlich fahren für sechs Sekunden zwei Kanonen für den Doppellaser aus. Gegner setzen nach dem Bonus weiterhin kurz aus.
- Freie Touch-Steuerung, eine Wortkapsel zur Zeit und Trefferschaden bei falschen Wörtern bleiben Teil der HTML-Demo.

Kurzer Browser-Test mit simulierter Touch-Steuerung im iPhone-14-Format: beide PNG-Sprites geladen, Druckwelle und Doppellaser nach richtigem Wort sichtbar, Lebensverlust und sichtbarer Schaden nach einem falschen Wort.

## Demo_V8 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V8.html)

### Repo-Struktur

Die aktuelle HTML-Demo liegt unter `demo/index.html`. Frühere Fassungen und die Referenztests liegen in `reference/archive/`. Die öffentliche Spieladresse bleibt gleich.

### Besprochen

Das freie Fliegen funktioniert grundsätzlich besser. Wenn sich Gegner um das Wort sammeln, verdeckt die Wortanzeige einen Teil des Gefechts und die Anflugbahn wird eng. Wörter sollen in freien Lücken erscheinen. Ein richtig eingesammeltes Wort soll alle sichtbaren Gegner zerstören, damit der Bonus direkt Luft verschafft.

### Enthalten

- Die Wortkapsel ist kleiner und durchscheinend. Die Demo sucht beim Einflug eine möglichst freie Bahn und wartet kurz, wenn sie keine findet. Neue Gegner kommen nach Möglichkeit außerhalb der Wortbahn ins Feld.
- Ein richtiges Wort bringt weiterhin 50 Spielpunkte und 10 Lern-XP. Zusätzlich zerstört es alle Gegner im Bild und räumt ihre Schüsse ab. Neue Gegner setzen etwa eine Sekunde aus.
- Ein falsches Wort verursacht weiterhin einen Treffer und zeigt die richtige Übersetzung.

Kurzer Browser-Test mit simulierter Touch-Steuerung im iPhone-14-Format: Beim Einsammeln eines richtigen Worts verschwinden die sichtbaren Gegner, der Bonus zählt einmal und ein falsches Wort kostet weiterhin ein Leben.

## Demo_V7 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V7.html)

### Besprochen

Das Schildschiff war als Idee interessant, machte in der Demo aber keinen Spaß. Der Schieber band die Bewegung an den unteren Rand. Gewünscht ist freies Fliegen in einem größeren Spielfeld im iPhone-14-Format. Übersetzungen werden zu Boni, die auf dem Flugweg liegen. Nach der Idee mit mehreren Wörtern wurde eine einzelne sichtbare Übersetzung vereinbart. So bleiben Flugweg und Ausweichmöglichkeiten klarer.

### Enthalten

- Ziehen im Spielfeld bewegt das Schiff frei in beide Richtungen. Der Finger kann überall ansetzen. Das Schiff fliegt relativ zur Fingerbewegung, und das Auto-Feuer läuft weiter. Am Rechner steuern auch die Pfeiltasten.
- Das Spielfeld nutzt die verfügbare Höhe. Oben bleiben das gesuchte deutsche Wort und die Spielanzeigen. Gegner und Wortbonus können gleichzeitig erscheinen.
- Jeweils ein englisches Wort treibt durch das Spielfeld. Das richtige Wort gibt beim Einsammeln 50 Spielpunkte und 10 Lern-XP. Danach erscheint das nächste deutsche Wort.
- Berühren eines falschen Wortes löst einen Treffer aus und zeigt die richtige Übersetzung. Das gesuchte Wort bleibt stehen. Ein Wort darf vorbeifliegen. Danach erscheint die nächste Option zur selben Frage.

Kurzer Browser-Test mit simulierter Touch-Steuerung im iPhone-14-Format: vertikale und horizontale Bewegung, ein sichtbares Wort, Punkte für einen richtigen Kontakt und Lebensverlust für einen falschen Kontakt.

## Demo_V6 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V6.html) · [Implementierung](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/a496471f1469dcbb704c66e83eed15a27ed8689e)

### Besprochen

Die bisherigen Varianten beantworteten dieselbe Wortfrage durch Antippen oder mehrere Treffer. Fünf Treffer können sich wie Wartezeit anfühlen, wenn man die Übersetzung schon kennt. Ein kurzer Wortdialog zwischen Wellen, der einen Doppellaser für die nächste Welle freischaltet, wurde vorgeschlagen. Die Vokabel soll direkt Teil des laufenden Kampfes sein. Daraus entstand das Schildschiff, bei dem das Wort die angreifbare Stelle bestimmt.

### Enthalten

- In der Wortwelle erscheint ein Schildschiff mit drei beschrifteten Generatoren. Die Generatoren kommen von links, oben und rechts. Normale Gegner bleiben auf die Gegnerwellen beschränkt.
- Das eigene Schiff feuert automatisch. **Ein Treffer auf den Generator mit der richtigen Übersetzung öffnet den Schild.** Die übrigen Generatoren fliegen seitlich ab. Ein weiterer Treffer auf die freiliegende Mitte zerstört das Schiff und bringt 75 Spielpunkte.
- Ein falscher Treffer lässt den Schild oben und zeigt die richtige Übersetzung. Derselbe Kampf geht weiter. Wer den Schild nach der Hilfestellung öffnet, erhält dafür keine Lern-XP. Das Wort wird später erneut gefragt.
- Eine richtige Antwort im ersten Versuch bringt 10 Lern-XP und den Doppellaser. Jede dritte solche Antwort gibt zusätzlich einen Spielerschild.
- Erreichen die Generatoren die untere Grenze, feuert das Schildschiff einen Laser. Ohne vorherigen Antwortversuch zählt die Frage als unbeantwortet. Das Wort kommt später wieder. Der Laser kann ein Leben kosten. Ein aktiver Spielerschild oder die kurze Unverwundbarkeit nach einem Treffer schützt davor.
- Nach dem Abschuss des Schildschiffs folgt eine Gegnerwelle, danach die nächste Wortwelle. Die Demo läuft als lokale Einzelspieler-Mission mit 60 Sekunden, drei Startleben und Beispielvokabeln.

Kurzprüfung im mobilen Chrome-Browser mit simuliertem Touch: Ein Generatortreffer öffnet den Schild, der Schuss in die Mitte zerstört das Schiff. Cloudflare lieferte anschließend dieselbe HTML-Datei aus. Eine Abnahme auf einem echten iPhone ist noch offen.

## Demo_V5 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V5.html)

- Die gleichzeitig sichtbaren normalen Gegner in Demo_V4 konnten Schüsse abfangen. Deshalb wurden Gegner- und Wortwellen getrennt. Je ein Wortschiff fliegt von links, oben und rechts ein. Erst in der Formation beginnt die Antwortzeit. Während der Wortwelle gibt es keine normalen Gegner im Spielfeld.
- Fünf Treffer zählten weiterhin als Antwort. Bei einer richtigen Antwort wichen die anderen Schiffe seitlich aus. Danach schloss sich eine normale Gegnerwelle an.
- Pädagogische Entscheidung: Die Demo übt Wiedererkennen und Abruf. Rückmeldung und spätere Wiederholung unterstützen das Lernen. Zielen und fünf Treffer sind Anforderungen des Spiels. Ein Zeitablauf wurde als unbeantwortet gewertet, das Wort später erneut vorgelegt. Der Laser blieb als Folge im Spiel bestehen.
- Kurz im mobilen Browser geprüft: Einflug, fünf Treffer über die Steuerung und Übergang zur Gegnerwelle.

## Demo_V4 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V4.html)

- Wechsel vom Antippen zum Abschießen. Bei einer senkrechten Anordnung hätte das untere Schiff die anderen beiden abgeschirmt. Deshalb starteten drei Übersetzungen nebeneinander mit jeweils freier Schussbahn und sanken langsam ab.
- Die Antwort zählte beim fünften Treffer. Nach einem richtigen Abschuss flogen die beiden falschen Optionen seitlich weg. Die nächste Gruppe rückte von oben nach. Normale Gegner und Wortschiffe konnten gleichzeitig im Spielfeld sein.
- Beim Erreichen der unteren Grenze feuerte die ganze ungelöste Wortgruppe einen Laser. Der Treffer kostete üblicherweise ein Leben. Schild und kurze Unverwundbarkeit konnten es schützen.
- Browser-Test mit simulierter Touch-Steuerung. Danach vereinbart: vorerst bei der HTML-Demo bleiben, Änderungen sehr kurz im Browser testen und den größeren Engine-Aufbau zurückstellen.

## Demo_V3 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V3.html)

- Die nebeneinander angeordneten Wortschiffe in Demo_V2 verlangten beim Antippen teilweise ein Überkreuzgreifen. Drei Wortschiffe wurden links untereinander angeordnet. Der linke Daumen konnte auswählen, während der rechte am Steuerschieber blieb.
- Die Antworten blieben direkt auf den Raumschiffen antippbar. Die Trefferflächen und gleichzeitiges Steuern wurden im mobilen Browser bei 320 und 390 Pixeln Breite geprüft.

## Demo_V2 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V2.html)

- Die Frage wanderte über das Spielfeld. Die drei Übersetzungen standen auf nebeneinanderliegenden Wortschiffen. Die Antwort wurde direkt am Schiff angetippt.
- Multitouch blieb verfügbar. Diese Version wurde als damalige Live-Demo auf dem vorhandenen Cloudflare-Worker vorgefunden.
- Für Cloudflare vereinbart: Die bisherige Spieladresse bleibt bestehen und liefert jeweils die neueste Demo aus.

## Demo_V1 · 26.12.2026

[HTML-Quelldatei](reference/archive/Demo_V1.html)

- Die archivierte V3 verlangte, den Steuerfinger vor dem Antippen einer Antwort anzuheben. Demo_V1 trennte beide Berührungen. Steuern und Antippen mit zwei Fingern wurden gleichzeitig möglich. Einhandbedienung blieb verfügbar. Ein Wischen vom Schieber auf eine Antwort löste keine Auswahl aus.
- Vorher besprochen: Eine unbeantwortete Frage soll nach Ablauf einen Laser auslösen. Eine Verlangsamung des Gefechts während der Frage wurde wegen des Spielflusses verworfen. Demo_V1 setzte zunächst Multitouch um. Der Laser bei Zeitablauf kam in Demo_V4 hinzu.
- 20 simulierte Tests und ein Chrome-Test mit zwei Touchpunkten. Für iPhone-Tests wurde anschließend der vorhandene Cloudflare-Worker genutzt.

## Grundlagen und archivierte Prototypen · 26.12.2026

[Archivierte V1–V3](reference/archive/README.md) · [Spielkonzept](docs/SPIELKONZEPT.md) · [Roadmap](docs/ROADMAP.md)

- Eigenständiges Englisch-Lernspiel für 11- bis 14-Jährige, mit iPhone/Safari als Hauptplattform und Laptop-Unterstützung. Die ursprüngliche V1 feuerte nur bei gehaltenem Finger. In der ursprünglichen V2 konnten Spurwechsel versehentlich als Wortantwort wirken. Die archivierte V3 trennte Auto-Feuer und bewusste Wortauswahl. Diese Archivversionen stammen aus der Zeit vor den Dateien `Demo_V1` bis `Demo_V6`.
- Lern- und Spielpunkte wurden getrennt. Bei falscher Übersetzung erscheint die Lösung, und das Wort wird später erneut vorgelegt. Die V3-Referenz gab Bonuswaffen für richtige Antworten.
- Für die erste Grafikfassung besprochen: Spielerschiff, normaler Gegner, klar unterscheidbares Wortschiff und ruhiger Sternenhintergrund. Laser, Treffer und Schild lassen sich zeichnen. Titelbild, App-Icon und weitere Gegner sind Vorschläge für später.
- Die HTML-Versionen dienen als schnelle Spieltests. Die geplante Phaser-/TypeScript-Engine, der Import von 445 Schulvokabeln, Datenbank, Online-Synchronisierung und Multiplayer sind weitere Ausbauschritte.
