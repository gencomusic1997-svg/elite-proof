# ELITE PROOF Intelligence – App Review

Stand: 14. Dezember 2026. Diese Dokumentation beschreibt den aktuellen internen Produktstand, damit Aufbau, Design und Funktionen hinter dem Produkt geprüft und optimiert werden können. Sie enthält keine Zugangsdaten, keine privaten Journal-Rohdaten und keine erfundenen Nutzerzahlen.

## Produktidee

ELITE PROOF Intelligence ist eine fokussierte Marktintelligenz-App nur für EUR/USD und XAU/USD (Gold). Leitgedanke: „In 90 Sekunden wissen, was heute zählt.“ Die App soll berufstätigen Tradern mit eigener Strategie helfen, die fundamentale Lage schnell zu verstehen, statt Schlagzeilen, Kurse und Chart-Analysen zu sammeln.

Verbindliche Grenzen: keine Signale, keine Gewinnversprechen, keine Anlageberatung, kein Telegram, keine Fake-Aktivität. Analysen trennen Tatsache, Erwartung und Interpretation und nennen Bruchbedingungen.

## Zielgruppe

Berufstätige erwachsene EUR/USD- und Gold-Trader mit eigener Strategie, Kapital oder Prop-Challenge, wenig Zeit und Makro als Schwäche. Nicht Kernzielgruppe: Signal-Sucher, Scalper und Challenge-Gambler.

## Tabs und Funktionen

### Heute
Vollbild-Hauptquartier als ruhige Bühne. Kompakte Glas-Elemente an den Rändern: oben links fester nächster wichtiger Termin mit Datum, Uhrzeit Europe/Berlin, Live-Countdown in Tagen, Stunden, Minuten und Sekunden sowie aktive Session; oben rechts EUR/USD und XAU/USD mit Asset-Badge, Richtung nur als farbiger Pfeil und Trenddauer; unten links Zonen-Status mit Detail-Panel; unten rechts drei Audio-Memos. Darunter Feed Intelligence und Feed.

### Trend
Fundamentale Trend-Einordnung je Markt: Richtung, ein Grund-Satz, Trenddauer, Bruchbedingung und nächster entscheidender Termin. Makro-Logik wirkt intern und wird nicht als Lehrtext-Wand gezeigt.

### Journal
Fortschritts-Dashboard ohne Trade-Eingabe und ohne Kalender. Regeltreue als Hauptzahl, Ergebnis, Trades, Gewinnquote, Vergleich der letzten vier Wochen und Aufteilung EUR/USD und Gold. Grundlage sind importierte Trades; eine laufende Live-Synchronisation mit Notion besteht technisch noch nicht und wird nicht vorgetäuscht.

### Lernen
Zonen Anleitung, Trading-Grundkurs mit acht Lektionen und Videos, Makro-Logik-Lektion und Trading Checkliste. Die Zonen Anleitung enthält nur die Inhalte des Gründers und ist kostenlos.

### Rick
Beobachtungs-Tab: Rick tradet ein Demo-Konto mit 100.000 Startkapital nach eingefrorenem Regelbuch Version 1.0 vom 14.12.2026, Nutzer beobachten nur. Start mit null Trades, kein erzwungener erster Trade, jede Entscheidung inklusive No-Trade dokumentiert. Exakte Einstieg-, Stop- und Zielpreise erst nach dem Schließen, keine Kopieren-Funktion, keine Pushs mit Trade-Richtung.

## Feed und Feed Intelligence

Der Feed zeigt nur EUR/USD- und Gold-relevante fundamentale Meldungen in einfacher Sprache: neu, warum, Trend, Bruchbedingung, Termin, Quelle und Zeit, maximal 120 Wörter, keine Kurse oder Chart-Analyse. Feed Intelligence ist eine eigene Logik in der App: Sie überwacht den Feed, erkennt Muster und zeigt kompakt die künftige Auswirkung auf EUR/USD und XAU/USD nur als Pfeile mit kurzem Grund.

## Audio-Zyklus

- 08:00 Uhr Morning Brief an Handelstagen, ungefähr 90 Sekunden, Hosts Max und Tina, KI-Offenlegung, nur EUR/USD und Gold fundamental.
- News-Update mittags beziehungsweise nur bei wichtigen News, wenn es wirklich Neues gibt.
- Tagesabschluss abends über die EUR/USD- und Gold-Folge um 20:00 Uhr.
Jeder Bericht hat eine Aufgabe und wiederholt die anderen nicht.

## Makro-Logik

Arbeitsmarkt und Inflation verändern Zinserwartungen von Fed und EZB; daraus entsteht die Wirkung auf EUR/USD und XAU/USD. Entscheidend sind Überraschung gegen Prognose, Revisionen und was bereits eingepreist ist. Die Fed beachtet Inflation und Beschäftigung, die EZB vor allem Preisstabilität. Gold hat zusätzlich eine eigene Kette aus Dollar, Realrenditen und Sicherheitsnachfrage. Wichtigste Arbeitsmarktdaten: Unemployment Rate, Nonfarm Payrolls und Average Hourly Earnings, zusammen gelesen.

## Rick-Demo-Regelwerk

Ein Setup: makroausgerichtete Trendfortsetzung nach Rücklauf, nur London und New York, Hauptfenster Überlappung ungefähr 14 bis 17 Uhr Berlin. Risiko Startphase 0,25 Prozent pro Trade, maximal 0,5 Prozent offen gesamt, maximal drei Trades pro Tag, Tagesverlust-Pausen, News-Sperrzeiten, harter Stop unverrückbar, kein Martingale, kein Averaging, keine Wochenend-Positionen, Endgrenze Equity 90.000. Ehrliche Grenze: Belastbare Kursdaten mit Spread und Kosten fehlen noch, deshalb Beobachtungsphase ohne vorgetäuschte Orders.

## Designsystem

Dunkles, rauchiges Blur-Glas wie das Muse-Menü unter den Tabs: starke Hintergrund-Unschärfe, Bild scheint getönt durch, weiße Symbole, aktiver Bereich als dunklere Kapsel, keine hellen Ränder, kein Glanz, keine 3D-Effekte. Proportionen nach Rom-Referenz: kleine feine Elemente an den Rändern, viel freie Bildmitte, einheitliches Raster, gleiche Außenabstände, fluchtende Spalten, feine Typografie mit klarer Hierarchie, schlanke Kopfzeile und Tab-Leiste. Keine Smileys, Asset-Badges wie TradingView, Richtung nur als Pfeil ohne Wort.

## Architektur und Datenflüsse

Interne Fullstack-App mit Tabs Heute, Trend, Journal, Lernen und Rick. Kalender mit High- und Medium-Impact-Terminen, Ist, Prognose und Vorwert, kurzen Erklärungen „Warum wichtig“ und „Was passiert“. Sessions Tokio/Asia, London und New York mit echten Zeitzonen. Zonen aus öffentlichen Kursdaten mit Status, Stand und Quelle; ohne lizenzierten Datenfeed keine erfundenen Live-Werte. Automationen: Morning Brief werktags 08:00 Uhr, Abendfolge 20:00 Uhr als Tagesabschluss, Rick-Prüfungen morgens, in der Überlappung und abends, Feed-Aktualisierung stündlich.

## Offene Punkte und ehrliche Grenzen

- Handy-Abnahme der aktuellen Proportionen steht aus.
- News-Update-Automation ist noch nicht eingerichtet.
- Podcast-Archiv-Einträge sind offen.
- Keine laufende Live-Synchronisation Journal zu Notion.
- Rick ohne belastbare Kursdaten nur Beobachtungsphase.
- Vor Verkauf offen: Domain, Impressum, Datenschutz, AGB, Nutzerkonten, echte Zahlung, lizenzierter Datenfeed, Rechtsprüfung.
- Geschäftsmodell-Test: 49 Euro für 30 Tage ohne automatische Verlängerung, erst Nachfrage und Zahlung beweisen, dann App härten.

## Fragen an die Prüfung

1. Wo wirkt Design oder Struktur noch amateurhaft, und welche konkreten Maße, Abstände und Hierarchien machen es professionell?
2. Welche Intelligence-Logik ist wirklich differenzierend, und welche ist nur Spielerei?
3. Was ist die richtige Reihenfolge: erst Beispielanalysen und Nachfrage, dann Pilot, dann App – oder umgekehrt?
4. Welche Messgrößen beweisen, dass Nutzer die App wirklich brauchen?

## Stand nach Team-Plan-Umsetzung, 14.12.2026

Nach dem Teamgespräch Rick und ChatGPT (Produkt 7/10, Design 8/10, Intelligence
5/10, Kernsatz: Research zuerst, Intelligence vor Inszenierung) wurde umgesetzt:

- Produktvertrag eingefroren: nur EUR/USD und XAU/USD, Research zuerst, keine
  Signale, Heute vor allen anderen Tabs, Messgrößen Verständnis, Datenqualität,
  nachvollziehbare Aussagen, Prozessqualität und Vertrauen.
- Heute als Referenzscreen gehärtet: Rom-System mit Achsen, freier Mitte,
  kontrollierten Randzonen, sichtbaren Datenzuständen neu, veraltet,
  widersprüchlich und fehlend.
- Intelligence geschärft: EUR/USD getrennt über Fed, EZB und Zinsdifferenz, Gold
  getrennt über Realrenditen, Dollar und Sicherheitsnachfrage. Zustände
  unterstützend, neutral, gemischt und belastend statt Scheingenauigkeit, jede
  Einschätzung mit Quelle, Zeitstempel, Gegentreiber, Datenfrische und
  Bruchbedingung.
- Feed Intelligence als Pipeline: Quellenhierarchie, Duplikate entfernen, Themen
  bündeln, Relevanz, Überraschung gegen Prognose, Revisionen, Verfallszeit und
  Widerspruchserkennung.
- Historische Prüfung vorbereitet: Auswahlkriterien für zehn historische
  Makroereignisse schriftlich eingefroren, bevor Ergebnisse angesehen werden,
  Bewertungsraster für Richtung, Begründung, Bruchbedingung und Datenqualität.
- Rick und Journal gehärtet: Nicht-Handeln als Leistung sichtbar, Kennzahlen nur
  mit Stichprobe, Rückgang, Kosten, R und Prozessqualität; Journal trennt
  Ergebnis von Entscheidungs- und Disziplinqualität und zeigt Fehlercluster.
- Audio-Kern: Morning Brief als Kern, News-Update nur ereignisabhängig,
  Tagesabschluss nur bei Mehrwert.

Offen bleibt: belastbare Kursdaten für Ricks Order-Simulation, Auswertung der
zehn historischen Ereignisse, Handy-Abnahme und die rechtlichen und
geschäftlichen Punkte vor einem Verkauf.
