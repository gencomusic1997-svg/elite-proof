# Rick-Demo – Readiness, Regelwerk und Freigabe

Stand: 14.12.2026. Rick ist ein Demo-Beobachtungssystem in ELITE PROOF
Intelligence, nur für EUR/USD und XAU/USD. Nutzer beobachten nur. Keine
Signale, keine Gewinnversprechen, keine Anlageberatung, kein Copy-Trading,
keine Fake-Trades. Nicht-Handeln ist eine Leistung, kein Mangel. Verluste
werden sichtbar gezeigt.

Aktueller Stand: 100.000 Demo-Startkapital, null Trades, Beobachtungsphase,
Regelbuch 1.0 seit 14.12.2026, Ledger-Gleichung ok, No-Trade wegen
News-Sperrzeit Musalem dokumentiert, Prüfungen um 08:30, 14:30 und 22:20 Uhr
Europe/Berlin.

**Blocker: Belastbare Kursdaten mit Spread und Kosten fehlen. Ohne diese
Daten und ohne ausdrückliche Freigabe durch Özcan findet keine
Demo-Ausführung mit Orders statt.**

## Regelwerk (Regelbuch 1.0, seit 14.12.2026)

- Ein einziges Setup: makroausgerichtete Trendfortsetzung nach Rücklauf.
  Kein zweites Setup ohne neue Regelbuch-Version.
- Märkte: nur EUR/USD und XAU/USD. Kein anderer Markt, auch nicht testweise.
- Handelsfenster: nur London- und New-York-Session, Hauptfenster
  Überlappung ungefähr 14 bis 17 Uhr Europe/Berlin. Keine Trades außerhalb
  der definierten Fenster.
- Makro-Bias: Richtung nur im Einklang mit der fundamentalen Einordnung aus
  der Intelligence (Zustände unterstützend, neutral, gemischt, belastend).
  Bei gemischter oder neutraler Lage kein Trade, sofern das Regelbuch keine
  ausdrücklich benannte Ausnahme enthält.
- News-Sperrzeiten: Vor und nach wichtigen Terminen (High-Impact) gilt eine
  Sperrzeit, in der keine Order eröffnet wird. Die Sperrzeit ist Teil des
  Regelwerks, nicht Ermessen. Der dokumentierte No-Trade wegen
  News-Sperrzeit Musalem ist das Referenzbeispiel für korrektes Verhalten.
- Harter Stop unverrückbar: Stop wird vor Eröffnung festgelegt und nie
  geweitet. Kein Martingale, kein Averaging, kein Nachkaufen gegen die
  Position.
- Keine Wochenend-Positionen: Positionen werden vor dem Wochenende
  geschlossen oder gar nicht erst eröffnet, wenn sie über das Wochenende
  laufen müssten.
- Kein erzwungener erster Trade: Null Trades ist ein zulässiger und
  ehrlicher Zustand, solange kein Setup alle Bedingungen erfüllt.
- Jede Entscheidung wird dokumentiert, auch No-Trades (siehe Protokoll).
- Exakte Einstiegs-, Stop- und Zielpreise werden erst nach dem Schließen
  einer Position gezeigt, damit die Anzeige nicht als Signal gelesen werden
  kann. Keine Kopieren-Funktion, keine Pushs mit Trade-Richtung.
- Regeländerungen nur als neue Version mit Datum, Begründung und
  Gültigkeitsbeginn. Keine rückwirkende Änderung zur Rechtfertigung eines
  Ergebnisses.

## Risiko, Tages- und Wochenlimits

Startphase:

- Risiko pro Trade: 0,25 % des Demo-Kapitals.
- Maximal offenes Gesamtrisiko: 0,5 % des Demo-Kapitals.
- Maximal drei Trades pro Tag.
- Tagesverlust-Grenze: Wird die im Regelbuch festgelegte Tagesverlust-Grenze
  erreicht, endet der Handelstag. Keine weiteren Trades, keine Erhöhung des
  Risikos zum Aufholen.
- Wochenlimit: Wird die im Regelbuch festgelegte Wochenverlust-Grenze
  erreicht, endet die Handelswoche. Die Grenze wird vor der ersten Ausführung
  als konkreter Wert im Regelbuch versiegelt und hier eingetragen; bis dahin
  gilt die Beobachtungsphase.
- Endgrenze: Equity 90.000. Bei Erreichen oder Unterschreiten stoppt das
  System vollständig und wird ausgewertet, nicht neu gestartet oder
  aufgefüllt, um die Bilanz zu schönen.
- Risikoerhöhung ist keine Belohnung für Gewinne: Eine Erhöhung über die
  Startphase hinaus braucht eine neue Regelbuch-Version und die Freigabe
  durch Özcan.

Ehrliche Kennzeichnung: Solange Tages- und Wochenverlust-Grenzen nicht als
konkrete Werte im Regelbuch versiegelt und technisch erzwungen sind, ist die
Readiness nicht erfüllt, auch wenn die Prozentwerte für Trade-Risiko bereits
feststehen.

## Drawdown-Definition

- Drawdown ist der Rückgang der Equity vom bisherigen Höchststand
  (High-Water-Mark) bis zum aktuellen Stand, gemessen auf geschlossener und
  offener Equity, inklusive Kosten.
- Ausgewiesen werden: aktueller Drawdown in Prozent und absolut, maximaler
  Drawdown seit Start, Zeitpunkt des Höchststands und des Tiefpunkts.
- Die Endgrenze Equity 90.000 entspricht einem Drawdown von 10 % auf das
  Startkapital von 100.000 und ist ein harter Stopp, keine Richtlinie.
- Drawdown wird nie durch Neueinzahlung, Neustart oder Weglassen von Kosten
  zurückgesetzt. Ein Neustart wäre ein neues Konto mit neuer Historie und
  müsste als solches gekennzeichnet werden.
- Ledger-Gleichung: Startkapital plus realisierte Ergebnisse minus Kosten
  plus offene Positionen gleich Equity. Die Gleichung muss jederzeit
  aufgehen; der aktuelle Stand ist „ok“ bei null Trades. Jede Abweichung ist
  ein Stopp-Grund bis zur Klärung.

## Kosten, Spread und Slippage

Annahmen müssen vor der ersten Demo-Ausführung schriftlich festgelegt und in
jeder Simulation angewendet werden. Ohne belastbare Kursdaten sind diese
Annahmen nicht prüfbar; deshalb bleibt die Ausführung blockiert.

Festzulegen und zu versiegeln:

- Datenquelle: Anbieter, Lizenz, Instrumentendefinition für EUR/USD und
  XAU/USD, Zeitstempel-Genauigkeit und Zeitzone.
- Spread: Annahme je Markt und Session, inklusive Ausweitung um wichtige
  Termine. Kein Handel zu einem Spread von null.
- Slippage: Annahme für Einstieg und Stop-Ausführung, inklusive
  News-Situationen, in denen Slippage typischerweise höher ist. Die
  News-Sperrzeit reduziert, ersetzt aber nicht die Slippage-Annahme.
- Kommission und Finanzierungskosten: Falls das simulierte Konto Kosten
  vorsieht, werden sie je Trade gebucht. Falls nicht, steht das ausdrücklich
  im Regelbuch.
- Ausführungsmodell: Zu welchem Kurs eine Order als gefüllt gilt, wie
  Teilausführungen und Ablehnungen behandelt werden und wie Lücken
  (Gaps) gebucht werden.
- Kosten werden im Ledger je Trade ausgewiesen und in Ergebnis, Drawdown und
  R-Multiplen eingerechnet. Ergebnisse ohne Kosten werden nicht gezeigt.

Solange Datenquelle und Kostenmodell nicht versiegelt und getestet sind,
werden keine Orders simuliert und keine Ergebnisse behauptet. Beobachtung
und No-Trade-Protokoll laufen weiter.

## No-Trade-Protokoll

Jede Prüfung (08:30, 14:30 und 22:20 Uhr Europe/Berlin) erzeugt einen
Eintrag, auch ohne Trade:

- Datum, Uhrzeit Europe/Berlin und Prüfungsart (morgens, Überlappung,
  abends).
- Markt oder Märkte geprüft: EUR/USD, XAU/USD.
- Fundamentale Einordnung je Markt mit Zustand und Bruchbedingung.
- Setup-Bedingungen einzeln: erfüllt oder nicht erfüllt, mit Grund.
- Entscheidung: Trade-Kandidat oder No-Trade.
- Bei No-Trade: konkreter Grund, zum Beispiel News-Sperrzeit, gemischte
  Makro-Lage, kein Rücklauf, außerhalb des Handelsfensters, Limit erreicht.
  Referenz: dokumentierter No-Trade wegen News-Sperrzeit Musalem.
- Nächste Prüfung oder nächster entscheidender Termin.
- Nachbesprechung am Tagesende: War die Entscheidung regelkonform? Getrennt
  von der Frage, ob ein Trade gewonnen hätte. Verpasste Gewinne sind kein
  Regelverstoß.

No-Trades werden in der App sichtbar gezeigt und zählen als
Prozessleistung. Ein leerer Tag ohne Einträge ist ein Fehler, kein ruhiger
Tag.

## Readiness-Checkliste vor erster Demo-Ausführung

Alle Punkte müssen erfüllt und belegt sein. Ein offener Punkt bedeutet:
weiter Beobachtungsphase.

- [ ] Belastbare Kursdaten für EUR/USD und XAU/USD mit Spread, Lizenz und
      Zeitstempel-Genauigkeit vorhanden und dokumentiert. **Aktuell
      blockiert.**
- [ ] Kostenmodell (Spread, Slippage, Kommission, Finanzierung) schriftlich
      versiegelt und in der Simulation angewendet.
- [ ] Ausführungsmodell (Füllkurs, Teilausführung, Ablehnung, Gaps)
      festgelegt und getestet.
- [ ] Regelbuch-Version mit allen Grenzwerten versiegelt: Risiko pro Trade,
      offenes Gesamtrisiko, maximal drei Trades pro Tag, Tagesverlust-Grenze,
      Wochenverlust-Grenze, Endgrenze Equity 90.000, News-Sperrzeiten,
      Handelsfenster.
- [ ] Limits technisch erzwungen, nicht nur beschrieben: Test, dass ein
      vierter Trade, ein Trade in der Sperrzeit und ein Trade nach Erreichen
      der Tagesgrenze abgelehnt werden.
- [ ] Ledger-Gleichung unter simulierten Testbuchungen geprüft, inklusive
      Kosten und offener Positionen.
- [ ] Drawdown-Anzeige nach Definition oben getestet.
- [ ] No-Trade-Protokoll über mehrere Handelstage vollständig und ohne
      Lücken geführt.
- [ ] Anzeige-Regeln geprüft: exakte Preise erst nach Schließen, keine
      Kopieren-Funktion, keine Pushs mit Richtung, Verluste sichtbar.
- [ ] Abbruchregeln getestet: Stopp bei Equity 90.000, Stopp bei
      Ledger-Abweichung, Stopp bei Datenausfall.
- [ ] Handy-Abnahme der Rick-Ansicht durch Özcan.
- [ ] Ausdrückliche Freigabe durch Özcan zur ersten Demo-Ausführung
      (siehe unten).

## Freigabe durch Özcan

Die erste Demo-Ausführung braucht eine ausdrückliche Freigabe durch Özcan.
Sie gilt nur für die dann versiegelte Regelbuch-Version, das versiegelte
Kostenmodell und die benannte Datenquelle. Änderungen an einer dieser drei
Grundlagen brauchen eine neue Freigabe.

Freigabe-Protokoll (auszufüllen, nicht vorwegnehmen):

- Regelbuch-Version: –
- Datenquelle und Lizenz: –
- Kostenmodell-Version: –
- Readiness-Checkliste vollständig erfüllt am: –
- Freigegeben durch Özcan am: –
- Geltungsbereich und Einschränkungen: –

Solange dieses Protokoll leer ist, bleibt Rick in der Beobachtungsphase:
100.000 Demo, null Trades, Prüfungen und No-Trade-Protokoll laufen, keine
Orders werden simuliert.


## Ehrlicher Stand 14.12.2026 nach neuer ChatGPT-Prüfung

Rick bleibt in der Beobachtungsphase: 100.000 Demo, null Trades, ein
dokumentierter No-Trade wegen News-Sperrzeit um die Rede von Fed-Mitglied
Musalem, nächste Prüfung im Screenshot 22:20 Uhr. Es gibt keine Fake-Trades
und keine Order-Simulation, weil belastbare Preisdaten mit Spread und Kosten
fehlen. Die Ledger-Gleichung ist nur im Nullfall sichtbar, nicht durch
Testbuchungen mit Kosten und offenen Positionen bewiesen; die frühere
Board-Angabe „getestet“ ist korrigiert.

Zu versiegeln, bevor irgendeine Ausführung auch nur simuliert wird:
Datenquelle und Lizenz, Preisart (Bid/Ask/Mid), Spread-Modell je Markt und
Session, Kosten und Slippage, Ausführungszeit und Latenz, Limits (0,25 %
Start-Risiko, maximal 0,5 % offen, maximal drei Trades pro Tag,
Tagesverlust-Grenze, harter Stopp bei 90.000), News-Sperrzeiten,
No-Trade-Protokoll über mehrere Handelstage ohne Lücken und die
Anzeige-Regel, dass exakte Preise erst nach dem Schließen sichtbar sind.
Keiner dieser Punkte ist versiegelt. Freigabe durch Özcan steht aus.
