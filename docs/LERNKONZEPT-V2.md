# Word Invaders – Battle for English: Lernkonzept v2

Stand: 30.12.2026 · codex-autec · **Konzeptentwurf, nicht implementiert oder freigegeben zur Umsetzung.**  
API v1 und das veröffentlichte Spiel bleiben unverändert. Neustart mit neuen Lernprofilen und leerem Lernverlauf; keine Übernahme alter Demo-Profile, XP oder Historie, keine Löschung alter Daten.

## 1. Ziel und Quellen

Das Spiel bleibt ein schneller, endloser Arcade-Shooter. Vokabelfragen sind Teil der Action, kein vorgeschalteter Vokabeltrainer. Das gemeinsame Backend bestimmt Lernfortschritt; Educador verwaltet Elternwünsche; Colibra bietet zusätzlich systematische Übungen. Jede App trägt nur die tatsächlich geprüfte Fähigkeit zum gemeinsamen Lernstand bei.

Grundlagen (gelesen, keine eigenständige neue Studienauswertung):
- [Colibra – pädagogisches Konzept](https://github.com/chris79az/Colibra/blob/main/docs/KONZEPT.md), insbesondere Abschnitte 2, 4, 7–8, 10–13.
- [Learning-Backend – Gesamtkonzept](https://github.com/chris79az/Learning-Backend/blob/main/docs/GESAMTKONZEPT.md), insbesondere Gedächtnismodell, E1 und E2.
- [API v2, draft.12](https://github.com/chris79az/Learning-Backend/blob/main/docs/api/README.md).
- [Mi Tiempo](https://github.com/chris79az/Colibra/blob/main/docs/MI_TIEMPO.md).

Aktiver Abruf, verteilte Wiederholung und getrennte Fähigkeiten motivieren den Entwurf. Die konkreten Zeitabstände, Schwellen und Spielintegration sind Produktregeln für einen Pilotversuch, keine belegte Wirksamkeit von Word Invaders. FSRS bleibt zunächst im Schattenbetrieb; Kastenregel maßgeblich.

## 2. Unveränderte Action

- Endlosflug, freies Bewegen, Autofeuer, Gegner, Explosionen, Cockpit, Waffen und Leben bleiben unverändert.
- Aktuelle Wortkapsel-Auswahl bleibt im Flug; keine Tastatureingabe, kein Mikrophon, kein erzwungener Lernstopp zusätzlich zur bestehenden Wortkorrektur.
- Boss: Schild, Energieanzeige, drei Vokabelfragen, bei drei richtigen Antworten Schild runter, andernfalls erneuter Schild entsprechend bestehender Mechanik. Keine neue Lern-XP- oder Paketbedingung für den Boss.
- Richtige Antwort behält 50 Spielpunkte, Druckwelle und mögliche Waffen-/Lebensboni, auch ohne Lern-XP. Normale Abschüsse und Überleben zählen nur zur Action.
- Wenn kein passendes Lernwort fällig ist oder der Plan nur nicht unterstützte Formate enthält, normal weiterfliegen; keine künstlichen Pflichtfragen, damit die Action verfügbar bleibt.

## 3. Adaptive Fragen

Ein Lernplan ist kein Spielfeld-Level und kein Rundentimer. Kleine nachladbare Planfenster (höchstens 10 bewertete Aufgaben, aktuell ohne Elternvorgabe höchstens 5; Elternvorgaben maßgeblich) werden im Hintergrund vorbereitet. Keine neuen Wörter nach drei Hilfen in fünf Aufgaben; neue Wörter höchstens zwei bis Klasse 7 oder unter 13, sonst drei nach API-Regel, sofern Elternvorgaben keine kleinere Grenze setzen. Planung appübergreifend und nicht bei jedem Boss/Neustart zurücksetzen.

Reihenfolge: fällige Wörter (besonders überfällige/unsichere) → nahe Klassenarbeit → bestätigte Verwechslungen → nächste tatsächlich prüfbare Fähigkeit → neue Wörter. Eigene Klassenstufe zuerst, Elternlisten berücksichtigen, fällige Wiederholungen bleiben. Ähnliche Wörter beim ersten Kontakt trennen, später bewusst gegenüberstellen. Aktuelles Lernpaket ist ein Auswahlkontext, nicht Vorrang vor allen fälligen Wörtern. Server liefert Plan bzw. Regeln; Client setzt Timing und Darstellung lokal um.

| Situation | Darstellung | Fachlicher Nachweis |
|---|---|---|
| Englisches Wort → deutsche Auswahl | Wortkapseln bzw. Boss-Auswahl | read, help=choices; Wiedererkennen |
| Deutsches Wort → englische Auswahl | Bestehende umgekehrte Richtung, sofern Backend das Mapping bestätigt | Wiedererkennen, niemals freie recall/write-Leistung |
| Fehler | Kurzer bestehender Korrekturablauf, richtige Übersetzung im Cockpit | correction, help entsprechend Darbietung |
| Nach zwei richtigen Auswahltagen | Alternative: freiwilliger Funkcheck im ruhigen Menü, Pause nach Boss oder Ergebnis, ohne Spielfeld-Zeitdruck | Freie Bedeutungseingabe read oder freie englische Eingabe recall gemäß Aufgabenplan, ohne Vorlage |
| Geplant listen/write/use, in der Action nicht sinnvoll | In Colibra bzw. freiwillig geeigneter Modus; nicht als Flugaufgabe erzwingen | Kein vorgetäuschter Nachweis |
| Vorbeiflug/Abbruch | Weiterfliegen | Unbeantwortet, kein Event, kein Fehler |

Funkcheck ist ein **Vorschlag für eine freiwillige Option**, kein zweiter Pflichtmodus. Wenn das Kind ablehnt, läuft das Spiel weiter. Nicht selbstständig als beherrscht einstufen; Colibra kann die fällige Fähigkeit später prüfen. Keine KI oder neuen Audiopflichten im Spiel.

## 4. Wiederholung und Fehler

- Falsche Antwort: korrekte Lösung und kurze konkrete Erklärung, danach wie bisher mindestens zwei andere beantwortete Wörter bis zur nächsten Begegnung. Die unmittelbare Korrektur und dieselbe Fehlerwiederholung sind keine neue selbstständige Tagesleistung. Korrekturereignis mit Bezug auf Erstversuch; dieselbe Fähigkeit.
- Nach zwei erfolglosen Versuchen im Planfenster Wort neu erklären und für dieses Fenster ruhen lassen. Kein künstlicher Zwang. Mehrdeutige Antwort, technische Panne oder unklare Bedeutung unbewertet lassen; Alternativen aus verlässlichen Katalogdaten, keine Synonyme als falsch, keine erfundenen Prüfkontexte.
- Gemeinsame Wiederholung je Bedeutung × Fähigkeit nach 0/1/3/8/30 Tagen, ausschließlich Backend legt Fälligkeit fest; frühe Treffer verschieben sie nicht. Richtiger Treffer mit Hilfe ist Übung, keine Beförderung. Ein Fehler betrifft die geprüfte Fähigkeit.
- Langfristig verfügbar: zwei selbstständige Treffer an unterschiedlichen Tagen, einer nach mindestens sieben Tagen ohne Kontakt. Keine Aussage über Schreiben aus Auswahl; Educador zeigt tatsächliche Nachweise und noch nicht geprüfte Fähigkeiten getrennt.

## 5. XP und Paketfreischaltung

| Ereignis | Action | Gemeinsames Lernen |
|---|---|---|
| Richtige Auswahl | 50 Punkte + bestehender Bonus | Wiedererkennen erfasst; 0 Lern-XP gemäß E1/draft.12 |
| Falsche Auswahl | Bestehender Korrekturablauf | Versuch/Fehler erfasst, 0 XP |
| Freier richtiger unabhängiger Erstversuch | Freiwilliger Check; kein Zwang für Waffen/Boss | 10 Übungs-XP nach serverseitiger Tagesregel, sofern berechtigt |
| Korrektur, wiederholte Antwort, Lösung gezeigt | Bestehende Action getrennt | kein zusätzlicher XP-/Meisterschaftsnachweis |
| Colibra-Erstversuch | kein Action-Punkt/Schaden | Gemeinsame berechtigte XP, Fälligkeit und Paketfortschritt |
| Gast/offline | Action sofort; Gast lokal | Gast keine globale Buchung; offline global erst nach Serverbestätigung |

Die vorhandene Lern-XP-Anzeige weist serverbestätigten gemeinsamen Stand aus (ausstehende Übertragung separat), keine Umbenennung von Spielpunkten in Lern-XP und keine künstliche XP-Ausnahme für Auswahl. Das bisherige Belohnungsgefühl bleibt durch unveränderte Actionpunkte und Boni erhalten.

**77 Lernpakete, Themen, Klassenstufen und 3.000 Vokabeln bleiben erhalten**, einschließlich vorhandener Wortbeziehungen (historischer Bestand 2.107). Vorschlag zur Abstimmung: erste Gruppe je Klasse/Thema offen, danach kumulative Schwelle 70 % (aufgerundet), je zwei qualifizierte unabhängige richtige Tage pro Bedeutung; aus Colibra oder freiwilligem freien Abruf in WI. Bedeutung/Fähigkeit und Schwelle vom Backend verbindlich definieren; Klassenstufen- und Listenregeln berücksichtigen. Keine Rücksperre durch spätere Fehler, Lernreset setzt Fortschritt zurück. Paketfreischaltung ist nicht gleich der strengeren Sieben-Tage-Langzeitdefinition. Separate Action-Sektoren dürfen nicht „Vokabeln beherrscht“ vortäuschen. Die freie WI-Option ermöglicht selbstständigen Fortschritt ohne Colibra-Zwang; Flug und Boss bleiben auch bei gesperrten Lernpaketen unverändert spielbar. Keine lokale unabhängige Fortschrittssumme. **Offen:** genaue serverseitige Paketzuordnung und qualifizierende Fähigkeiten; keine Regeländerung ohne Christoph.

## 6. Mi Tiempo

Freiwillig, standardmäßig aus. Nur bewusst bearbeitete, geeignete Lernversuche aus bestätigten Profilen zählen zum gemeinsamen Berliner Tagesziel. Eine falsche Antwort plus Rückmeldung ist eine bearbeitete Aufgabe; Korrektur zählt nicht noch einmal. Kein Zählen von Spielzeit, XP, Abschüssen, Boss-Sieg, übersprungenen Fragen oder automatischem Anzeigen der Lösung. Keine künstliche Aufgabenerzeugung oder mehrfaches Abfragen für zusätzliche Minuten. Backend entscheidet über Zählbarkeit/Tag; Vorschlag: geeignete Zielaufgaben je Bedeutung × Fähigkeit, keine künstliche Doppelbewertung. Nur bestätigten Stand über /v2/me/reward lesen, offline nichts versprechen, keine Zeitzuteilung durch WI. Eltern bestätigen freiwillig in Educador, maximal einmal je Tag. Keine Lernpflicht, kein Countdown, kein Entzug.

## 7. Technische Abgrenzung und API-Abstimmung

- Neu gekoppelte Geräte, Kinder-PIN, separate Sitzung; ausnahmslos neue Lernprofile/-historie für Neustart. Keine Migration oder Löschung alter Daten. V1 bleibt bis separater Freigabe unverändert; eine beantwortete Aufgabe nicht über v1 und v2 gleichzeitig einreichen.
- Snapshot vollständig per Cursor, danach Deltas idempotent übernehmen. Cache/Warteschlange strikt ans Kind und Generation binden. Lokale Rückmeldung vorläufig; `eventId` UUID stabil, `mode:game`, `senseId`, tatsächliche Fähigkeit und Hilfe, Versionen, `occurredAt`; Korrektur `firstAttemptEventId`. Retry, Konflikt, Reset und alte Kataloge gemäß Vertrag. 90 Tage Offline-Grenze; XP/Stand niemals clientseitig addieren.
- Keine direkten D1-Bindings, keine neue KI, keine kindbezogenen Logs. API v2 und Mock sind noch nicht veröffentlicht. Keine Code- oder Liveschaltung in dieser Phase.
- [Backend-Abstimmung](https://github.com/chris79az/Learning-Backend/issues/29): geeignete Planfilter, offline Planung, Paketmetadaten und Freischaltsemantik, Auswahl in beiden Richtungen, Korrekturbezug, Mi-Tiempo-Zählung. Rückmeldung und Christophs Freigabe vor Implementierung. Bestehende API-Regeln nicht durch lokale Sonderregeln umgehen.

## 8. Spätere Abnahme (nur nach eigener Freigabe)

1. Spielszenarien prüfen: Action bei richtigen/falschen/übersprungenen Fragen wie bisher; Boss/Schild, Boni, Steuerung und Grafik unverändert; freiwilligen Check ablehnen ohne Blockade.
2. Mock/Backend-Vertrag: XP, Lernleiter, gefilterte Fragen, Themen/Pakete, Klassenstufen, Konflikte, Mehrdeutigkeit, Mehrgeräte, Offline/Reset/Profilwechsel, Mi Tiempo mit Fehler/Korrektur/Duplikat.
3. Pädagogische Pilotabnahme: Verständnis und Freude separat von Lernnachweis; freier Abruf vor Auswahl nach 7/28 Tagen prüfen, nur mit zugestimmtem Pilot, keine Wirksamkeitsbehauptung ohne Daten. Mi Tiempo dabei aus.
4. Keine Veröffentlichung, iOS-Builds oder TestFlight ohne die vorgesehenen Freigaben; Gemini übernimmt iOS.
