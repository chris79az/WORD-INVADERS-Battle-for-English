# Demo-Archiv

Hier liegen die früheren spielbaren Demos `Demo_V1` bis `Demo_V12`, die ursprünglichen V1–V3-Referenzen und deren Tests. Die [aktuelle Demo](../../demo/index.html) und das [Changelog](../../CHANGELOG.md) liegen außerhalb des Archivs.

## Ursprüngliche Referenzen

Aus der gemeinsamen Chat-Entwicklung vom 26.12.2026 übernommen. Keine Produktionsengine. Alle drei Originalfragmente wurden bytegenau mit den vorhandenen Quellfragmenten verglichen; keine Änderung ihrer Spiellogik. SHA256SUMS dokumentiert die archivierten Versionen.

| Version | Datei | Historischer Stand |
|---|---|---|
| V1 | [word-invaders-v1.html](word-invaders-v1.html) | Erster Prototyp: Auto-Feuer nur beim Halten; Nutzer meldete, dass es nicht funktioniert. |
| V2 | [word-invaders-v2.html](word-invaders-v2.html) | Kontinuierliches Auto-Feuer, Zusatzbuttons; Nutzer wies zurecht darauf hin, dass beim Spurwechsel falsche Wörter getroffen werden können. Verworfen als Spielmechanik. |
| V3 | [word-invaders-v3.html](word-invaders-v3.html) | Überarbeitet: normale Gegner und immunisierte Wortdrohnen getrennt, fester Antwortbereich/Steuerschieber, Auto-Feuer, Spezialtreffer, Spielpunkte vs. Lern-XP. |

V3 war die Spielmechanik-Referenz dieser frühen Prototypen. V1 und V2 dokumentieren die Entwicklung bis zu diesem Stand. Die Fragmente sind für Inline-Darstellung erstellt worden.

## V3 außerhalb des Chats starten
[word-invaders-v3-standalone.html](word-invaders-v3-standalone.html) herunterladen und in einem lokalen Browser öffnen. Auf einem Laptop kann alternativ ein lokaler statischer HTTP-Server verwendet werden (z.B. aus dem Archivordner: python -m http.server 8000, dann die entsprechende HTML-Datei über localhost öffnen). Auf iPhone die Datei in einer browserfähigen Umgebung prüfen; die tatsächliche Ausführbarkeit in Dateien-Vorschau bzw. Safari hängt vom Aufrufweg ab. Für verbindliche Tests später Staging benutzen.

Standalone enthält das bytegenaue V3-Fragment in einer dünnen HTML-Hülle mit Viewport/Safe-Area-Layout, unveränderte Spielregeln. Es benötigt keine externen Bibliotheken, Accounts oder Netzwerk. HTML-Ansicht im GitHub-Repository ist kein Live-Test.

## Bedienung V3
- Spiel starten, unten horizontal schieben. Automatisches Feuer läuft ohne gehaltenen Finger.
- Normale grüne Gegner zerstören, rote Projektile meiden. Violette Wortdrohnen sind nicht durch normale Schüsse treffbar.
- Eine der drei festen Antwortflächen kurz antippen; nur dieselbe bewusste Down/Up-Auswahl wird gewertet.
- Richtig: 10 Lern-XP und Doppellaser; jedes dritte richtige Wort Schild. Falsch: 0 XP, richtige Übersetzung anzeigen, später erneut vorlegen.
- Pause, explizit fortsetzen, 60-s-Mission, 3 Leben, Ergebnis, Neustart. 10 initiale Wörter aus 12 einfachen Beispielwörtern, falsche können zusätzlich wiederholt werden.

## Prüfungen (in diesem Grundlagenauftrag wiederholt)
- Integrität: Originalfragmente mittels cmp verglichen, Hashliste erzeugt und geprüft.
- [test-v3.cjs](test-v3.cjs): portierter, deterministisch gesäter Node-VM-Test aus der Chat-Referenz. Nur relativer Pfad/Seed angepasst, Original-Spielmechanik nicht geändert. Simuliert DOM, Canvas, Animationstakt, Pointer/Touch und ruft Spiellogik in einer VM auf. Kein echter Browser.
- Reproduktion: im Repository node reference/archive/test-v3.cjs (Node.js vorhanden, keine npm-Abhängigkeiten).
- Ergebnis: [test-result.txt](test-result.txt); 12 Logik-/Eingabetests. Zuverlässiges Feuer, freie Bewegung ohne Wortversuch, Abbruch/Drag, richtige und falsche Antworten, Wiederholung, Pause, Schild, Missionsende, Neustart, Touch-Fallback und Keyboard.
- Integritätsprüfung: cd reference/demo && sha256sum -c SHA256SUMS.

## Grenzen / ausdrücklich nicht geprüft
Reale iPhone-Safari-Ausführung, tatsächliche Touch-Ereignisabfolge im Chat/WebView, Layout/Clipping, Scrollen/Safe-Area, 60 FPS, Spielspaß, Querformat, mehrere reale Geräte und Browser. Die vorhandene lokale Chromium-/Playwright-Browserinstallation war nicht lauffähig; keine Behauptung einer Gerätefreigabe. Die 12 Prüfungen sind Simulationen, kein E2E-Test. Die Referenz bietet keinen Schulwortimport, keine echten Units/Profile, keine freie Eingabe, keine serverseitigen XP, kein Offline-Sync/Multiplayer und keine Produktionsengine. Offene Prüfpunkte stehen im [Abnahmeplan](../../docs/ABNAHME.md).

Nicht direkt als Engine ausbauen. Neue modulare Implementierung erst ab Schritt 7 nach Toolchain und Staging; Veränderungen an Spielregeln zunächst im Konzept/Abnahmeplan dokumentieren.
