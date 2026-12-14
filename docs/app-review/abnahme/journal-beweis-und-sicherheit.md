# Journal – Beweis, Datenmodell und Sicherheit

Stand: 14.12.2026. Das Journal in ELITE PROOF Intelligence ist ein
Fortschritts-Dashboard ohne Trade-Eingabe und ohne Kalender, nur für EUR/USD
und XAU/USD. Grundlage sind importierte Trades. Eine laufende
Live-Synchronisation mit Notion besteht nicht und wird nicht vorgetäuscht.

Dieses Dokument enthält **keine privaten Journal-Rohdaten**: keine einzelnen
Trades, keine Einstiegs- oder Ausstiegspreise, keine Zeitstempel einzelner
Trades und keine Notizen. Gezeigt werden nur aggregierte Zahlen, die bereits
im App-Stand ausgewiesen sind. Keine Signale, keine Gewinnversprechen, keine
Anlageberatung. Vergangene aggregierte Ergebnisse sind keine Zusage für
zukünftige Ergebnisse.

## Aggregierter Stand (ehrlich gerahmt)

- 25 importierte Trades gesamt.
- Letzte 4 Wochen: 17 Trades, 82 % Regeltreue, +7,3 % Ergebnis.
- KW48: 100 % Regeltreue, +5,00 %.
- KW49: 67 % Regeltreue, +1,58 %.
- KW50: 75 % Regeltreue, +0,72 %.
- KW51: keine Trades. Das wird als „keine Trades“ gezeigt, nicht als 0 %
  Regeltreue und nicht als 0 % Ergebnis im Sinne einer Leistung.
- Aufteilung letzte 4 Wochen: EUR/USD +6,16 % bei 90 % Regeltreue und
  10 Trades; Gold +1,14 % bei 71 % Regeltreue und 7 Trades.

Jede Prozentzahl wird in der App immer mit Nenner (Anzahl Trades) und
Zeitraum gezeigt. Eine Prozentzahl ohne Nenner ist ein Darstellungsfehler.

## Stichprobengrenze

- 25 Trades gesamt und 17 Trades in den letzten 4 Wochen sind eine kleine
  Stichprobe. Daraus lassen sich keine belastbaren Aussagen über eine
  dauerhafte Gewinnquote, einen Erwartungswert oder zukünftige Ergebnisse
  ableiten.
- Aufteilungen wie EUR/USD mit 10 Trades und Gold mit 7 Trades sind noch
  kleiner. Unterschiede zwischen den Märkten können Zufall sein und werden
  nicht als bewiesene Stärke oder Schwäche dargestellt.
- Wochenwerte beruhen auf wenigen Trades je Woche. 100 % Regeltreue in einer
  Woche ist eine Prozessbeobachtung, kein Beweis für dauerhafte Disziplin.
- Das Journal misst Prozess und Ergebnis der importierten Trades. Es beweist
  keine Strategiequalität und ersetzt keine historische Prüfung der
  Intelligence-Methode.

## Datenmodell

Jeder importierte Trade ist ein Datensatz mit eindeutiger, unveränderlicher
ID. Korrekturen ändern nie die ID und löschen nie die Historie.

Pflichtfelder je Datensatz:

- `id`: eindeutige, unveränderliche Kennung des Trades. Wird beim ersten
  Import vergeben und bei erneutem Import wiedererkannt.
- `quelle`: Herkunft des Datensatzes, zum Beispiel Import aus dem
  Trading-Journal, mit Import-Zeitpunkt und Import-Batch-ID.
- `markt`: EUR/USD oder XAU/USD. Andere Werte werden beim Import abgelehnt
  und im Importbericht ausgewiesen, nicht still übernommen.
- `richtung`: Long oder Short, als interne Journal-Angabe. Wird nicht als
  Signal veröffentlicht.
- `ergebnis_prozent` und gegebenenfalls `ergebnis_r`: Ergebnis des Trades
  nach der im Journal festgelegten Definition. Definition und Kostenbasis
  stehen im Datenmodell und ändern sich nur versioniert.
- `regeltreue`: regelkonform oder Regelverstoß, mit Fehlerkategorie aus der
  Taxonomie unten, falls Verstoß.
- `prozessbewertung`: getrennte Bewertung von Entscheidungs- und
  Disziplinqualität, unabhängig vom Ergebnis.
- `zeitraum_zuordnung`: Kalenderwoche und Datum für die Aggregation, ohne
  Rohdaten in Review-Dokumenten zu veröffentlichen.
- `status`: aktiv, korrigiert oder gelöscht (Soft-Delete mit Grund).
- `historie`: jede Korrektur mit Zeitpunkt, altem Wert, neuem Wert und Grund.

Regeln:

- Keine doppelte Zählung: Derselbe Trade darf in keiner Aggregation zweimal
  vorkommen. Die ID ist der Schutz dagegen.
- Aggregationen rechnen nur über aktive Datensätze und weisen aus, wie viele
  Datensätze einbezogen wurden.
- Gelöschte Datensätze bleiben als Soft-Delete mit Grund nachvollziehbar und
  fallen aus allen Kennzahlen heraus.
- Schemaänderungen werden versioniert; alte Importe bleiben lesbar.

## Fehler-Taxonomie

Jeder Regelverstoß bekommt genau eine Hauptkategorie. Die Kategorien
beschreiben Prozessfehler, keine Marktprognosen.

- **Setup-Fehler:** Trade ohne gültiges Setup oder gegen die eigenen
  Setup-Bedingungen.
- **Risiko-Fehler:** Risiko pro Trade oder Gesamtrisiko über der eigenen
  Grenze.
- **News-Fehler:** Trade in einer selbst definierten News-Sperrzeit oder ohne
  Prüfung wichtiger Termine.
- **Stop-Fehler:** Stop geweitet, entfernt oder nicht gesetzt.
- **Einstiegs-Fehler:** Einstieg ohne Bestätigung nach eigener Regel, zum
  Beispiel hinterhergelaufen.
- **Ausstiegs-Fehler:** Vorzeitiger oder verspäteter Ausstieg gegen die eigene
  Regel.
- **Überhandeln:** Mehr Trades als die eigene Tagesgrenze erlaubt oder
  Trades aus Frust beziehungsweise Langeweile.
- **Dokumentations-Fehler:** Trade nicht oder falsch dokumentiert, fehlende
  Pflichtfelder.
- **Sonstiger Regelverstoß:** Nur mit Freitext-Begründung; wird regelmäßig
  geprüft, ob eine neue Kategorie nötig ist.

Regeltreue ist der Anteil regelkonformer Trades an allen Trades im Zeitraum.
Der Nenner wird immer mit angezeigt.

## Getrennte Prozess- und Ergebnisbewertung

- **Ergebnisbewertung:** Ergebnis in Prozent und, falls definiert, in R.
  Beantwortet nur: Was kam heraus?
- **Prozessbewertung:** Regeltreue, Fehlerkategorien und
  Entscheidungsqualität. Beantwortet: Wurde nach den eigenen Regeln
  gehandelt?
- Ein Gewinn mit Regelverstoß ist ein Prozessfehler mit gutem Ausgang und
  wird so gezeigt, nicht als Erfolg gefeiert.
- Ein Verlust mit regelkonformem Prozess ist ein korrekter Prozess mit
  schlechtem Ausgang und wird nicht als Disziplinfehler gezählt.
- Die Hauptzahl des Dashboards ist die Regeltreue mit Nenner, nicht das
  Ergebnis. Das Ergebnis steht daneben, nicht darüber.

## Fehlercluster nur aus aggregierten echten Zahlen

- Fehlercluster werden ausschließlich aus den echten, aggregierten
  Importdaten gebildet: Anzahl je Fehlerkategorie mit Nenner und Zeitraum.
- Es werden keine Cluster erfunden, keine Beispiel-Trades konstruiert und
  keine Kategorien mit Zahlen gefüllt, die nicht aus dem Import stammen.
- Solange die Verteilung der Fehlerkategorien nicht als aggregierte echte
  Zahl ausgewiesen ist, bleibt dieses Dokument an dieser Stelle bewusst ohne
  Zahlen. Die bekannten Aggregate sind Regeltreue und Ergebnis je Woche und
  je Markt (siehe oben); daraus allein lässt sich keine Fehlerverteilung
  ableiten.
- Cluster mit sehr kleiner Anzahl werden als kleine Stichprobe
  gekennzeichnet und nicht zu Handlungsanweisungen aufgeblasen.

## Nenner und Stichprobe in jeder Anzeige

- Gesamt: 25 Trades.
- Letzte 4 Wochen: 17 Trades.
- EUR/USD letzte 4 Wochen: 10 Trades. Gold letzte 4 Wochen: 7 Trades.
- Wochen ohne Trades (KW51) zeigen „keine Trades“ statt Prozentwerten.
- Jede Kennzahl nennt Zeitraum, Anzahl Trades und ob korrigierte oder
  gelöschte Datensätze ausgeschlossen wurden.

## Testprotokoll

Status ehrlich: getestet nur mit Beleg, sonst nicht getestet oder blockiert.

| Test | Erwartung | Status | Beleg / nächster Schritt |
|---|---|---|---|
| Import ohne Konflikte | Alle Datensätze mit eindeutigen IDs übernommen, Zählung stimmt mit Quelle überein | nicht getestet | Testimport mit bekannter Anzahl ausführen und Zählung protokollieren |
| Importkonflikt: gleiche ID, gleiche Werte | Kein Duplikat, keine doppelte Zählung in Aggregationen | nicht getestet | Doppelimport desselben Batches testen |
| Importkonflikt: gleiche ID, abweichende Werte | Konflikt wird gemeldet, nicht still überschrieben; Entscheidung mit Historie | nicht getestet | Konfliktfall konstruieren und Verhalten protokollieren |
| Korrektur eines Datensatzes | Alter und neuer Wert in Historie, Aggregationen rechnen neu, ID unverändert | nicht getestet | Korrektur an Testdatensatz ausführen |
| Backup | Vollständige Sicherung inklusive Historie und Soft-Deletes | nicht getestet | Backup erstellen und Inhalt gegen Zählung prüfen |
| Restore | Wiederherstellung auf leerem Stand ergibt identische Aggregate | nicht getestet | Restore in Testumgebung, Aggregate vergleichen |
| Export | Export enthält alle Pflichtfelder und IDs, keine doppelten Datensätze | nicht getestet | Export erzeugen und gegen Datenmodell prüfen |
| Löschung (Soft-Delete) | Datensatz fällt aus Kennzahlen, Grund und Historie bleiben, keine Rohdaten in Reviews | nicht getestet | Testdatensatz löschen und Aggregate prüfen |
| Endgültige Löschung | Auf Verlangen vollständige Entfernung inklusive Backups nach festgelegter Frist | nicht getestet | Verfahren und Frist festlegen, dann testen |
| Live-Sync mit Notion | Neue Trades fließen automatisch ein | blockiert | Keine Live-Notion-Sync vorhanden; Importweg bleibt ehrlicher Stand, bis Sync gebaut und getestet ist |
| Aggregation KW ohne Trades | „keine Trades“ statt 0 % | nicht getestet | KW51-Anzeige auf dem Handy prüfen |
| Prozentzahl ohne Nenner | Darf nirgends vorkommen | nicht getestet | Alle Journal-Anzeigen auf Nenner und Zeitraum prüfen |

## Sicherheit und Privatsphäre

- Journal-Rohdaten bleiben intern. Review-, Abnahme- und GitHub-Dokumente
  enthalten nur Aggregate mit Nenner und Zeitraum.
- Keine Zugangsdaten, keine Notion-Interna und keine privaten Notizen in
  Dokumenten oder Screenshots für die Prüfung.
- Screenshots für die Handy-Abnahme werden so gewählt, dass sie keine
  einzelnen Trades mit Preisen oder Notizen zeigen, oder sie bleiben intern.
- Zugriff auf Import, Korrektur, Export und Löschung ist auf den Eigentümer
  beschränkt; jede Änderung steht in der Historie.
- Vor einem Verkauf müssen Datenschutz, Löschverfahren und Nutzerkonten
  rechtlich geprüft und umgesetzt sein. Bis dahin wird nichts davon
  vorgetäuscht.


## Nachrechnung und Testprotokoll 14.12.2026

Ausführbar: `tests/journal-tests.ts`, Ergebnis
`ergebnisse/journal-test-ergebnis-2026-12-14.json`. Nachgerechnet aus der
Importdatei, nur Aggregate, keine privaten Rohdaten in dieser Datei:
25 Trades gesamt, Ergebnissumme +11,8 Prozentpunkte, 12 Gewinne, 12 Verluste,
1 Break-even, Gewinnquote 48,0 % (12 von 25), Regeltreue 75,0 % (18 von 24
beantworteten Plan-Feldern), dokumentierter Regelbruch 6 von 25 (24,0 %).
Letzte vier Wochen KW48 bis KW51: 17 Trades, +7,3 Prozentpunkte, Regeltreue
82,4 % (14 von 17), Gewinnquote 47,1 % (8 von 17). EUR/USD letzte vier
Wochen +6,16 Prozentpunkte, Regeltreue 90,0 % (9 von 10). Gold +1,14
Prozentpunkte, Regeltreue 71,4 % (5 von 7). Wochen: KW48 100 % (7 von 7),
+5,00; KW49 66,7 % (4 von 6), +1,58; KW50 75,0 % (3 von 4), +0,72; KW51
keine Trades, Regeltreue nicht auswertbar, nicht 0 %. Diese Zahlen stimmen
mit dem Abnahme-Board überein. Fehlercluster: Nenner 25 Trades, 6
dokumentierte Regelbrüche; eine belastbare Cluster-Kategorisierung ist als
Feld in der App nicht bewiesen und wird hier nicht erfunden.

Synthetisches Testprotokoll (Soll-Modell, keine echten Daten): Import ohne
Konflikte, Importkonflikt gleiche Werte, Importkonflikt abweichende Werte,
Korrektur mit Historie, Backup, Restore, Export, Soft-Delete und
endgültige Löschung wurden als ausführbares Modell getestet, 8 von 8
bestanden. Ehrliche Grenze: Das beweist das Soll-Verhalten, nicht die
App-Implementierung. App-Import, Backup, Restore, Export und Löschung
bleiben unbewiesen, bis sie in der App selbst mit Testdatensätzen ausgeführt
und protokolliert sind. Live-Sync mit Notion bleibt blockiert beziehungsweise
nicht vorhanden.
