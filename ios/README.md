# Word Invaders · iPhone und TestFlight

## WI1/WI2 – 31.12.2026 (PR #31)
Sichere Wiederanmeldung und Offline-Neustart im Entwicklungsbranch: getrennte HttpOnly/Secure/SameSite=Strict-Geräte-/Kind-Cookies, im iOS-Quellcode getrennte Keychain-Einträge (ThisDeviceOnly); keine Tokens, PIN oder Kopplungscodes im JS-Speicher. Lokale, profil-/generations-/versionsgebundene Aufgaben und einzeln persistierte Ereignisse mit stabilen IDs; Abmeldung auch offline, Abgleich beim Reconnect, Reset-Schutz, keine lokalen Lern-XP. Maximal 24 h Offline-Fortsetzung der zuletzt online bestätigten Sitzung auf einem vertrauenswürdigen Gerät; kein neuer Offline-Login, keine neue Wortreservierung. Statische öffentliche Web-Assets offline via Service Worker (Cache-Version aus Build-Inhalt, API nie gecacht).
**Entwicklungsstand, nicht live:** [Details, Tests und Freigabegates](../docs/DRAFT13-INTEGRATION.md). iOS-Keychain-Quellcode nicht kompiliert; TestFlight/Simulator bei Gemini. Historische v1-Angaben unten gelten nur für Altversionen.


**Aktueller Stand (28.12.2026):** Verbindliche Schreibweise: **Word Invaders – Battle for English**. App Store Connect (persönliches Team) gespeichert: Name „Word Invaders“, Untertitel „Battle for English“, Apple-ID 6852725085. Kein TestFlight-Upload. Technische Kennungen, Bundle-ID, API-Pfade und Repo-URL bleiben unverändert.

**LB6 produktiv bestätigt:** Cloudflare am 28.12.2026: `learning-backend` Version `b689d1a0` (LB6 0762f8b), `learning-elternbereich` `fe64b8dc` (LB6 0762f8b) und `word-invaders-battle-for-english` `a190d4e4` (LB6 API 74632d5 auf V25 ed9ca6a), jeweils 100 % Ready. Der bereits veröffentlichte Sync-API-Code aus `69a0e29` ist inhaltlich identisch mit dem iOS-Branch und wird nun ebenfalls in main/V26 gesichert, damit spätere Web-Builds ihn nicht zurücksetzen. Keine Änderungen an D1, Bindings oder Walldorf. Codemagic 28/28 und isolierter Rückfall-/API-Test bestanden (historische Nachweise). Native End-to-End-Abnahme nach Neustart fehlt: bisheriger LB6-Simulatorlauf endete mit HTTP 401 beim lokalen Testcookie; abgesicherter Schlüsselbund-SessionStore aus `a7bd1e48` liegt bereits in PR #23. Kein neuer Test, kein Simulator, kein TestFlight. Nächste Abnahme nach gesonderter Freigabe: Anmeldung, Offline-Antworten, Neustart ohne erneute Anmeldung, einmalige XP-Buchung und Reset-Schutz.

**Stand 28.12.2026.** [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23) baut auf [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22) auf. Christoph meldet einen zwischenzeitlichen TestFlight-Upload durch Gemini; die genaue Buildnummer ist hier nicht bestätigt. [1.0 (5.2)](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52134649557) ist der frühere nachgewiesene GitHub-Upload, nicht die aktuelle Versionsangabe. Das neueste unten beschriebene Grafikpaket wartet auf Abnahme; kein Build oder Upload durch diesen Agenten. [Übergabe](../docs/UEBERGABE.md).

## Zielbild

**Aktuell – 28.12.2026:** Neue physische Konsole ersetzt das separate CSS-Display und das Radar komplett. Siehe [Grafikbibliothek](../ASSETS.md#28122026--integrierte-konsole-gegner-vfx-und-wracks-ios) und [Abnahmeliste](../docs/ABNAHME.md#nächste-visuelle-abnahme-28122026).

**28.12.2026 · iOS-Grafikpaket „Cockpit, Explosionen und Wracks“ (PR #23):** Christophs aktuelles Gerätefeedback umgesetzt: Das schwebende Meldungspanel und das alte Radar entfallen in der iOS-Ansicht. Eine neu generierte Metallkonsole enthält eine breite, leere Glasfläche; der echte Meldungstext sitzt im Glas. Drei passgenaue horizontale Alpha-WebP-Segmente (Streben/oberer Rahmen, gerades Glas, unterer Rahmen) erlauben dynamischen Textumbruch ohne Verzerrung der Streben. 3 % Overscan, durchgehender Sockel im Home-Inset, aktualisierte seitliche Fluggrenze und nur die notwendige Höhe für Text. Die oberen Streben ragen ins transparente Sichtfeld, statt dort Platz zu reservieren. Keine separate Radar-Anzeige mehr.
- Normale Gegner: bei Abschuss und korrektem Wort-Räumeffekt fünf zufällig gewählte Haupt-Explosionstypen (einschließlich der vorhandenen Boss-Explosion), zufällige Zweitexplosion, kurzzeitiger Trefferblitz, optionaler Schockring, Rauch, bewegte Funken/Fragmente. Skalierung nach Gegnergröße, wechselnde Rotation und 0,65–1,03 s Dauer. Pool für höchstens zwölf gleichzeitige Zerstörungen; unterhalb der Wortkapsel-/Spielerschiff-Ebene. Boss-Zerstörung unverändert.
- Hintergrund: drei neue kalte, stark beschädigte Großwracks und ein Trümmercluster – aufgerissene Rümpfe, ausgeschnittene Segmente, abgetrennte Antriebe, keine Emission/Triebwerksflammen. Passive, langsam taumelnde Parallax-Objekte, gedämpft und in den Randzonen; keine Trefferfläche, keine Zielkennung. Das intakte Großkampfschiff bleibt ausschließlich dem Boss vorbehalten. Die zwölfteilige 3:50-Himmelsstrecke und ihr nahtloser Umlauf bleiben unverändert.
- Keine Änderung an Wort-/XP-/Punkte-/Trefferregeln, Backend, Web-Demo, Signierung oder Buildnummer. Keine neuen Tests, kein Build, kein Simulator, kein TestFlight-Upload durch diesen Agenten. Christoph meldet, dass Gemini zwischenzeitlich eine Version zu TestFlight hochgeladen hat; deren genaue Buildnummer ist hier nicht unabhängig bestätigt. Gemini übernimmt den nächsten Upload nach Christophs Freigabe. Dieses Grafikpaket muss noch visuell und funktional abgenommen werden.

**Technik:** Die obere Grafik ragt 14,5 % der Displaybreite in das Spielfeld; nur der Bereich ab der oberen mittleren Konsole wird reserviert. Die Glaszone ist mindestens 40 CSS-Pixel bzw. 10,5 % der Breite hoch, wächst bei Bedarf durch Inhalt. Der untere Rahmen plus zusätzlicher Sockel schützen die Home-Geste; Safe-Area-Inset nicht doppelt reservieren. Der bestehende ResizeObserver gleicht die Phaser-Feldhöhe ab. `sideInset()` berücksichtigt die neuen Streben. Es gibt keine Radar-Doppelung, da `radar-frame.png` nicht mehr in CSS gezeichnet wird. Das wurde im Code abgeglichen, nicht in der laufenden App kontrolliert. Die folgenden Prüfbefunde und früheren Grafikversionen sind historisch.

Die [freigegebene Vorschau](Artwork/flight.png) ist ein generierter Entwurf. Sie zeigt den Sternjäger mit einer durchgehenden Weltraumszene, leuchtender Wortkapsel, türkisem Andockring und schrägen Streben bis zur Radarkonsole. Das tatsächliche Spiel braucht bewegliche Schiffe, Geschosse und Wörter, dynamische Punkte, Herzen und Lern-XP sowie lesbare Menüs und Rückmeldungen. Kameraausschnitt, Dynamic Island und Home-Geste müssen auf dem jeweiligen Gerät berücksichtigt werden. Der Entwurf enthält keine verlässlichen Sicherheitsabstände.

## Verlauf und Befunde

| TestFlight | Git und Upload | Beobachtung auf Christophs iPhone |
| --- | --- | --- |
| 1.0 (1.1) | [81e48ab](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/81e48ab) · [Build](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52105349206) | Das Cockpit erschien. Hintergrund, Schiffe und Kapsel zeigten grüne Phaser-Ersatzgrafiken. Text und einfache Formen blieben sichtbar. Screenshot `IMG_3171.PNG`. |
| 1.0 (2.1) | [49d4920](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/49d4920) · [Build](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52107377996) | Die Spielgrafiken waren wieder sichtbar. Dunkle Balken, harte horizontale Kanten, fehlende Streben und die alten kleinen Schiffe und Geschosse wichen vom Konzept ab. Screenshot `IMG_3173.PNG` zeigt die alte Gestaltung. Die Buildnummer ist darin nicht sichtbar. |
| 1.0 (3.1) | [0f93c63](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/0f93c63) · [Build](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52110140395) | `IMG_3175.PNG` bestätigt 3.1 mit „Open“ im persönlichen Team. `IMG_3174.PNG` zeigt die Wortkorrektur. Oben sitzt eine breite, künstlich wirkende Abdeckung. Die dunkle rechteckige Fläche verdeckt das Spielfeld und die Streben. Unten wiederholt sich der Radarabschluss. |
| 1.0 (4.1) | [2a3264c](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/2a3264c) · [Build](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52126822533) | App Store Connect zeigte „Im Test“ für „Word Invaders Intern“. Christoph bestätigte den Start auf seinem iPhone. |

Die Bildnamen beziehen sich auf Christophs lokale Dateien. Die Bildschirmfotos liegen außerhalb des Repos. Die frühere Vermutung, Christoph habe das Update nicht installiert, war unbegründet. Der Screenshot der Wortkorrektur zeigt keinen ungestörten Flug. Wie gut das freie Spielfeld in 3.1 aussieht, bleibt offen.

**Nach 3.1** änderte Commit `5b9e468` die obere Abdeckung, die Wortkorrektur und den unteren Rand. Der Stand ist nur im PR. Es gibt dazu weder eine Sichtprüfung noch einen neuen TestFlight-Build.

## Ursachen und Grenzen

- **Bildausfall in 1.1.** Phaser lud die Spieltexturen über lokale Dateianfragen in WKWebView. Das ist die vermutete Ursache. Seit `ad3e9dd` bettet [package-game.mjs](package-game.mjs) die Bilder als Daten-URLs ein. Die Demo blockiert den Start bei fehlenden Texturen. Die wiederhergestellte Darstellung in 2.1 ist sichtbar. Ein isolierter Ursachenbeweis fehlt.
- **Gestaltung.** Die Umsetzung nutzte ein fertiges Bild als Quelle für Konsole, Streben und Sprites. Das erzeugt harte Übergänge, wenn getrennte Teile unterschiedlich skaliert oder verschoben werden. Der Hintergrund kann sich gegenüber den im Motiv enthaltenen Ausschnitten bewegen. Der Entwurf war keine Aufnahme der laufenden App.
- **Doppeltes Radar in 3.1.** Das untere Konsolenbild endete oberhalb des Home-Bereichs. Ein zusätzliches CSS-Pseudoelement zeichnete dort denselben unteren Bildausschnitt erneut. `5b9e468` entfernt die zweite Zeichnung und legt die Rückmeldung oberhalb der Home-Geste ab.
- **Korrektur und Kamera.** Die deckende Dialogfläche überlagerte das Spielfeld und die Streben. Der letzte Commit nutzt eine radiale Abdunklung und kantige Antworten. Die obere Abdeckung verwendet jetzt [canopy.png](Artwork/canopy.png). Ausrichtung, Kontrast, Textlängen und tatsächliche Abstände sind offen.
- **Qualitätssicherung.** GitHub und Apple bestätigten Archivierung, Signierung, Upload und Verarbeitung. Es gab vor den Uploads keine visuelle Prüfung der laufenden iOS-App. Der Agent hatte keinen direkten Zugriff auf Christophs iPhone. Die Screenshots von Christoph sind die bisherigen Gerätebefunde. Einzelne erfolgreiche Builds belegen weder ein funktionierendes Layout noch korrekte Spielmechanik.

## Technischer Einstieg

- [Web-Demo](../demo/index.html) mit Phaser 4 und WebGL. [Web-Build](../scripts/build.mjs) erzeugt `dist/`. [iOS-Paket](package-game.mjs) kopiert den Build nach `ios/Game/`, bettet Texturen ein und ergänzt [cockpit.css](cockpit.css) sowie [flight.js](flight.js). `ios/Game/` ist generiert.
- [SwiftUI und WKWebView](App/WordInvaders.swift) laden das lokale Spiel. Die native Ansicht übermittelt die sicheren Bildschirmabstände. [GameAPI.swift](App/GameAPI.swift) verbindet die App mit den vorhandenen Word-Invaders-Endpunkten für Wortliste, Profil, Anmeldung und Antworten. Keine Backend-Änderungen.
- [flight.js](flight.js) schneidet Scout und Standardgegner aus [flight.png](Artwork/flight.png) aus und lädt separate Alpha-PNGs für Wortkapsel, Ring, Laser und Triebwerke. [space.png](Artwork/space.png) ist der Hintergrund für den Sternorbit. [cockpit.css](cockpit.css) platziert Konsolen und Streben. Die Kamera füllt den Bildschirm, die Spiellogik benutzt den nutzbaren Bereich zwischen den Instrumenten.
- [XcodeGen-Projekt](project.yml) und [GitHub Actions](../.github/workflows/ios-testflight.yml) bauen auf einem macOS-Runner. Christoph arbeitet unter Windows ohne eigenes Mac-Gerät. Das BMW-Repo diente als Vorlage. Alle Änderungen gehören ins bestehende Word-Invaders-Repo.

## Nächster Schritt

Nach separater Freigabe die offenen Geräte- und Lernfunktionen prüfen. [Paketplan](../docs/ROADMAP.md#aktueller-ios-paketplan-vor-dem-modularen-engine-build) · [Abnahme](../docs/ABNAHME.md#ios-simulator-und-funktionsabnahme).

**Prüfumfang nach Freigabe:** Start, Flug, Pause und Wortkorrektur auf einem iPhone mit Dynamic Island und einem kleineren Display. Sichere Abstände, durchgehender Hintergrund, Radar ohne Wiederholung, sichtbare Streben, lange Wörter, Herzen, Schüsse und Andockring prüfen. Die Steuerung muss bis zu den sichtbaren Grenzen passen. Auch Übergänge ins Trümmerfeld, falsche Treffer, Wiederholung, Gastmodus, PIN-Anmeldung und gespeicherter Fortschritt sind offen. Keine produktiven Kinderprofile als Testdaten verwenden. Ein Simulator ersetzt die Geräteprüfung nicht.

## TestFlight und Zugriff

- Ausschließlich das persönliche Team **Christoph Obenauer** (`F2CT427XHH`), Bundle-ID `de.obenauer.WordInvaders`, App-ID `6852725085`. [Word Invaders Intern](https://appstoreconnect.apple.com/teams/dd53278f-ee14-4444-bef6-007ecd84f6db/apps/6852725085/testflight/groups/d33794b3-e8ca-418c-b955-f204b7725d97) hat automatische Verteilung und Christoph als internen Tester. **AUTEC ist ausgeschlossen.**
- Der Workflow verwendet die GitHub-Secrets `ASC_KEY_ID`, `ASC_ISSUER_ID` und `ASC_KEY`. Der persönliche Teamschlüssel hat Administratorrechte. Die private .p8-Datei wurde lokal heruntergeladen. Keine Schlüsselwerte, PINs oder privaten Daten in Git, Logs oder Übergaben aufnehmen.
- **Eine Änderung an `ios/submit-testflight.txt` auf `codex/ios-testflight` löst einen echten Upload aus.** Der manuelle Workflow kann ebenfalls hochladen. Beide Wege brauchen eine eigene ausdrückliche Freigabe. Die Signatur und Bundle-ID werden vor dem Export geprüft. GitHub-Status und Apples Verarbeitung getrennt kontrollieren.
- Apple meldete die SDK-Warnung 90725 für künftige Uploads. Laut Apple wird ab April 2027 das iOS-27-SDK benötigt. Build 3.1 wurde akzeptiert. Kein öffentlicher App-Store-Release.

## Simulator-Screenshots (Infrastruktur und historischer Ausgangslauf)

- [GitHub-Actions-Workflow](../.github/workflows/ios-simulator.yml): ausschließlich `workflow_dispatch` mit zusätzlicher Freigabe-Eingabe, Simulator Action und Fastlane Snapshot. Kein Push-/PR-Trigger, keine Apple-Secrets, kein Signing, kein TestFlight. Die Workflow-Datei muss vor der manuellen Nutzung auf der Standardbranch vorhanden sein; kein Merge ohne Freigabe.
- [Separates XcodeGen-Projekt](project-simulator.yml): nutzt dasselbe gepackte Spiel und dieselbe native Darstellung; eigener Simulator-Bundle-Identifier. Nur die API wird über [OfflineGameAPI](SimulatorSupport/OfflineGameAPI.swift) isoliert: Gastmodus und lokale Beispielwörter; keine produktiven Profile bzw. Lern-API-Zugriffe. Der TestFlight-Build ist unverändert.
- [Snapfile](fastlane/Snapfile) und [Screenshot-Routine](SimulatorUITests/CaptureScreenshots.swift): Fastlane 2.241.2, Helper aus dem installierten Gem. Vier feste Gast-Szenen über App-Launch-Environment, mit eingefrorener Bewegung nur im Simulator-Paket; regulärer Web-/TestFlight-Build enthält keine Fixture. Auswahl iPhone 17 Pro Max / iPhone 17, PNGs und Fastlane-Log als GitHub-Artefakt. Erfolgsfall auf dem iPhone 17 Pro Max geprüft, kleineres iPhone 17 und Fehlerpfad offen.
- [Historischer Simulator-Ausgangslauf 52113099657](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52113099657) · Basis-Commit `6636057` · iPhone 17 Pro Max. Paket, XcodeGen, Boot, Fastlane-Aufnahme und [Artefakt mit Start/Flug](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52113099657/artifacts/17977603623) erfolgreich. Der Job ist insgesamt rot, weil Simulator Action danach den bereits angehaltenen Simulator erneut herunterfahren wollte. Kein zweiter Lauf; redundanter Shutdown ist im neuen Workflow deaktiviert. Der einmalige Push-Trigger wurde entfernt; `main` bleibt unangetastet.

## Cockpit-Überarbeitung nach dem Einzellauf

**Ausgangsscreenshots:** Das Spiel startet im Gastmodus und die Wortkapsel, Schüsse, Spielerschiff, Zahlen und Herzen sind sichtbar. Das Radar ist nur einmal vorhanden. Oben entstand jedoch weiterhin ein breiter dunkler Kamerastreifen mit hartem Übergang zum Header. Um das Radar und die Streben herum ist der horizontale Übergang der getrennten Bildausschnitte sichtbar. Kapsel-Etikett und Projektilgrafik weisen ebenfalls Abweichungen zur Vorlage auf; Wortkorrektur und tatsächliche Dynamic-Island-/Geräteansicht wurden nicht aufgenommen.

Umgesetzt, noch nicht visuell geprüft:
- Die Phaser-Kamera bleibt bildschirmfüllend. Der obere Kamerabereich erhält keine flache Abdeckung mehr; `canopy.png` wird nur als ausgeschnittener Metallrahmen gezeichnet. Logo, Pause, Punkte, Herzen, XP, Frage und Antwortoptionen sind unabhängige dynamische bzw. CSS-Instrumente und beginnen unterhalb der nativen Safe Area.
- Untere Streben und Radar werden aus **einer** durch ihre Kontur maskierten Grafik bei einheitlichem Maßstab bis zum Bildschirmrand gezeichnet. Fensterbereiche bleiben transparent und die untere Safe Area wird nur für die Rückmeldung berücksichtigt.
- Dialoge verwenden eine örtlich begrenzte, halbtransparente Abdunklung und liegen hinter dem Rahmen. Der Spieler wird bei Bewegung und Größenwechsel im iOS-Modus von den unteren Streben ferngehalten; die Web-Steuerung behält ihre bisherigen Grenzen.
- Keine neuen Bilddateien; vorhandene freigegebene Motive und die Schrift-/Farbgestaltung werden genutzt. Die Instrumente sind nun dynamisch gerendert, die obere Form daher bewusst nicht pixelidentisch zur Vorlage. Exakte Maskenkanten, lange Wörter, kleinere Displays, Kontrast, Pausen-/Korrekturdialog und die echte iPhone-Ansicht bleiben offen.

**Keine weiteren Tests oder Builds nach der Überarbeitung.** Keine Veröffentlichung, kein TestFlight, kein Merge. Weitere visuelle Abnahme nur nach Christophs Freigabe.

## Simulator-Sichtprüfung des neuen Cockpits · 27.12.2026

**Ein freigegebener Lauf, grün:** [GitHub Actions](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52114074810) · Code-Stand `f94a5bd`, Einmal-Trigger `a4991d8` · iPhone 17 Pro Max · [Start- und Flug-Screenshots](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52114074810/artifacts/17977424760). Kein TestFlight, kein Live-Deployment. Der bisherige Cleanup-Fehler trat nicht mehr auf.

Vergleich mit [Cockpit-Vorlage](Artwork/flight.png):
- Durchgehender Weltraum von oben bis unten; breiter dunkler Kamerastreifen und horizontale Radar-Trennlinie verschwunden. Radar nur einmal. Beide Fenster neben den unteren Streben zeigen den echten Hintergrund. Logo und Pause liegen unterhalb des oberen Inset-Bereichs. Physische Dynamic Island/Home-Geste auf Christophs Gerät bleiben ungeprüft.
- Punkte, Herzen, XP, Frage und Pause sind lesbar; Startmenü und Flug sichtbar. Die Startmenü-Aufnahme und der erfolgreiche Start belegen keine vollständige Spielprüfung. Wortkorrektur, Pause, kleinere Geräte, lange Wörter, Andocken und Bewegung bis zu den Streben sind nicht abgenommen.
- Optisch noch nicht vorlagengetreu: obere drei Panels und Fragefeld wirken flach/geometrisch statt plastisch und metallisch; Logo ohne Raketenmotiv. Zwischen den Panels und am seitlichen Ende des oberen Rahmens bleiben sichtbare Übergänge. Unten schneidet die Maske Details der oberen Radarkante und der Strebenanschlüsse ab. Der transparent gerenderte Rahmen ist funktional richtig, grafisch noch keine Freigabe.
- Kapsel-Etikett weiterhin als sichtbares dunkles Rechteck, Andockring deutlich einfacher/kleiner als in der Vorlage, Schüsse und Triebwerksflamme als spitze Dreiecke. Scout-Vorschau im Menü entspricht nicht dem tatsächlichen Scout im Flug.

**Empfehlung:** Die jetzt funktionierende Ebenenarchitektur behalten; in einem nächsten freigegebenen Grafikpaket die metallischen HUD-Bezel und unteren Streben als sauber freigestellte, zusammengehörige Grafik ohne Sternenhimmel/Beispieltext erstellen, mit dynamischen Werten befüllen. Danach Kapsel, Schüsse, Triebwerk und passende Schiffsvorschau angleichen. Kein weiterer Test ohne ausdrückliche Freigabe.

Nur Prüfbefund dokumentiert; kein Cockpit-Code nach dem Lauf geändert. Einmal-Trigger entfernt. `main` und TestFlight bleiben unverändert.

## Kompakte freigestellte Cockpit-Grafiken · 27.12.2026

Nach Christophs Freigabe wurde die geprüfte Ebenenarchitektur beibehalten, aber die bisher flachen CSS-Instrumente und die polygonal beschnittene Radarkonsole durch neu erstellte **echte Alpha-PNGs** ersetzt. Beide Grafiken orientieren sich an [flight.png](Artwork/flight.png), sind getrennt und enthalten keine eingebauten Wort-/Punkte-/Lebenswerte:

- [hud-frame.png](Artwork/hud-frame.png), 1350 × 380 px: integrierter metallischer Rahmen mit drei dunklen Anzeigen und breiter Wortanzeige. Punkte, Lern-XP, Herzen, Frage und Pause sind weiterhin dynamisch; Schriftgrößen im iOS-Paket reduziert. Der obere Safe-Area-Abstand bleibt geräteabhängig.
- [radar-frame.png](Artwork/radar-frame.png), 1749 × 470 px: niedrige zusammenhängende Radarkonsole einschließlich dünner seitlicher Streben, ohne Welt oder Hintergrund. Der untere Rahmen reserviert in der Spiellogik nur 16,2 % der Bildschirmbreite statt bisher 32,4 %; die seitlichen Streben überlagern die sichtbare Welt. iOS-Spielerbegrenzung an die neuen Maße angepasst.
- Ziel: auf dem iPhone 17 Pro Max rechnerisch etwa 68 % der gesamten Displayhöhe als zentrales Spielfeld; genaue Safe Areas und tatsächliche Darstellung bleiben ungeprüft. Kein größerer GUI-Anteil durch die Grafik, keine Änderung an der Web-Demo oder Lernlogik. Quellmotiv und alte Grafiken bleiben erhalten.
- PNG-Grafiken werden als lokale CSS-Bilder geladen, nicht nochmals in die Phaser-Texturdaten eingebettet. Logo und Pause bleiben dynamisch/CSS; obere Canopy-Streben unverändert. Kapsel, Schüsse und Triebwerk sind nicht Teil dieses Grafikpakets.

**Kein Build, keine Tests, keine Simulator-Ausführung und kein TestFlight-Upload nach dieser Änderung.** Die nächste Sichtprüfung (auch genaue Textpositionen, Masken-/Alphakanten, lange Wörter, kleinere Geräte und Spielfeldgrenzen) braucht Christophs ausdrückliche Freigabe. Der letzte grüne Simulator-Lauf zeigt ausschließlich den vorherigen Stand.

## Simulator-Sichtprüfung der Alpha-PNG-Cockpitgrafiken · 27.12.2026

**Ein freigegebener Lauf, grün:** [GitHub Actions](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52115571623) · Code-Stand `6e229cc`, Einmal-Trigger `c24f83f` · iPhone 17 Pro Max · [Start- und Flug-Screenshots](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52115571623/artifacts/17979011339). Kein TestFlight oder Live-Deployment.

- Oberer integrierter metallischer HUD-Rahmen und untere Radarkonsole werden tatsächlich geladen und komplett dargestellt. Punkte, Herzen, XP, kurze Frage und Untertitel sind lesbar und innerhalb der Glasflächen. Weltraum durchgehend, keine Radar-Dopplung, keine schwarzen Balken.
- Auf dem 1320 × 2868 px großen Flug-Screenshot reicht die zentrale sichtbare Spielfläche ungefähr von y=680 bis y=2660: rund 69 % der Höhe. Die seitlichen Streben bedecken nur die unteren Randbereiche. Das ist eine visuelle Näherung, kein Nachweis der mechanischen Bewegungsgrenzen.
- Ästhetik jetzt deutlich näher an der Vorlage. Restabweichungen: schmaler Spalt am unteren Bildrand (Radar wirkt etwas aufgesetzt), kurze Streben enden knapp innerhalb der Bildschirmkante; Logo und Pause bleiben einfacher als das Quellmotiv. Hauptsächlich noch offene Spielgrafiken: sichtbares rechteckiges Kapsel-Etikett, einfacher Andockring, dreieckige Projektil-/Antriebsflammen, Scout-Vorschaubild passt nicht zum Schiff.
- Start und Flug im Gastmodus geprüft. Wortkorrektur, Pause, lange Wörter, kleinere Geräte, tatsächliche Dynamic Island und Touch-Bedienung sowie Andocken/Lernlogik sind nicht abgenommen.

Nur Prüfbefund dokumentiert; kein Cockpit-Code nach dem Lauf geändert. Einmal-Trigger entfernt. Nächster Vorschlag: Wortkapsel, Schüsse, Triebwerksflamme und Schiffsvorschau angleichen, untere Rahmenkante bei Bedarf bündig machen – ausschließlich nach Freigabe.

## Kapsel, Andockring und Flug-Effekte · 27.12.2026 (Start/Flug geprüft)

Christoph hat die offenen Grafikverbesserungen freigegeben. Sechs freigestellte, aus der eigenen Vorlage generierte Alpha-PNG-Sprites ersetzen im iOS-Modus die bisherige ausgeschnittene Wortkapsel mit dunklem Rechteck sowie gezeichnete Ring-/Schuss-/Triebwerkseffekte. Die Kapsel hat ein leeres violettes Glasfeld; Wörter sind dynamisch. Der cyanfarbene segmentierte Andockring wird am unveränderten Andockpunkt mit unveränderter Trefferfläche gezeichnet. Schüsse (orange/cyan) nutzen einen wiederverwendeten Bildpool, Triebwerksflammen (orange/cyan) bleiben animiert. Die Scout-Vorschau nutzt jetzt den tatsächlichen Scout-Sprite. Die Radargrafik wird geringfügig über den unteren Bildschirmrand gezogen, damit die Alpha-Randlücke verschwindet, ohne mehr Spielfeld zu reservieren.

Web-Demo, Kollisionen, Geschwindigkeiten, Lernlogik, HUD-/Spielfeldhöhe und TestFlight bleiben unverändert. Keine Veröffentlichung. Anschließend wurde genau ein eigener Simulator-Sichtlauf freigegeben und ausgeführt; Befunde unten.


## Simulator-Sichtprüfung der Flug-Effekte · 27.12.2026

**Ein freigegebener Simulator-Sichtlauf, grün:** [GitHub Actions](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062) · Code `2ae219f`, Einmal-Trigger `8e878f8` · iPhone 17 Pro Max · [Start- und Flug-Screenshots](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062/artifacts/17978963704). Kein TestFlight.

- Scout-Vorschau entspricht dem tatsächlichen Schiff; Wortkapsel mit dynamischem Wort ohne sichtbares aufgesetztes Rechteck; segmentierter cyanfarbener Andockring sichtbar, jedoch noch vergleichsweise klein/dünn. Orange Laserschüsse und Triebwerksflamme weich leuchtend statt dreieckig.
- Radar bündig am unteren Rand, Streben reichen an die Seiten; zentrales Spielfeld weiterhin ca. 69 % der Displayhöhe. Die iOS-Systemmeldung „Ready for Apple Intelligence“ verdeckt im Flug-Screenshot einen Teil des oberen HUD; im Startbild sind Logo und Anzeigen sichtbar.
- Sichtprüfung von Start und Flug, keine vollständige Funktionsabnahme: Andocken, Wortkorrektur, Pause, cyanfarbene Effekte/Kanonenboot im Flug, kleinere Geräte und reale Dynamic Island bleiben offen.

Nur Befunde dokumentiert; Einmal-Trigger entfernt, Workflow wieder manuell. Kein weiterer Lauf, keine App-Codeänderung, kein Merge/Upload.

## Gebündelte Cockpit-Nacharbeit · 27.12.2026 (Sichtprüfung fehlgeschlagen)

Andockring optisch um 15 % verbreitert und höher dargestellt; Trefferpunkt/-radius bleiben unverändert. Wortkorrektur auf die zentrale Scheibe begrenzt, mit Scrollmöglichkeit oberhalb der unteren Streben. Ein künftiger Simulator-Lauf soll Start, Flug, Wortkorrektur und Korrektur-Feedback erfassen; dafür wird ausschließlich im separaten Simulator-Paket ein synthetischer Gast-Andockfall (Fenster/wall/Wand) über die vorhandene Kollisions- und Korrekturlogik ausgelöst. Die Startaufnahme wartet acht Sekunden auf kurzzeitige iOS-Systemmeldungen (keine Garantie). Keine Tests, kein Build, kein TestFlight; Web und Lernlogik unverändert.


## Visuelle iOS-Abnahme · 27.12.2026

**Genau ein von Christoph freigegebener [Simulator-Lauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52120094366) · fehlgeschlagen.** iPhone 17 Pro Max, iOS 26.5, Code `efe6af7`, Trigger `4b8a01b`. App und UI-Test erfolgreich gebaut. Fastlane/XCTest nahm den Start-Screenshot auf, erreichte nach dem Start-Tap jedoch innerhalb von 30 s keinen vorhandenen und aktivierten Pause-Button (CaptureScreenshots.swift:25). Ursache nicht belegt; kein Nachweis eines App-Absturzes. Der Artefakt-Schritt wurde nach Testfehler übersprungen; die Startaufnahme ist daher nicht abrufbar. Kein visueller Vergleich oder Abnahme der vier Ansichten möglich. Kein Wiederholungslauf, keine Änderung an App/Testcode, kein TestFlight. Einmal-Trigger entfernt. Nächster Vorschlag: Screenshot-Artefakte auch bei Fehlern sichern und Übergang Start/Flug im Test robuster diagnostizieren; Umsetzung und erneuter Lauf nur nach separater Freigabe.


## Robuste Simulator-Aufnahmen · 27.12.2026

Die überarbeitete Screenshot-Infrastruktur startet die App in vier festgelegten Gast-Szenen (Start, Flug, Wortkorrektur, Feedback). Die Szenen nutzen den Phaser-Renderer, Kollisions- und Korrekturcode. Die automatische Bewegung ist in den Simulator-Fixtures eingefroren. Der Workflow ist darauf ausgelegt, auch bei Fehlern verfügbare Bilder und das Fastlane-Log zu sichern und nach Möglichkeit einen Fehler-Screenshot aufzunehmen.

## Sichtprüfung der Simulator-Reparatur · 27.12.2026

Ein erfolgreicher [GitHub-Actions-Lauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261) für Code `6c996cb` mit Einmal-Trigger `50bd060`. Ein Build, ein XCTest ohne Fehler, vier PNGs mit je 1320 × 2868 px und Fastlane-Log. Der XCTest lief auf dem iPhone 17 Pro Max mit iOS 26.5. Fastlane hat für die angeforderte Version 26.4.1 kein passendes Ziel gefunden und auf 26.5 gewechselt. [Aufnahmen und Log](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261/artifacts/17981641547).

| Aufnahme | Befund im Vergleich zur Vorlage und zu den Abnahmekriterien |
|---|---|
| 01-Start | Logo, Pause und Instrumente liegen unter dem oberen Sicherheitsabstand. Scout und Kanonenboot sind klar beschriftet. |
| 02-Flug | Sternenfeld durchgehend, Radar einmal sichtbar und bündig, Streben sichtbar. Kapselwort, Ring, Schiff und Schüsse klar erkennbar. Das zentrale Sichtfeld zwischen Wortanzeige und Radar umfasst rund 69 % der Displayhöhe. Der Ring fällt relativ zur Kapsel kleiner aus als in der Vorlage. |
| 03-Wortkorrektur | Deutsche Frage und alle drei Antworten sind lesbar. Die Streben bleiben frei. |
| 04-Korrektur-Feedback | Rückmeldung und „Weiterfliegen“ sind vollständig sichtbar und liegen im Cockpitfenster. |

Alle vier visuellen Kriterien erfüllt. Der Fehlerpfad blieb im grünen Lauf offen. Touch-Steuerung, Spielablauf und Lernfunktionen sind separat zu prüfen. Einmal-Trigger entfernt.

## Kurze iOS-Funktionsabnahme · 27.12.2026

Ein XCTest auf iPhone 17 Pro Max mit iOS 26.5 war erfolgreich. Der Test startete mit synthetischen Gastdaten, zog das Schiff per Touch zur richtigen und zur falschen Kapsel und prüfte beide Andockfälle. Die richtige Kapsel ergab 50 Punkte und 10 Gast-XP. Die Wortkorrektur zeigte die Rückmeldungen zu beiden Antwortversuchen, vergab keine weiteren Punkte oder XP und erlaubte danach das Weiterfliegen. Pause und Fortsetzen funktionierten. [Einzellauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52126448545) · [XCTest-Ergebnis](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52126448545/artifacts/17981919875).

Xcode 26.6 prüfte Optionen, Projekt, Schema und Simulatorziel vor dem XCTest. Der vorherige [Versuch](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52125055550) endete wegen der ungültigen Option `-test-iterations 1` vor dem Spieltest. Der Einmal-Trigger und die temporären Testdaten sind entfernt. Echte Geräte, kleinere Displays, weitere Spielabläufe und das Learning-Backend blieben außerhalb des Kurztests.

## Endlosflug, Scout und Live-Wortliste nach Build 4.1

- [Code `2554c5f`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/2554c5f) hält die Orbitkulisse im Bild und bewegt Sterne, Wracks und Trümmer getrennt. Der Scout ist 46 × 28 Spieleinheiten groß. Das Startmenü zeigt die Wortlistenquelle und den spielbaren Anteil. Die gemischte Wortfolge läuft über neue Runden weiter.
- Der lesende Live-Abruf von [`/api/vocabulary`](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/api/vocabulary) lieferte HTTP 200 und 410 gültige, eindeutige Einträge. Die aktuellen Kategorien und die Prüfung auf eindeutige Antwortalternativen ergaben bei der Anwendung auf diese Antwort 42 spielbare Fragen. Das belegt den Katalogabruf, keine Anmeldung oder Speicherung von Lernfortschritt.
- Der [Einzellauf `52131399187`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52131399187) auf iPhone 17 Pro Max (iOS 26.5) startete genau einen XCTest. Gesichert sind `00-Start`, `01-Orbit` und `02-Rechts-einflug`. Die Scout-Maße wurden bis zum ersten Wrack geprüft. Nach der dritten Aufnahme las XCTest in `CheckFlight.swift:39` den per `aria-label` gefilterten Eintrag erneut aus. Das laufende Spiel hatte den Marker inzwischen ersetzt. Das Log meldet `Failed to get matching snapshot`. Die restlichen Flugabschnitte wurden nicht abgenommen. [Aufnahmen und XCTest-Log](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52131399187/artifacts/17984353167).
- Die temporäre Prüfautomatisierung steht in [`ec3a0a1`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/ec3a0a1). Trigger und Testdateien wurden in [`bce6e51`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/bce6e51) entfernt. Für eine neue Freigabe die Zeitmarker bis zur Bestätigung stabil halten, das Ergebnis vor der Aufnahme auslesen und Spielzeit zwischen den Marken weiterlaufen lassen. Vor dem Test die Xcode-Parameter wie im erfolgreichen Funktionslauf validieren. Beim Artefakt-Export die benannten PNGs und das Log priorisieren. Automatisch erzeugte Videoanhänge hatten das letzte Archiv stark vergrößert.
- **27.12.2026:** Zeitmarken-Korrektur in `prepare-visual-check.mjs` und `CheckFlight.swift` umgesetzt: Das Spiel steht, bis XCTest die Marke antippt. Noch nicht gebaut und nicht ausgeführt.


## Echte Parallax-Kulisse und Cockpit-Nacharbeit

iOS-Endlosflug: neuer dunkler Nebel-Hintergrund (drei gespiegelte, nahtarm durchlaufende Kacheln), bewegte Sterne und getrennte, dekorative Großschiffe/Stationen/Wrackteile. Objektumlauf 108 s, Seitenwechsel je Umlauf, keine Kollisionen. Eigenständige Originalentwürfe statt nachgebauter Filmobjekte. Cockpit-Logo in kompakten Metallrahmen integriert; Schiffsauswahl in passendem Glasstil, keine zusätzliche Spielfeldreserve. Scout, Lernmechanik und Web-Demo unverändert. Sichtlauf mit sechs Zeitmarken inklusive Umlaufwechsel und Wortkorrektur, Feedback und Pause vorbereitet; noch ungeprüft.

Letzter GitHub-Upload vor diesem Paket: [1.0 (5.2)](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52134649557) erfolgreich (Run-Nummer 5, Versuch 2), der vorherige [Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52133617563) war grün. Keine neue Gerätebestätigung für 5.2.


**Historischer Sichtlauf der kurzen Kulisse:** [GitHub Actions](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52173551437), Code `498fe0e`. Er begann erst nach zehn Minuten Wartezeit und war beim Einreihen der neuen, separat versionierten Langstrecken-Abnahme noch in Xcode.  Ergebnis: XCTest erreichte alle sechs Flugzeitmarken und die Wortkorrektur; neun PNGs belegen die vollständige kurze Kulisse, den kompakten Cockpitrahmen und die dekorativen Objekte. Danach scheiterte die Wartebedingung auf den sichtbaren Button „Tür“ (`Nicht bereit: Falsche-Antwort`), nicht die Paketierung oder Hintergrundabdeckung. [Bilder und Log](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52173551437/artifacts/18001388879). Dieser Lauf betrifft nicht die neue 3:50-Grafik. Die frühere Upload-Planung ist durch den neuen Auftrag überholt.

## Langstrecke 3:50 · 27.12.2026

Auf Christophs Wunsch wurde die kurze gespiegelte Textur durch zwölf unterschiedliche Original-Weltraumabschnitte ersetzt. [Master 540 × 9000](../reference/long-sky-3x50.webp), [Spieltexturen 540 × 750](Artwork/long-sky/). Je 60 px Überblendung einschließlich letzter → erster Kachel. Vier Phaser-Bildobjekte, zwölf verschiedene Texturen, keine Spiegelung. Bei 360 logischen Einheiten Breite und 19 Einheiten/s dauert ein vollständiger Hintergrundumlauf ca. 316 s. Die getrennten Sterne, Großschiffe und Wracks bewegen sich schneller; Cockpit, Sichtfeld, Web-Version und Lernregeln bleiben unverändert.

Lokaler Vorabcheck bestanden: JS-Syntax einschließlich injizierter Simulator-Fixture; lückenlose Kachelabdeckung über zwei Umläufe in drei Viewport-Höhen; alle 13 Grafikblobs per Git-SHA verifiziert. Genau ein ausführlicher XCTest ist freigegeben. Er prüft sämtliche zwölf Kacheln und Übergänge, fünf Objektszenen, den Zykluswechsel sowie Touch-Ziehen, richtiges/falsches Andocken, Punkte, 10 Gast-XP, Wortkorrektur und Pause. Die Zeitmarken sind deterministisch, keine fünfminütige ununterbrochene Echtzeitpartie. Kein TestFlight-Upload in diesem Auftrag. **Abnahme 27.12.2026:** [Einziger neuer Simulatorlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274) erfolgreich (iPhone 17 Pro Max, iOS 26.5, ein XCTest, 5 min 12 s reine Testdauer, 24 PNGs). [Alle Screenshots und Logs](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274/artifacts/18003326986). Alle zwölf Abschnitte sowie fünf Objekt-/Parallax-Szenen, Vorher/Nachher am Umlauf, Start, tatsächliche Touch-Ziehgeste, richtiges Andocken (+50 Punkte, +10 Gast-XP), falsches Andocken, falsche und richtige Korrekturantwort, kein zusätzlicher XP-Gewinn und Pause/Fortsetzen bestanden. Sichtprüfung sämtlicher 24 Aufnahmen: abwechslungsreiche Planeten und Nebel; durchgehendes Spielfeld, kein harter Kachelsprung erkennbar, Radar und Cockpitrahmen vollständig, lesbare Wortkapsel und Antwortbuttons. Der mittlere Farbunterschied der angrenzenden Pixelzeilen liegt bei jeder der zwölf komprimierten Kachelnähte unter 0,85 % (MAE).

**Nacharbeit aus der Bildprüfung:** Punkt-/Bonusmeldung über statt auf der Radarkonsole platzieren; veraltete Erfolgsmeldung beim Öffnen von iOS-Korrektur/Pause ausblenden; die im deterministischen Test künstlich eingefrorene Bonuskapsel und vorigen Flug-/Bonus-Effekte beim nächsten Testpickup aufräumen (kein Fehler der normalen Animation). Keine zusätzliche GUI-Fläche, keine Änderung der Lernregeln oder der Web-Ansicht. JS-Syntax und Fixture-Injektion der Nacharbeit geprüft; ein erneuter Simulatorlauf für genau diese kleinen Änderungen wurde nicht freigegeben und fand nicht statt. Kein TestFlight-Upload, kein Merge. Letzter TestFlight-Upload bleibt 1.0 (5.2).

## Integriertes Meldungsdisplay

**28.12.2026 · Unteres Cockpit-Display:** Festes, metallisch eingefasstes Glasdisplay als Bestandteil der Radarkonsole. Übersetzung steht separat vom Punkte-/Bonustext; alle Inhalte umbrechen vollständig, auch sehr lange Wörter. Normalerweise mindestens 56 CSS-Pixel Höhe (bzw. 13,5 % der Displaybreite), bei Bedarf wächst das Display ohne Abschneiden; das Spielgebiet wird automatisch an die gemessene Höhe angepasst. Bestehende Radar-Grafik und Streben bleiben unten verankert. Neutrale Meldungen erscheinen ebenfalls; bei einer leeren Meldung bleibt das Display leer sichtbar. Nur iOS, keine Lernregeländerung. Nach Christophs Gerätefeedback umgesetzt, noch nicht im Simulator geprüft und nicht hochgeladen.

## Boss 1 und Dialog-Nacharbeit · 28.12.2026

**28.12.2026 · iOS-Boss 1 – Großkampfschiff (nur PR #23):** Erster Boss nach 60 s aktiver Spielzeit, danach erneut 90 s nach jedem Sieg. Das originale [Großkampfschiff](Artwork/capital.webp) tritt groß und animiert ein; normale Gegner, Wortkapseln und Angriffe pausieren, das bereits offene Wort bleibt erhalten. Zweiteilige Schild-/Rumpfanzeige, ausweichbare telegraphierte Dreifachsalven, Kollision mit dem Boss verursacht regulären Schiffsschaden. 12 Schildtreffer öffnen den Schildcode mit drei unterschiedlichen Fragen aus der verfügbaren Schulwortliste (offline: Beispielwörter), Antwort jeweils einmal; richtige Lösung nach jeder Antwort lesbar. Nur 3/3 öffnet den Schild; sonst lädt er vollständig auf. Danach 24 Rumpftreffer bis zur animierten Zerstörung (+300 Spielpunkte); normaler Endlosflug setzt fort. Die Bossfragen sind ein Kampf-Gate ohne zusätzliche Lern-XP oder Backend-Änderung; reguläre Lern-XP unverändert. Separate transparente Schild-, Riss-, Treffer-, Feuer-, Rauch- und Explosionssprites werden durch Phaser bewegt, skaliert und ausgeblendet; kumulative Brandstellen, Schildimpulse, sequenzielle Explosionen und auseinanderfliegende Trümmer. Keine statische Bildumschaltung. Umfang/Schwellen sind Umsetzungsentscheidungen und noch nicht balanciert oder geprüft.

**Cockpit-Nacharbeit:** Korrektur und Bossquiz sitzen in einem kompakten, metallisch eingefassten Glasdialog innerhalb des freien Sichtfelds. Bei der normalen Wortkorrektur werden die Übersetzung der gewählten Kapsel und das gesuchte Wort getrennt dargestellt. Der vollständige offizielle Titel „Word Invaders – Battle for English“ steht im iOS-Cockpit; der native Anzeigename wird ebenfalls gesetzt (keine Änderung an App Store Connect).

**Abnahme:** keine Tests, keine Builds, kein TestFlight-Upload in diesem Auftrag. Der Boss und die neue Darstellung sind umgesetzt, aber noch nicht im Simulator oder auf dem iPhone geprüft. Letzter TestFlight-Stand weiterhin 1.0 (5.2); main/Web live V25, Web-V26 PR #22, iOS PR #23.

## Icon, App-Name und Flugbriefing

**28.12.2026 · App-Icon / Name / Einstieg:** Christoph hat Variante 2 (mittlerer Entwurf) gewählt: rot-weißer Sternjäger, mehrschichtiger cyanfarbener Ring, orangefarbener Antrieb. Unverändertes Motiv aus dem Vergleichsbild ausgeschnitten und als RGB-PNG auf 1024 × 1024 px skaliert; keine eingemalte Eckmaske. Nativer Anzeigename `Word Invaders`, vollständiger Titel `Word Invaders – Battle for English` im Cockpit. Kurzer iOS-Flughinweis während Profil-/Schiffsauswahl: Steuerung und Auto-Feuer, Wortbonus/Korrektur sowie Boss-Schildcode; auf Pause ausgeblendet. Web-Ansicht und Spielregeln unverändert. Kein Simulatorlauf, Build oder TestFlight-Upload in diesem Auftrag. App Store Connect separat: Name `Word Invaders`, Untertitel `Battle for English` gewünscht; externer Status separat bestätigen.
