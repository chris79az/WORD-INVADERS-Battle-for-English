# Übergabe · WORD INVADERS – Battle for English

> **Aktueller Stand (28.12.2026, Antigravity):**
> - **Zuständigkeit (AGENTS.md auf main):** Codemagic, iOS-Builds und TestFlight liegen ausschließlich bei Antigravity (WORD-INVADERS-Battle-for-English Commit `f6f6e8b`, Learning-Backend Commit `1d41e68`). Einmalige Übergaben nur mit ausdrücklicher Freigabe von Christoph.
> - **LB6-Fix auf codex/lb6-simulator:** Ursache für FAIL-Session unavailable in Build #5 war CODE_SIGNING_ALLOWED=NO (iOS blockiert dann den Schlüsselbund mit errSecMissingEntitlement). Behoben mit Ad-hoc-Signatur und Keychain-Entitlements in ios/LB6Test/project.yml (`ce4b83b`) und codemagic.yaml (`234c13e`).
> - **Codemagic-Testlauf #6:** Gestartet auf codex/lb6-simulator (`234c13e`): https://codemagic.io/app/6b32160716e04cddb5bddb7c/build/6b327c1d2ec2fb6a1d46a359 – Ergebnis noch nicht geprüft (Browser-Assistent lief in ein Quota-Limit 429).
> - **TestFlight-Release-Branch:** codex/ios-testflight steht unverändert auf `06bb5fe` (noch kein neuer Upload nach Build #6).

**Stand 27.12.2026 · Christoph hat die Langstrecke 3:50, deren Integration, genau einen ausgiebigen Simulatorlauf und anschließende Fehlerkorrektur freigegeben.** Nächster Agent: zuerst Arbeitsregeln und Stand lesen. Keine weiteren Simulator-Läufe, Builds, Uploads, Merges oder Veröffentlichungen ohne ausdrückliche Freigabe. Tokens sparen – nur betroffene Dateien.

## 1. Einstieg und Git-Stand

- [Arbeitsregeln](../AGENTS.md) · [Roadmap mit iOS-Paketen](ROADMAP.md#aktueller-ios-paketplan-vor-dem-modularen-engine-build) · [iOS-Details](../ios/README.md) · [Abnahmeplan](ABNAHME.md#ios-simulator-und-funktionsabnahme) · [Changelog](../CHANGELOG.md).
- `main` bei `ed9ca6a`: [Live-Demo V25](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/) (zuletzt dokumentierter Live-Stand, nicht neu getestet).
- [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22), Entwurf: `codex/demo-v26` bei `9299530` → `main`. V26: zweites Trümmerfeld, Übergänge, Themenrätsel, Wortkorrektur. Web-PR ungeprüft.
- [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23), Entwurf: `codex/ios-testflight` → `codex/demo-v26`. Langstrecken-Code [`2a81763`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/commit/2a817631e33a0a4ccdbe44a5ae08b5071741b437), Prüfcommit `f395f13`, [Simulatorlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274) bestanden, Nacharbeit folgt in diesem Commit.
- Letzter interner Upload [1.0 (5.2)](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52134649557) war erfolgreich, Installation auf Gerät nicht bestätigt. Bestätigter Geräte-Stand: 4.1. **Nur Christophs persönliches Team, AUTEC ausgeschlossen.** `ios/submit-testflight.txt` darf ohne gesonderte Freigabe nicht geändert werden.
- Learning-Backend, Walldorf und BMW bleiben unberührt. Learning-Backend-Stand vor Weiterarbeit lesen: [AGENTS.md](https://github.com/chris79az/Learning-Backend/blob/main/AGENTS.md), [Entwicklungsplan](https://github.com/chris79az/Learning-Backend/blob/main/ENTWICKLUNGSPLAN.md), [Übergabe](https://github.com/chris79az/Learning-Backend/blob/main/docs/UEBERGABE.md). 410 Schulvokabeln, PIN und Lernfortschritt live; keine produktiven Daten als Testdaten.

## 2. Was bereits erreicht ist

Die erweiterten Themengruppen ermöglichen lokal mit der gespeicherten Schulwortliste 410 von 410 Fragen. Jede Frage hat zwei Alternativen aus derselben Gruppe mit getrennten hinterlegten Bedeutungen. Die frühere Auswertung ergab 42 Fragen. Die Änderung steht im iOS-Branch und wartet auf die Spielprüfung.

- Transparenter metallischer HUD-Rahmen und bündige Radarkonsole, durchgehender Weltraum, native Safe-Area-Abstände; dynamische Punkte/Leben/XP/Wortanzeige. [Vorlage](../ios/Artwork/flight.png).
- Sechs freigestellte Flug-Sprites und passende Scout-Vorschau. Der [frühere Sichtlauf für die Flug-Effekte](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52117913062) zeigte rund 69 % zentrale Sichtfeldhöhe, bündiges Radar und sichtbare Flug-Effekte.
- Ring optisch vergrößert und Wortkorrektur auf den zentralen Bereich begrenzt. Der vorherige [Sichtlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52120094366) scheiterte beim Erkennen des Pause-Buttons nach dem Start-Tap.
- Vor Build 4.1 bestanden die [statische Sichtprüfung](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52122994261) und der [kurze Offline-Funktionstest](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52126448545) auf iPhone 17 Pro Max mit iOS 26.5.
- Die Live-Abfrage von `/api/vocabulary` ergab HTTP 200 und 410 gültige, eindeutige Schulwörter. Die App-Auswahl ergab im Prüflauf 42 spielbare Themenfragen. Zwei eindeutige, thematisch passende Alternativen sind Voraussetzung. Bei einem Ladefehler gibt es zwölf Beispielwörter. Die Abfrage war öffentlich und lesend; PIN und XP-Speicherung waren außerhalb des Prüfumfangs.
- Im [Sichtlauf für `2554c5f`](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52131399187) erreichte der Scout 46 × 28 Spieleinheiten. XCTest speicherte Start, Orbit und ersten rechten Wrackeinflug. Beim erneuten Auslesen des Zeitmarkers nach der dritten Aufnahme war der Marker bereits weitergesprungen. Der Rest des Umlaufs wurde nicht abgenommen. [Log und Artefakte](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52131399187/artifacts/17984353167).

## 3. Nächster Auftrag – erst Freigabe einholen

| Schritt | Aufgabe |
|---|---|
| I1 | Umgesetzt, ungeprüft (27.12.2026): Das Spiel hält an jeder Test-Zeitmarke, bis XCTest sie ausgewertet, aufgenommen und angetippt hat. Für den Lauf nach Freigabe Workflow, Trigger und die Zeile in `project-simulator.yml` aus `ec3a0a1` einsetzen. [Fehlerursache](../ios/README.md#endlosflug-scout-und-live-wortliste-nach-build-41). |
| I2 | Einen vollständigen Umlauf mit beiden durchziehenden Wracks und dem Zyklusübergang auf iPhone 17 Pro Max prüfen. Scout-Größe und die PNGs mitprüfen. |
| I3 | Den bereits implementierten Endloshintergrund auf Basis des vollständigen Sichtlaufs beurteilen. |
| I4 | Freigegebener Offline-Kurztest bestanden: Start, Touch-Ziehen, richtiges und falsches Andocken, Korrektur, Punkte, Gast-XP und Pause. Wiederholung, Backend, kleine Geräte und echte Dynamic Island sind offen. [Prüfbefund](../ios/README.md#kurze-ios-funktionsabnahme--27122026). |
| I5 | Build 4.1 ist der bestätigte interne Stand. Ein neuer Upload setzt eine bestandene Sichtabnahme und ausdrückliche Freigabe voraus. |

## 4. Technischer Einstieg

[Simulator-Workflow](../.github/workflows/ios-simulator.yml) ist manuell und verlangt ausdrückliche Freigabe. Er liegt noch nicht auf `main`. Für den bereits praktizierten Einmallauf auf dem Arbeitsbranch ausschließlich nach Freigabe einen temporären Push-Trigger mit `ios/run-simulator-once.txt` einsetzen und nach dem einen Lauf entfernen; kein Merge zur Aktivierung der Action. Keine Wiederholung ohne neue Freigabe.

[Simulator-Projekt](../ios/project-simulator.yml) · [Offline-Mock](../ios/SimulatorSupport/OfflineGameAPI.swift) · [Paketierung](../ios/package-game.mjs) · [Screenshot-Routine](../ios/SimulatorUITests/CaptureScreenshots.swift) · [CSS](../ios/cockpit.css) · [Phaser-Demo](../demo/index.html). Der Simulator nutzt lokale Beispielwörter; die tatsächliche App lädt das gepackte Spiel aus WKWebView. Keine Apple-Secrets im Simulator.

GitHub-Lese- und Schreibzugriff auf den Arbeitsbranch wurde bestätigt. Der Apple-Upload über den bestehenden GitHub-Workflow für das persönliche Team funktionierte. Der direkte Browserzugang zu App Store Connect ist durch eine gespeicherte Berechtigung gesperrt. Cloudflare-Wrangler konnte den Worker lesen; der OAuth-Token meldete Workers- und D1-Schreibrechte. Diese Rechte ersetzen keine Freigabe für Änderungen, Deployments oder produktive D1-Abfragen.

**Ziel:** spielbare, zuverlässige iPhone-App statt endloser kosmetischer Iterationen. Status und Prüfergebnis knapp sichern, keine Wiederholung bereits erledigter Analysen.


## Aktuelles Arbeitspaket (nach Upload 5.2)

iOS-Endlosflug: neuer dunkler Nebel-Hintergrund (drei gespiegelte, nahtarm durchlaufende Kacheln), bewegte Sterne und getrennte, dekorative Großschiffe/Stationen/Wrackteile. Objektumlauf 108 s, Seitenwechsel je Umlauf, keine Kollisionen. Eigenständige Originalentwürfe statt nachgebauter Filmobjekte. Cockpit-Logo in kompakten Metallrahmen integriert; Schiffsauswahl in passendem Glasstil, keine zusätzliche Spielfeldreserve. Scout, Lernmechanik und Web-Demo unverändert. Sichtlauf mit sechs Zeitmarken inklusive Umlaufwechsel und Wortkorrektur, Feedback und Pause vorbereitet; noch ungeprüft.

Ausgangsbranch `5a5cd1f`: [Upload 5.2](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52134649557) erfolgreich; kein Nachweis der Installation auf Gerät. Aktueller Sichtlauf folgt, kein Upload ohne bestandene Sicht-/Funktionsprüfung.


**Historischer Sichtlauf der kurzen Kulisse:** [GitHub Actions](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52173551437), Code `498fe0e`. Er begann erst nach zehn Minuten Wartezeit und war beim Einreihen der neuen, separat versionierten Langstrecken-Abnahme noch in Xcode.  Ergebnis: XCTest erreichte alle sechs Flugzeitmarken und die Wortkorrektur; neun PNGs belegen die vollständige kurze Kulisse, den kompakten Cockpitrahmen und die dekorativen Objekte. Danach scheiterte die Wartebedingung auf den sichtbaren Button „Tür“ (`Nicht bereit: Falsche-Antwort`), nicht die Paketierung oder Hintergrundabdeckung. [Bilder und Log](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52173551437/artifacts/18001388879). Dieser Lauf betrifft nicht die neue 3:50-Grafik. Die frühere Upload-Planung ist durch den neuen Auftrag überholt.

## Langstrecke 3:50 · 27.12.2026

Auf Christophs Wunsch wurde die kurze gespiegelte Textur durch zwölf unterschiedliche Original-Weltraumabschnitte ersetzt. [Master 540 × 9000](../reference/long-sky-3x50.webp), [Spieltexturen 540 × 750](../ios/Artwork/long-sky/). Je 60 px Überblendung einschließlich letzter → erster Kachel. Vier Phaser-Bildobjekte, zwölf verschiedene Texturen, keine Spiegelung. Bei 360 logischen Einheiten Breite und 19 Einheiten/s dauert ein vollständiger Hintergrundumlauf ca. 316 s. Die getrennten Sterne, Großschiffe und Wracks bewegen sich schneller; Cockpit, Sichtfeld, Web-Version und Lernregeln bleiben unverändert.

Lokaler Vorabcheck bestanden: JS-Syntax einschließlich injizierter Simulator-Fixture; lückenlose Kachelabdeckung über zwei Umläufe in drei Viewport-Höhen; alle 13 Grafikblobs per Git-SHA verifiziert. Genau ein ausführlicher XCTest ist freigegeben. Er prüft sämtliche zwölf Kacheln und Übergänge, fünf Objektszenen, den Zykluswechsel sowie Touch-Ziehen, richtiges/falsches Andocken, Punkte, 10 Gast-XP, Wortkorrektur und Pause. Die Zeitmarken sind deterministisch, keine fünfminütige ununterbrochene Echtzeitpartie. Kein TestFlight-Upload in diesem Auftrag. **Abnahme 27.12.2026:** [Einziger neuer Simulatorlauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274) erfolgreich (iPhone 17 Pro Max, iOS 26.5, ein XCTest, 5 min 12 s reine Testdauer, 24 PNGs). [Alle Screenshots und Logs](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52176198274/artifacts/18003326986). Alle zwölf Abschnitte sowie fünf Objekt-/Parallax-Szenen, Vorher/Nachher am Umlauf, Start, tatsächliche Touch-Ziehgeste, richtiges Andocken (+50 Punkte, +10 Gast-XP), falsches Andocken, falsche und richtige Korrekturantwort, kein zusätzlicher XP-Gewinn und Pause/Fortsetzen bestanden. Sichtprüfung sämtlicher 24 Aufnahmen: abwechslungsreiche Planeten und Nebel; durchgehendes Spielfeld, kein harter Kachelsprung erkennbar, Radar und Cockpitrahmen vollständig, lesbare Wortkapsel und Antwortbuttons. Der mittlere Farbunterschied der angrenzenden Pixelzeilen liegt bei jeder der zwölf komprimierten Kachelnähte unter 0,85 % (MAE).

**Nacharbeit aus der Bildprüfung:** Punkt-/Bonusmeldung über statt auf der Radarkonsole platzieren; veraltete Erfolgsmeldung beim Öffnen von iOS-Korrektur/Pause ausblenden; die im deterministischen Test künstlich eingefrorene Bonuskapsel und vorigen Flug-/Bonus-Effekte beim nächsten Testpickup aufräumen (kein Fehler der normalen Animation). Keine zusätzliche GUI-Fläche, keine Änderung der Lernregeln oder der Web-Ansicht. JS-Syntax und Fixture-Injektion der Nacharbeit geprüft; ein erneuter Simulatorlauf für genau diese kleinen Änderungen wurde nicht freigegeben und fand nicht statt. Kein TestFlight-Upload, kein Merge. Letzter TestFlight-Upload bleibt 1.0 (5.2).

## Aktuell · Integriertes Meldungsdisplay (28.12.2026)

**28.12.2026 · Unteres Cockpit-Display:** Festes, metallisch eingefasstes Glasdisplay als Bestandteil der Radarkonsole. Übersetzung steht separat vom Punkte-/Bonustext; alle Inhalte umbrechen vollständig, auch sehr lange Wörter. Normalerweise mindestens 56 CSS-Pixel Höhe (bzw. 13,5 % der Displaybreite), bei Bedarf wächst das Display ohne Abschneiden; das Spielgebiet wird automatisch an die gemessene Höhe angepasst. Bestehende Radar-Grafik und Streben bleiben unten verankert. Neutrale Meldungen erscheinen ebenfalls; bei einer leeren Meldung bleibt das Display leer sichtbar. Nur iOS, keine Lernregeländerung. Nach Christophs Gerätefeedback umgesetzt, noch nicht im Simulator geprüft und nicht hochgeladen.
Aktueller Gerätebeleg: Christophs TestFlight zeigt Build 1.0 (5.2). Die bereits getestete Langstrecke und dieses Display liegen nur im iOS-Arbeitsbranch (PR #23); main und Web-Live-Demo bleiben V25. Kein Test, Build, Upload oder Merge ohne gesonderte Freigabe.

## Aktuell · Boss 1 und Korrekturterminal (28.12.2026)

**28.12.2026 · iOS-Boss 1 – Großkampfschiff (nur PR #23):** Erster Boss nach 60 s aktiver Spielzeit, danach erneut 90 s nach jedem Sieg. Das originale [Großkampfschiff](../ios/Artwork/capital.webp) tritt groß und animiert ein; normale Gegner, Wortkapseln und Angriffe pausieren, das bereits offene Wort bleibt erhalten. Zweiteilige Schild-/Rumpfanzeige, ausweichbare telegraphierte Dreifachsalven, Kollision mit dem Boss verursacht regulären Schiffsschaden. 12 Schildtreffer öffnen den Schildcode mit drei unterschiedlichen Fragen aus der verfügbaren Schulwortliste (offline: Beispielwörter), Antwort jeweils einmal; richtige Lösung nach jeder Antwort lesbar. Nur 3/3 öffnet den Schild; sonst lädt er vollständig auf. Danach 24 Rumpftreffer bis zur animierten Zerstörung (+300 Spielpunkte); normaler Endlosflug setzt fort. Die Bossfragen sind ein Kampf-Gate ohne zusätzliche Lern-XP oder Backend-Änderung; reguläre Lern-XP unverändert. Separate transparente Schild-, Riss-, Treffer-, Feuer-, Rauch- und Explosionssprites werden durch Phaser bewegt, skaliert und ausgeblendet; kumulative Brandstellen, Schildimpulse, sequenzielle Explosionen und auseinanderfliegende Trümmer. Keine statische Bildumschaltung. Umfang/Schwellen sind Umsetzungsentscheidungen und noch nicht balanciert oder geprüft.

**Cockpit-Nacharbeit:** Korrektur und Bossquiz sitzen in einem kompakten, metallisch eingefassten Glasdialog innerhalb des freien Sichtfelds. Bei der normalen Wortkorrektur werden die Übersetzung der gewählten Kapsel und das gesuchte Wort getrennt dargestellt. Der vollständige offizielle Titel „WORD INVADERS – Battle for English“ steht im iOS-Cockpit; der native Anzeigename wird ebenfalls gesetzt (keine Änderung an App Store Connect).

**Abnahme:** keine Tests, keine Builds, kein TestFlight-Upload in diesem Auftrag. Der Boss und die neue Darstellung sind umgesetzt, aber noch nicht im Simulator oder auf dem iPhone geprüft. Letzter TestFlight-Stand weiterhin 1.0 (5.2); main/Web live V25, Web-V26 PR #22, iOS PR #23.
Nächste Abnahme nach ausdrücklicher Freigabe: Boss-Einflug, Schildtreffer, falscher Schildcode mit vollständigem Reset, korrekter Schildcode, Rumpftreffer/Explosion, Rückkehr zur vorherigen Wortaufgabe, Pause/Verlust/Neustart; Sichtprüfung langer Wörter, kleine iPhones, Titel und Meldungsdisplay. Kein zusätzlicher Simulatorlauf oder Upload ohne Freigabe.

## Aktuell · Icon und Einstieg (28.12.2026)

**28.12.2026 · App-Icon / Name / Einstieg:** Christoph hat Variante 2 (mittlerer Entwurf) gewählt: rot-weißer Sternjäger, mehrschichtiger cyanfarbener Ring, orangefarbener Antrieb. Unverändertes Motiv aus dem Vergleichsbild ausgeschnitten und als RGB-PNG auf 1024 × 1024 px skaliert; keine eingemalte Eckmaske. Nativer Anzeigename `WORD INVADERS`, vollständiger Titel `WORD INVADERS – Battle for English` im Cockpit. Kurzer iOS-Flughinweis während Profil-/Schiffsauswahl: Steuerung und Auto-Feuer, Wortbonus/Korrektur sowie Boss-Schildcode; auf Pause ausgeblendet. Web-Ansicht und Spielregeln unverändert. Kein Simulatorlauf, Build oder TestFlight-Upload in diesem Auftrag. App Store Connect separat: Name `WORD INVADERS`, Untertitel `Battle for English` gewünscht; externer Status separat bestätigen.
TestFlight weiterhin 1.0 (5.2), main/Web live V25, PR #22 Web V26 und PR #23 iOS.


**28.12.2026 · Gezielte Sichtprüfung der Änderungen am Einstieg:** Christoph hat einen Simulatorlauf freigegeben. [Lauf #7](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52238356660) prüft den Stand `5e17f3b` mit temporärer, isolierter Screenshot-Routine (`c0795f8`), iPhone 17 Pro Max, Gastmodus, ohne Apple-Secrets. Start-/Schiffsauswahl, Anleitung, Home/Name/Icon, Flug, Wortkorrektur, Feedback vorgesehen. Der Workflow endete mit `failure`, der Job mit `cancelled`, ohne ausgeführte Schritte oder verfügbare Logs (Log-Download 404); keine Screenshot-Artefakte. Die Ursache des Jobabbruchs ist nicht belegt. Keine App-Abnahme möglich, kein Wiederholungslauf ohne neue Freigabe. Einmal-Trigger entfernt, kein weiterer Lauf, kein TestFlight, kein Merge. App Store Connect bestätigte zuvor Name `WORD INVADERS`, Untertitel `Battle for English` in Christophs persönlichem Team.

## Codemagic · interner TestFlight-Build (28.12.2026)

Codemagic-Projekt für WORD INVADERS angelegt: https://codemagic.io/app/6b32160716e04cddb5bddb7c/settings. Workflow `word-invaders-testflight` in `codemagic.yaml` auf `codex/ios-testflight`, ausschließlich manuell; kein automatischer Push-Trigger, kein Simulator, kein App-Store-Release. Vor Veröffentlichung wird die exportierte IPA auf Bundle-ID `de.obenauer.WordInvaders` und persönliches Team `F2CT427XHH` geprüft. App-ID 6852725085. Interner TestFlight-Export; Buildnummer anhand des letzten TestFlight-Builds erhöht (z.B. 5.2 → 6). Mac mini M2, höchstens 30 Minuten je Lauf. Bestehende GitHub-Workflows bleiben unverändert.

**Offen:** persönliche Apple-Developer-Portal-Integration `WordInvadersPersonal` mit App Store Connect API-Key in Codemagic einrichten; gültige App-Store-Signing-Identität und Provisioning-Profil für die genannte Bundle-ID müssen dort verfügbar sein. Keine Schlüssel im Repository. Danach Workflow auf dem iOS-Arbeitsbranch wählen und nach Christophs Freigabe einmal starten. Kein Build gestartet, kein Upload, Konfiguration noch nicht praktisch geprüft. TestFlight bleibt 1.0 (5.2), bis Apple den nächsten Build bestätigt. Keine anderen Repos/Teams berühren.


## Offline-Abgleich mit Learning-Backend LB6 · 28.12.2026

Word Invaders (PR #23, iOS-Arbeitsbranch): vorhandene lokale Antwortwarteschlange auf 1–5 unveränderte Versuche je `/api/sync` umgestellt. Profil-ID und Lernreset-Generation geprüft, alte Generationen verworfen, eindeutige serverseitige Einzelbelege ausgewertet, kanonischen XP-Stand übernommen. Verbindungsfehler/429 werden mit Backoff abgefangen; falsches/abgelaufenes Profil erfordert erneute Anmeldung, ausstehende Antworten verbleiben lokal. Schulwortkatalog wird nach erfolgreichem Abruf für Offline-Runden lokal zwischengespeichert; ohne verifizierte Sitzung beim Offline-Kaltstart bleibt Gastmodus aktiv. Keine PIN lokal, keine neue Lernregel, Bossfragen weiterhin ohne zusätzliche Lern-XP. BFF und native Swift-Bridge unterstützen `/api/sync` (24.000 Byte, bestehender Origin-/Cookie-Schutz).

**Abhängigkeit / Abnahme:** Learning-Backend [PR #21](https://github.com/chris79az/Learning-Backend/pull/21) lokal 28/28 Tests und Typprüfung bestanden; GitHub-CI fehlgeschlagen ohne verwertbare Schritte/Logs, einmaliger Wiederholungslauf ebenfalls rot. Backend und Elternbereich nicht produktiv aktualisiert. Der neue Client benötigt zusätzlich den freigegebenen Word-Invaders-BFF mit `/api/sync`; bis dahin bleiben Antworten ausstehend. Kein Test des Spiels (gesonderte Freigabe erforderlich), kein Simulator, kein Build, kein TestFlight, kein Merge/Live-Deployment. Mail-/PIN-/Spielprofile nicht verändert. Main/Web live V25, PR #22 Web V26, PR #23 iOS; Walldorf unverändert.

## LB6-Simulatorprüfung am 28.12.2026

PR #21 ist als 0762f8b live. Die Word-Invaders-API ist auf Demo V25 aktiv (69a0e29). Der iOS-Stand 74632d5 aus PR #23 bleibt separat. Der einmalige manuelle Codemagic-Workflow lb6-simulator liegt ausschließlich auf codex/lb6-simulator. Er verwendet die native GameAPI mit lokaler Adresse, WKWebView und die Warteschlangenfunktionen aus demo/index.html in einer eigenen Test-App. Der auf die benötigten Dateien begrenzte Backend-Snapshot stammt aus 0762f8b. Das Testprojekt nutzt eine eigene flüchtige D1, synthetische Profile und eine lokale HTTP-Verbindung. Keine Veröffentlichung.

Lokale Vorprüfung unter Node 24 bestanden. Das Testskript mit simuliertem Speicher und HTTP-Client prüfte Offline-Warteschlange, Wiederanmeldung, Profilwechsel, verlorenen Beleg, einmalige XP-Buchung und Reset. Die native Abnahme erfordert den Codemagic-Lauf mit App-Neustart. Kein automatischer Wiederholungslauf.

### Ergebnis des einmaligen Simulatorlaufs

[Codemagic-Lauf](https://codemagic.io/app/6b32160716e04cddb5bddb7c/build/6b322c8e2ec2fb6a1d4676f0) auf 60be005, iOS 27.2. Xcode kompilierte App und XCTest. Der Test scheiterte beim ersten Sitzungsabruf nach erfolgreichem Login (HTTP 204, FAIL-native cookie, Exit 65). Offline-Warteschlange und Neustart wurden im Simulator noch nicht erreicht. Das Serverprotokoll bestätigte den D1-Start, enthielt aber keine Details zum Sitzungsabruf.

Der HTTP-Testserver entfernte Secure und behielt den Präfix __Host- bei. Das kann zur Ablehnung des Cookies führen. Der Testserver verwendet nun ausschließlich für Loopback einen eigenen Namen und prüft das originale Secure- und HttpOnly-Cookie vor der Übersetzung. Die Diagnose protokolliert HTTP-Status und Vorhandensein des Cookies ohne Werte. Beide Phasen bestanden erneut lokal mit dem simulierten Client. Die Ursache bleibt bis zur nativen Wiederholungsprüfung eine Vermutung. Für einen weiteren Simulatorlauf ist eine neue Freigabe erforderlich.

### Drei weitere Codemagic-Versuche am 28.12.2026

- [63eaf0b](https://codemagic.io/app/6b32160716e04cddb5bddb7c/build/6b32304b2ec2fb6a1d4678b3) scheiterte vor dem Start an einer doppelten Zuordnung der Simulatorgeräte.
- [3598182](https://codemagic.io/app/6b32160716e04cddb5bddb7c/build/6b3230c12ec2fb6a1d4678e9) korrigierte die Auswahl. Xcode 27.2 kompilierte die App, der XCTest-Runner brach bei der Vorbereitung mit SIGABRT ab.
- [1aa0006](https://codemagic.io/app/6b32160716e04cddb5bddb7c/build/6b3232d42ec2fb6a1d4679e0) nutzte Xcode 26.5, iOS 26.5 und iPhone 17 Pro. Anmeldung und Offline-Phase bestanden. Zwei gespeicherte Antworten waren nach Neustart vorhanden. Der lokale HTTP-Sitzungsabruf erhielt ohne Cookie HTTP 401. Die native Prüfung endete vor dem Abgleich. Der Befund betrifft das lokale Test-Cookie.

Der Test meldet Alpha bei HTTP 401 neu an und prüft Profil-ID und Warteschlange erneut. Beide Phasen bestanden lokal mit simuliertem Cookie-Verlust. Native Wiederholung offen. Die drei freigegebenen Versuche sind ausgeschöpft. Kein TestFlight.

### Native Sitzung nach App-Neustart

Der dritte Lauf belegt die fehlende Cookie-Übertragung beim lokalen HTTP-Test. Das Protokoll kann die Ursache innerhalb von URLSession und den Zustand der produktiven HTTPS-Verbindung nicht bestimmen. Der native Änderungsvorschlag e3d5722 liegt getrennt von PR #23 unter codex/lb6-native-session. Die App speichert ausschließlich das validierte Sitzungs-Cookie mit Ablaufzeit im gerätegebundenen Schlüsselbund. URLSession verwendet keine automatische Cookie-Verwaltung. Der native Code sendet das Cookie an den festen API-Ursprung und entfernt die passende Sitzung bei Abmeldung, Ablauf oder HTTP 401. Die PIN bleibt ungespeichert.

Der Simulatorzweig enthält dieselbe Änderung. Der lokale Testserver reicht das originale Set-Cookie unverändert durch. Der erste Abruf nach Neustart muss ohne erneute Anmeldung gelingen. Fehlender Schlüsselbundeintrag und HTTP 401 werden separat ausgewiesen. Nach dem Abgleich prüft der Test die Abmeldung und einen weiteren Abruf ohne Cookie. Die Generierung und JavaScript-Syntaxprüfung liefen erfolgreich. Swift-Kompilierung, iOS-Schlüsselbund und native Abnahme stehen aus. Keine zusätzlichen Simulatorläufe.
