# Übergabe · WORD INVADERS – Battle for English

**Stand 27.12.2026 · Arbeit pausiert.** Christoph möchte zuerst mit dem nächsten Agenten die Lösung besprechen. Christoph hat die Einrichtung von Simulator Action und Fastlane Snapshot, genau einen Ausgangslauf und danach eine Cockpit-Überarbeitung freigegeben. Arbeit pausiert erneut vor weiteren Tests. Für Umsetzung, jeden Test (auch Simulator, Browser und Gerät), Merge und Veröffentlichung sind jeweils eigene ausdrückliche Freigaben erforderlich. Das gilt auch für TestFlight.

## Git und Live-Stand

- [Word Invaders](https://github.com/chris79az/WORD-INVADERS-Battle-for-English) · `main` (`ed9ca6a`) und [Cloudflare](https://word-invaders-battle-for-english.sjczg55sg8.workers.dev/) stehen auf Demo_V25. Funksprüche sind aus. Andockanimation und Wortlesbarkeit sind ungeprüft.
- [PR #22](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/22) · `codex/demo-v26` (`9299530`) → `main`. Zweites Trümmerfeld, längere Überblendungen, Themenrätsel, deutsche Wortkorrektur mit Rückmeldung und erste Cockpitfassung. Die Zahl der spielbaren Katalogwörter ist offen. Der Web-PR ist ungetestet.
- [PR #23](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/pull/23) · `codex/ios-testflight` → `codex/demo-v26`. iPhone-Projekt, GitHub Actions und iOS-Grafiken im selben Repo. Beide PRs sind Entwürfe. Der alte TestFlight-Stand bleibt 3.1; der neue Cockpit-Stand nach dem Simulator-Ausgangslauf ist **ungetestet und nicht hochgeladen**.
- [Learning-Backend](https://github.com/chris79az/Learning-Backend/blob/main/docs/UEBERGABE.md) · 410 Schulvokabeln, PIN-Anmeldung, Lernfortschritt und Elternbereich sind live. Kein Auftrag für Backend, Walldorf, BMW-Repo oder AUTEC.

## iPhone · Stand und offene Fehler

**TestFlight 1.0 (3.1)** ist der letzte ausgelieferte Build. Christoph hat die Installation mit Screenshot bestätigt. Die App läuft, das Cockpit verfehlt die Vorlage. Der bisherige Ansatz zerlegt ein fertiges Motiv in Ausschnitte. Sie treffen auf unterschiedliche Bildschirmbereiche und erzeugen sichtbare Kanten und Wiederholungen. Die Upload-Erfolge belegten keine korrekte Darstellung.

Die [iOS-Übergabe](../ios/README.md) enthält den Verlauf aller Builds, die Bildbefunde, den technischen Aufbau und die offenen Prüfungen. Vor jeder Arbeit die [Arbeitsregeln](../AGENTS.md), [Roadmap](ROADMAP.md) und die Regeln und Pläne des Learning-Backends auf `main` lesen.

**Vorschlag zur Besprechung:** Phaser für die Spiellogik behalten. Eine durchgehende Spielfläche mit einem transparenten Cockpitrahmen und separaten, dynamischen Anzeigen gestalten. Vor einem weiteren Upload die laufende App im iPhone-Simulator über GitHub Actions mit der Vorlage vergleichen. Der [einzige freigegebene Simulator-Ausgangslauf](https://github.com/chris79az/WORD-INVADERS-Battle-for-English/actions/runs/52113099657) erzeugte Start- und Flug-Screenshots. Nur der redundante Simulator-Shutdown schlug fehl. Cockpit anschließend maskiert und dynamisch aufgebaut; kein zweiter Lauf. Push-Trigger entfernt; der [Simulator-Workflow](../.github/workflows/ios-simulator.yml) bleibt manuell. Gastmodus und lokale Beispielwörter ohne Produktivzugriff. Keine Veröffentlichung oder TestFlight; PRs und Live-Stände unverändert. Details und nächste Freigabe in [ios/README.md](../ios/README.md).

**Tokens sparen:** Lies zuerst die Arbeitsregeln und aktuellen Pläne beider Repos. Beschränke weitere Lektüre auf die betroffenen Codeabschnitte und Dokumente. Halte Tool-Ausgaben kurz und frage den Veröffentlichungsstatus direkt bei Cloudflare in größeren Abständen ab. Vermeide wiederholte Abfragen und halte die nächste Übergabe knapp.
