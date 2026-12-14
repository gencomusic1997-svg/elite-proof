# Feed Intelligence – Pipeline-Regeln

Stand: 14.12.2026. Gilt nur für EUR/USD und XAU/USD (Gold), nur fundamental
und makro. Keine Signale, keine Gewinnversprechen, keine Anlageberatung, keine
Kurse, Tagesrange, Chart- oder technische Analyse als Analysegrundlage.

Ausgangslage: Feed mit ca. 30 Einträgen, Feed Intelligence sichtbar in der App,
`feedIntel` mit Muster-, Widerspruchs-, Duplikat- und Revisions-Zählern
vorhanden. Sichtbar bedeutet nicht funktionsfähig: Jede Regel unten braucht
einen reproduzierbaren Test, bevor sie als getestet gilt.

Kernsatz: Plausibel bedeutet nicht fertig, sichtbar bedeutet nicht
funktionsfähig, beschrieben bedeutet nicht bewiesen.

## Grundprinzipien

- Jede Einschätzung trennt Tatsache, Erwartung und Interpretation.
- Zustände statt Scheingenauigkeit: unterstützend, neutral, gemischt,
  belastend – getrennt je Markt (EUR/USD und XAU/USD).
- Konfidenz beschreibt die Qualität der Beweislage, keine
  Kurswahrscheinlichkeit und keine Eintrittswahrscheinlichkeit eines Trades.
- EUR/USD wird relativ über Fed, EZB und Zinsdifferenz gelesen. Gold wird
  getrennt über Realrenditen, Dollar und Sicherheitsnachfrage gelesen.
- Entscheidend sind Überraschung gegen Prognose, Revisionen und was bereits
  eingepreist ist – nicht die Schlagzeile allein.
- Keine Einschätzung ohne Quelle, Veröffentlichungszeit, Begründung,
  Gegentreiber, Konfidenz, Datenfrische, Bruchbedingung und Historie.

## Quellenhierarchie

Von höchster zu niedrigster Vertrauensstufe. Bei Widerspruch gewinnt die
höhere Stufe; die niedrigere wird als Widerspruch dokumentiert, nicht gelöscht.

1. **Offizielle Primärquellen:** Fed, EZB, nationale Statistikämter und
   Arbeitsministerien (zum Beispiel BLS für US-Arbeitsmarkt und Inflation),
   Eurostat, offizielle Regierungs- und Parlamentsquellen für politische
   Entscheidungen. Maßgeblich sind Originalveröffentlichung, Zeitstempel und
   gegebenenfalls Revision.
2. **Offizielle Reden und Protokolle:** Reden und Aussagen von
   Zentralbankvertretern im Originalwortlaut oder als offizielles Transkript.
   Einordnung als Meinung beziehungsweise Forward Guidance, nicht als
   beschlossene Tatsache.
3. **Etablierte Nachrichtenagenturen:** Meldungen mit benannter Quelle und
   Zeitstempel. Agenturmeldungen über Primärdaten ersetzen nicht die
   Primärquelle; Prognose-, Ist- und Vorwerte werden gegen die Primärquelle
   geprüft.
4. **Fachmedien und Research:** Nur als Interpretation gekennzeichnet, nie als
   Tatsachenquelle für Datenwerte.
5. **Social Media und unbelegte Behauptungen:** Keine Tatsachengrundlage.
   Höchstens Anlass zur Prüfung; ohne Bestätigung durch Stufe 1 bis 3 keine
   Einschätzung und keine Zustandsänderung.

Regeln:

- Jede Meldung speichert Quellenstufe, Quelle und Veröffentlichungszeit.
- Prognosewerte brauchen eine benannte Konsensquelle und den Zeitpunkt der
  Prognose. Ohne Prognosequelle gibt es keine Überraschungsaussage.
- Anonyme oder nicht prüfbare Quellen senken die Konfidenz und dürfen allein
  keinen Zustand ändern.

## Deduplizierung

- Gleiches Ereignis, gleiche Primärquelle, gleicher Datenwert: ein Eintrag,
  weitere Meldungen werden als Duplikate gezählt und verlinkt, nicht doppelt
  gewichtet.
- Gleiche Schlagzeile aus mehreren Agenturen ist ein Ereignis, kein
  unabhängiger Beleg. Der Duplikat-Zähler in `feedIntel` muss dies abbilden.
- Aktualisierung desselben Ereignisses (neuer Wert, Korrektur, Revision) ist
  kein Duplikat, sondern ein neuer Stand in der Historie desselben Eintrags.
- Ähnliche, aber eigenständige Ereignisse (zum Beispiel zwei getrennte Reden)
  bleiben getrennte Einträge und werden gegebenenfalls geclustert.
- Test: Dieselbe Meldung dreimal einspielen; Ergebnis muss ein Eintrag mit
  Duplikat-Zähler 2 und unveränderter Gewichtung sein.

## Clustering

- Einträge werden nach Makro-Thema gebündelt, zum Beispiel Fed-Politik,
  EZB-Politik, US-Arbeitsmarkt, US-Inflation, Eurozone-Wachstum, Energie,
  Geopolitik mit Dollar- oder Gold-Wirkung.
- Ein Cluster zeigt: Thema, Anzahl eigenständiger Ereignisse, jüngster Stand,
  vorherrschender Zustand je Markt, offene Widersprüche und Verfallszeit.
- Duplikate erhöhen die Cluster-Stärke nicht. Nur eigenständige Ereignisse mit
  ausreichender Quellenstufe zählen.
- Ein Cluster darf keinen Zustand anzeigen, der stärker ist als seine
  schwächste notwendige Begründung. Gemischte Beweislage ergibt „gemischt“.
- Test: Drei Meldungen zum selben Ereignis plus ein eigenständiges
  Gegenereignis müssen ein Cluster mit einem Widerspruch ergeben, nicht vier
  gleichgerichtete Belege.

## Relevanz

Ein Eintrag ist nur relevant, wenn eine nachvollziehbare Makro-Kette zu
EUR/USD oder XAU/USD benannt werden kann:

- Daten oder Ereignis → Inflation, Wachstum, Arbeitsmarkt oder Risiko →
  Erwartung an Fed oder EZB beziehungsweise Realrenditen, Dollar oder
  Sicherheitsnachfrage → Wirkung je Markt.
- Fehlt ein Kettenglied, wird der Eintrag als Kontext markiert und ändert
  keinen Zustand.
- Relevanzstufen: entscheidend (kann Zustand ändern), unterstützend (bestätigt
  bestehenden Zustand), Kontext (keine Zustandsänderung), irrelevant (nicht
  anzeigen).
- Nur EUR/USD- und Gold-Relevanz zählt. Andere Märkte werden nicht
  aufgenommen, auch nicht als Umweg über allgemeine Marktstimmung ohne
  benannte Kette.

## Überraschung gegen Prognose

- Überraschung = Ist-Wert gegenüber dokumentierter Prognose, eingeordnet nach
  Richtung und Größe relativ zur üblichen Schwankung des Indikators.
- Ohne Prognosequelle und Prognosezeitpunkt: keine Überraschungsaussage,
  Zustand höchstens neutral oder gemischt mit niedriger Konfidenz.
- Erwartungsgemäße Werte sind Information: Sie bestätigen die eingepreiste
  Erwartung und dürfen einen Zustand stützen, aber nicht allein drehen.
- Bei Arbeitsmarktdaten werden Unemployment Rate, Nonfarm Payrolls und
  Average Hourly Earnings zusammen gelesen, nicht isoliert.
- Die Begründung nennt immer: Prognose, Ist-Wert, Vorwert, Richtung der
  Überraschung und warum sie die Fed- oder EZB-Erwartung verändert oder nicht.
- Test: Gleicher Ist-Wert einmal über und einmal unter Prognose muss zu
  entgegengesetzter Einordnung führen; ohne Prognose darf keine der beiden
  Einordnungen als Überraschung bezeichnet werden.

## Revisionen

- Revisionen früherer Werte werden als eigener Stand in der Historie geführt,
  mit altem Wert, neuem Wert, Quelle und Veröffentlichungszeit.
- Der Revisions-Zähler in `feedIntel` zählt Revisionen je Eintrag und je
  Cluster; er ist ein Qualitäts- und Unsicherheitssignal, kein Richtungsbeleg.
- Eine Revision, die die ursprüngliche Überraschung umkehrt, muss die
  Einschätzung sichtbar korrigieren und die Konfidenz senken.
- Vergangene Einschätzungen werden nicht rückwirkend umgeschrieben. Korrekturen
  erscheinen als neuer Eintrag in der Historie mit Begründung.

## Verfallszeit

Jede Einschätzung hat eine Verfallszeit, nach der sie ohne neue Bestätigung
nicht mehr als aktuell angezeigt wird:

- Datenveröffentlichungen: gültig bis zur nächsten planmäßigen
  Veröffentlichung desselben Indikators oder bis zu einer Revision.
- Zentralbankentscheidungen und Reden: gültig bis zur nächsten offiziellen
  Äußerung oder Entscheidung derselben Institution, die sie ersetzt.
- Politische und geopolitische Meldungen: kurze Gültigkeit; ohne Bestätigung
  durch höhere Quellenstufe verfällt die Einschätzung und wird als veraltet
  markiert, nicht still weiter angezeigt.
- Veraltete Einträge bleiben in der Historie sichtbar, verlieren aber ihre
  Zustands-Wirkung und werden als „veraltet“ gekennzeichnet.
- Datenfrische wird je Einschätzung angezeigt: Veröffentlichungszeit, Alter
  und Verfallszeitpunkt.

## Widerspruchserkennung

- Widerspruch liegt vor, wenn zwei eigenständige Ereignisse mit ausreichender
  Quellenstufe entgegengesetzte Wirkungen auf denselben Markt nahelegen oder
  wenn Quellen unterschiedlicher Stufe dieselbe Tatsache unterschiedlich
  berichten.
- Widersprüche werden gezählt (`feedIntel`), benannt und führen zum Zustand
  „gemischt“, bis eine höhere Quellenstufe oder ein neueres entscheidendes
  Ereignis sie auflöst.
- Ein Widerspruch wird nie durch Mehrheitszählung von Duplikaten aufgelöst.
- Auflösung wird in der Historie dokumentiert: welcher Beleg, welche Stufe,
  welcher Zeitpunkt.

## Zustände

Getrennt für EUR/USD und XAU/USD. Ein Zustand ist eine Einordnung der
fundamentalen Lage, keine Handlungsempfehlung.

- **unterstützend:** Eigenständige Belege mit ausreichender Quellenstufe
  sprechen überwiegend für eine fundamentale Stützung des Marktes; stärkster
  Gegentreiber benannt und schwächer begründet.
- **neutral:** Keine entscheidenden neuen Belege, erwartungsgemäße Daten oder
  Belege ohne klare Kettenwirkung.
- **gemischt:** Relevante Belege sprechen in beide Richtungen oder ein
  unaufgelöster Widerspruch besteht.
- **belastend:** Eigenständige Belege sprechen überwiegend gegen eine
  fundamentale Stützung; stärkster Gegentreiber benannt.

Zusatzregeln:

- Zustandswechsel brauchen ein entscheidendes Ereignis oder eine Revision,
  keine Ansammlung von Kontextmeldungen.
- Jeder Zustandswechsel wird mit Zeitpunkt, Auslöser und vorherigem Zustand in
  der Historie festgehalten. Die Trenddauer in der App bezieht sich auf diesen
  Zeitpunkt.
- Pfeile in der App sind nur die Anzeige des Zustands; die Begründung mit
  Pflichtfeldern muss im Detail abrufbar sein.

## Pflichtfelder je Einschätzung

Keine Einschätzung wird veröffentlicht oder zustandswirksam, wenn ein
Pflichtfeld fehlt:

1. Markt: EUR/USD, XAU/USD oder beide getrennt ausgewiesen.
2. Zustand je Markt: unterstützend, neutral, gemischt oder belastend.
3. Quelle mit Quellenstufe und, bei Daten, Primärquelle.
4. Veröffentlichungszeit mit Zeitzone und Datenfrische (Alter, Verfallszeit).
5. Tatsache: was geschehen ist, mit Prognose, Ist-Wert und Vorwert, falls
   Datenereignis.
6. Begründung: vollständige Makro-Kette bis zur Wirkung je Markt.
7. Gegentreiber: stärkstes Gegenargument und warum es nicht überwiegt oder
   warum der Zustand deshalb gemischt ist.
8. Konfidenz: niedrig, mittel oder hoch, begründet über Quellenstufe,
   Übereinstimmung eigenständiger Belege und Revisionslage. Keine
   Prozent-Wahrscheinlichkeit für Kursbewegungen.
9. Bruchbedingung: welches konkrete Ereignis oder welcher Datenwert die
   Einschätzung widerlegen würde.
10. Nächster entscheidender Termin, falls bekannt, mit Datum und Uhrzeit
    Europe/Berlin.
11. Historie: vorheriger Zustand, Zeitpunkt und Auslöser jeder Änderung,
    Revisionen und Korrekturen.
12. Zähler: Duplikate, Widersprüche und Revisionen aus `feedIntel`, soweit sie
    diese Einschätzung betreffen.

## Testbeispiele aus vorhandenen Feed-Daten

Die folgenden Beispiele stammen aus den vorhandenen Feed-Einträgen und sind
als Beispiele gekennzeichnet. Sie fügen keine neuen Fakten hinzu; maßgeblich
bleiben die Originaleinträge im Feed mit Quelle und Zeit. Sie dienen als
Testfälle für die Pipeline, nicht als neue Einschätzungen.

### Beispiel 1: Lecornu (politisches Ereignis, Frankreich/Eurozone)

- Testzweck: Quellenhierarchie und Verfallszeit bei politischen Meldungen.
- Erwartetes Pipeline-Verhalten: Einschätzung nur mit offizieller oder
  agenturbelegter Quelle; Kette über Eurozone-Politik und gegebenenfalls
  Staatsfinanzen zur EZB-Erwartung beziehungsweise Euro-Risikoprämie muss
  ausdrücklich benannt werden, sonst nur Kontext. Kurze Verfallszeit, ohne
  Bestätigung als veraltet markieren. Gegentreiber und Bruchbedingung sind
  Pflicht, bevor ein Zustand für EUR/USD gesetzt wird.
- Nicht erlaubt: Aus einer politischen Schlagzeile allein einen Zustand für
  Gold ableiten, wenn keine Kette über Dollar, Realrenditen oder
  Sicherheitsnachfrage benannt ist.

### Beispiel 2: von der Leyen (politische Äußerung, EU)

- Testzweck: Umgang mit Äußerungen statt beschlossener Tatsachen.
- Erwartetes Pipeline-Verhalten: Als Äußerung kennzeichnen, nicht als
  Entscheidung. Quellenstufe nach Originalquelle bestimmen. Zustandsänderung
  nur, wenn die Äußerung eine konkrete, für Fed/EZB-Erwartungen oder
  Kapitalflüsse relevante Festlegung enthält und die Kette benannt ist.
  Andernfalls Kontext oder neutral mit niedriger Konfidenz.
- Nicht erlaubt: Rhetorik als Datenüberraschung behandeln oder ohne Prognose
  eine Überraschung behaupten.

### Beispiel 3: US-Zinsabstand (Zinsdifferenz USA/Eurozone)

- Testzweck: Relative EUR/USD-Logik und Trennung von Gold.
- Erwartetes Pipeline-Verhalten: EUR/USD-Einordnung über Fed-Erwartung,
  EZB-Erwartung und Zinsdifferenz begründen; Quelle und Stand des
  Zinsabstands mit Zeitstempel dokumentieren, keine Kurs- oder
  Chart-Analyse. Für Gold getrennte Kette über Realrenditen, Dollar und
  Sicherheitsnachfrage prüfen; der Zinsabstand allein setzt keinen
  Gold-Zustand.
- Nicht erlaubt: Aus dem Zinsabstand eine Richtungsprognose mit
  Wahrscheinlichkeit oder eine Handlungsempfehlung ableiten.

## Testprotokoll (vor Abnahme auszufüllen)

| Test | Erwartung | Status | Beleg |
|---|---|---|---|
| Duplikat: gleiche Meldung mehrfach | Ein Eintrag, Duplikat-Zähler steigt, Gewichtung unverändert | nicht getestet | – |
| Clustering: Duplikate plus Gegenereignis | Ein Cluster, Widerspruch sichtbar, Zustand gemischt | nicht getestet | – |
| Überraschung ohne Prognose | Keine Überraschungsaussage, Konfidenz niedrig | nicht getestet | – |
| Überraschung über/unter Prognose | Entgegengesetzte Einordnung mit Kette | nicht getestet | – |
| Revision kehrt Überraschung um | Korrektur in Historie, Konfidenz sinkt | nicht getestet | – |
| Verfallszeit abgelaufen | Eintrag als veraltet markiert, keine Zustandswirkung | nicht getestet | – |
| Widerspruch zweier Quellenstufen | Höhere Stufe gewinnt, Widerspruch dokumentiert | nicht getestet | – |
| Pflichtfeld fehlt | Einschätzung wird nicht zustandswirksam | nicht getestet | – |
| Beispiel Lecornu | Verhalten wie oben beschrieben | nicht getestet | – |
| Beispiel von der Leyen | Verhalten wie oben beschrieben | nicht getestet | – |
| Beispiel US-Zinsabstand | EUR/USD- und Gold-Kette getrennt | nicht getestet | – |

Erst wenn diese Tests mit Beleg ausgeführt sind, darf Feed Intelligence als
getestet gelten. Abgenommen ist sie erst durch ausdrückliche Abnahme von Özcan.


## Stop-Regel (14.12.2026, verbindlich)

Fehlt ein Pflichtfeld oder ist eine Information unvollständig, falsch,
veraltet oder nicht belegbar, darf sie den fundamentalen Zustand von EUR/USD
oder XAU/USD nicht verändern. Sie wird als nicht zustandswirksam markiert,
mit Grund in der Historie, und senkt höchstens die Datenlage-Konfidenz. Das
gilt für fehlende oder unbekannte Quelle, fehlenden oder ungültigen
Zeitstempel, abgelaufene Verfallszeit, fehlende Makro-Kette (Relevanz),
fehlende Prognosequelle bei Überraschungsaussagen, fehlende Bruchbedingung
und fehlende Historie. Widersprüche werden dokumentiert, nicht durch
Duplikate oder schwächere Quellen entschieden.

Umsetzungsstand ehrlich: Diese Regel ist hier dokumentiert, in der App aber
noch nicht bewiesen. Ausführbare Tests (`tests/feed-intelligence-tests.ts`,
synthetische TESTDATEN, keine echten News) wurden am 14.12.2026 gegen die
echte Engine ausgeführt: 6 von 15 bestanden, 9 fehlgeschlagen. Bestanden:
Duplikat, Widerspruch, Verfallszeit über sieben Tage, Prognose gegen Ist,
Clustering als Themenzählung, Datenfrische. Fehlgeschlagen: Revision ohne
Historie, fehlende Quelle wirkt trotzdem, ungültiger Zeitstempel wirkt
trotzdem, Quellenhierarchie ohne Widerspruchsdokumentation, irrelevante
Meldung wirkt trotzdem, Überraschung ohne Prognosequelle, fehlende
Bruchbedingung, fehlende Historie und der Stop-Fehler-Negativtest F15
(Zustand wechselt von neutral zu unterstützend durch eine unbelegbare
Meldung). Ergebnisdatei: `ergebnisse/feed-test-ergebnis-2026-12-14.json`.
Erst wenn alle 15 Fälle grün sind und der Fix über die Artifact-Tools gebaut
und auditiert ist, darf Feed Intelligence als getestet gelten.
