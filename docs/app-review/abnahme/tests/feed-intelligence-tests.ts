/* Ausführbare Feed-Testfälle gegen die echte Engine.
   Alle Eingaben sind klar gekennzeichnete synthetische TESTDATEN,
   keine echten News. Lauf: bun tests/feed-intelligence-tests.ts
   Exit 1, solange ein Soll nicht erreicht ist (ehrlicher Rot-Stand). */
import { analyzeFeed, scoreNews, type FeedUnitInput } from "../../ts-spaces/forex-radar/server/src/intelligence";

const NOW = Date.parse("2026-12-14T12:00:00Z");
const iso = (hAgo: number) => new Date(NOW - hAgo * 3_600_000).toISOString();
let seq = 0;
const unit = (p: Partial<FeedUnitInput>): FeedUnitInput => ({
  title: `TESTDATEN Meldung ${++seq} Fed Zinsen Eurozone`,
  category: "Test", kicker: "Test", body: "TESTDATEN",
  eurEffect: "neutral", goldEffect: "neutral",
  sourceName: "Federal Reserve", publishedAt: iso(1), ...p,
});
type Case = { id: string; name: string; eingabe: string; soll: string; ist: string; pass: boolean; beleg: string };
const cases: Case[] = [];
const add = (id: string, name: string, eingabe: string, soll: string, ist: string, pass: boolean) =>
  cases.push({ id, name, eingabe, soll, ist, pass, beleg: "bun tests/feed-intelligence-tests.ts, synthetische TESTDATEN, Engine intelligence.ts" });

// 1 Duplikat
{
  const a = unit({ title: "TESTDATEN Fed haelt Zinsen unveraendert Eurozone", eurEffect: "positiv" });
  const r = analyzeFeed([a, { ...a }, { ...a }], NOW);
  add("F01", "Duplikat", "3x identische TESTDATEN-Meldung, positiv", "1 wirksamer Eintrag, duplicatesRemoved=2, positive=1",
    `duplicatesRemoved=${r.duplicatesRemoved}, positive=${r.eur.positive}, basedOn=${r.eur.basedOn}`,
    r.duplicatesRemoved === 2 && r.eur.positive === 1);
}
// 2 Widerspruch
{
  const r = analyzeFeed([
    unit({ title: "TESTDATEN Fed Zinsen alpha positiv", eurEffect: "positiv" }),
    unit({ title: "TESTDATEN Fed Zinsen beta negativ", eurEffect: "negativ" }),
  ], NOW);
  add("F02", "Widerspruch", "2 TESTDATEN gleiches Thema, positiv und negativ", "Widerspruch benannt, Zustand gemischt",
    `contradictions=${JSON.stringify(r.contradictions)}, state=${r.eur.state}`,
    r.contradictions.length > 0 && r.eur.state === "gemischt");
}
// 3 Revision
{
  const r = analyzeFeed([unit({ title: "TESTDATEN Arbeitsmarkt Revision korrigiert", body: "TESTDATEN Wert revidiert, nach unten korrigiert" })], NOW);
  add("F03", "Revision", "1 TESTDATEN mit Revision im Text", "revisions=1, alte Einschaetzung in Historie korrigiert (nicht nur Zaehler)",
    `revisions=${r.revisions}, Historie-Feld vorhanden=${"history" in r}`,
    r.revisions === 1 && "history" in r);
}
// 4 Verfallszeit
{
  const r = analyzeFeed([unit({ title: "TESTDATEN Fed alt positiv", eurEffect: "positiv", publishedAt: iso(24 * 8) })], NOW);
  add("F04", "Verfallszeit", "1 TESTDATEN, 8 Tage alt, positiv", "expired=1, keine Zustandswirkung (positive=0)",
    `expired=${r.expired}, positive=${r.eur.positive}, state=${r.eur.state}`,
    r.expired === 1 && r.eur.positive === 0);
}
// 5 Fehlende Daten
{
  const r = analyzeFeed([unit({ title: "TESTDATEN ohne Quelle positiv", eurEffect: "positiv", sourceName: "" })], NOW);
  add("F05", "Fehlende Daten", "1 TESTDATEN ohne Quelle, positiv", "Keine Zustandswirkung ohne Pflichtfeld Quelle (positive=0, state neutral)",
    `missingSource=${r.missingSource}, positive=${r.eur.positive}, state=${r.eur.state}`,
    r.eur.positive === 0 && r.eur.state === "neutral");
}
// 6 Veraltete / ungueltige Daten
{
  const r = analyzeFeed([unit({ title: "TESTDATEN kaputtes Datum positiv", eurEffect: "positiv", publishedAt: "kein-datum" })], NOW);
  add("F06", "Veraltete Daten", "1 TESTDATEN mit ungueltigem Zeitstempel, positiv", "Als nicht belegbar ausgeschlossen, positive=0",
    `expired=${r.expired}, relevant=${r.relevant}, positive=${r.eur.positive}, state=${r.eur.state}`,
    r.eur.positive === 0);
}
// 7 Prognose gegen Ist
{
  const over = scoreNews({ title: "TESTDATEN US Inflation CPI", currencies: "USD", impact: "hoch", actual: "3,5 %", expectation: "3,0 %" });
  const under = scoreNews({ title: "TESTDATEN US Inflation CPI", currencies: "USD", impact: "hoch", actual: "2,5 %", expectation: "3,0 %" });
  const none = scoreNews({ title: "TESTDATEN US Inflation CPI", currencies: "USD", impact: "hoch", actual: "3,5 %", expectation: "" });
  add("F07", "Prognose gegen Ist", "TESTDATEN CPI Ist 3,5/2,5 gegen Prognose 3,0 und ohne Prognose",
    "Entgegengesetzte EUR-Wirkung; ohne Prognose keine Ueberraschungsaussage (computed=false)",
    `ueber eurScore=${over.eurScore}, unter eurScore=${under.eurScore}, ohne Prognose computed=${none.computed}, eurEffect=${none.eurEffect}`,
    over.eurScore < 0 && under.eurScore > 0 && none.computed === false);
}
// 8 Quellenhierarchie
{
  const weak = unit({ title: "TESTDATEN Fed Entscheidung Zinsen Eurozone", eurEffect: "negativ", sourceName: "Unbekanntes Blog" });
  const strong = unit({ title: "TESTDATEN Fed Entscheidung Zinsen Eurozone", eurEffect: "positiv", sourceName: "Federal Reserve" });
  const r = analyzeFeed([weak, strong], NOW);
  add("F08", "Quellenhierarchie", "Gleiches TESTDATEN-Ereignis, Blog negativ zuerst, Primaerquelle positiv",
    "Primaerquelle bleibt wirksam (positive=1, negative=0), Widerspruch dokumentiert",
    `positive=${r.eur.positive}, negative=${r.eur.negative}, duplicatesRemoved=${r.duplicatesRemoved}, contradictions=${JSON.stringify(r.contradictions)}`,
    r.eur.positive === 1 && r.eur.negative === 0 && r.contradictions.length > 0);
}
// 9 Clustering
{
  const r = analyzeFeed([
    unit({ title: "TESTDATEN Fed Powell Rede Arbeitsmarkt" }),
    unit({ title: "TESTDATEN Federal Reserve Protokoll Inflation" }),
    unit({ title: "TESTDATEN Fed Waller Kommentar Wachstum" }),
  ], NOW);
  add("F09", "Clustering", "3 aehnliche TESTDATEN zum Fed-Thema", "Ein Themen-Cluster Fed mit count=3",
    `topics=${JSON.stringify(r.topics)}, repetitions=${r.repetitions}`,
    r.topics.some((t) => t.name.includes("Fed") && t.count === 3));
}
// 10 Relevanz
{
  const r = analyzeFeed([unit({ title: "TESTDATEN Fussball Wetter Kochen Garten", category: "Sport", kicker: "Sport", eurEffect: "positiv", goldEffect: "positiv" })], NOW);
  add("F10", "Relevanz", "1 irrelevante TESTDATEN ohne Makro-Kette, positiv markiert", "Keine Zustandswirkung (positive=0 je Markt)",
    `eurPositive=${r.eur.positive}, goldPositive=${r.gold.positive}, relevant=${r.relevant}`,
    r.eur.positive === 0 && r.gold.positive === 0);
}
// 11 Ueberraschung
{
  const r = analyzeFeed([unit({ title: "TESTDATEN Inflation über der Prognose", body: "TESTDATEN über den Erwartungen" })], NOW);
  add("F11", "Ueberraschung", "1 TESTDATEN mit Ueberraschungstext", "surprises=1 und nur mit Prognosequelle zustandswirksam",
    `surprises=${r.surprises}, Prognosequelle-Feld vorhanden=${"forecastSource" in r}`,
    r.surprises === 1 && "forecastSource" in r);
}
// 12 Datenfrische
{
  const r = analyzeFeed([
    unit({ title: "TESTDATEN Fed frisch alpha", publishedAt: iso(2) }),
    unit({ title: "TESTDATEN EZB aelter beta", publishedAt: iso(30) }),
  ], NOW);
  add("F12", "Datenfrische", "TESTDATEN 2h und 30h alt", "last24h=1, freshestAt = juengster Zeitstempel",
    `last24h=${r.last24h}, freshestAt=${r.freshestAt}`,
    r.last24h === 1 && r.freshestAt === iso(2));
}
// 13 Bruchbedingung
{
  const r = analyzeFeed([unit({ eurEffect: "positiv" })], NOW) as unknown as Record<string, unknown>;
  const has = "breakCondition" in r || "bruchbedingung" in r || "breakCondition" in (r.eur as object);
  add("F13", "Bruchbedingung", "1 positive TESTDATEN ohne Bruchbedingung", "Ohne Bruchbedingung nicht zustandswirksam; Feld muss existieren",
    `Bruchbedingungs-Feld vorhanden=${has}, state=${(r.eur as { state: string }).state}`,
    has);
}
// 14 Historie
{
  const r = analyzeFeed([unit({ eurEffect: "positiv" })], NOW) as unknown as Record<string, unknown>;
  const has = "history" in r || "historie" in r || "previousState" in r;
  add("F14", "Historie", "Zustand aus 1 TESTDATEN", "Vorheriger Zustand, Zeitpunkt und Ausloeser in Historie",
    `Historie-Feld vorhanden=${has}`,
    has);
}
// 15 Stop-Fehler (Negativtest)
{
  const base = analyzeFeed([unit({ title: "TESTDATEN Basis neutral alpha", eurEffect: "neutral" })], NOW);
  const poisoned = analyzeFeed([
    unit({ title: "TESTDATEN Basis neutral alpha", eurEffect: "neutral" }),
    unit({ title: "TESTDATEN unbelegt positiv beta", eurEffect: "positiv", sourceName: "", publishedAt: "kein-datum" }),
  ], NOW);
  add("F15", "Stop-Fehler", "Neutrale Basis plus unvollstaendige, unbelegbare positive TESTDATEN (keine Quelle, kein Datum)",
    "Fundamentaler Zustand unveraendert gegenueber Basis",
    `Basis state=${base.eur.state} positive=${base.eur.positive}; mit Fehlmeldung state=${poisoned.eur.state} positive=${poisoned.eur.positive}`,
    poisoned.eur.state === base.eur.state && poisoned.eur.positive === base.eur.positive);
}

const passed = cases.filter((c) => c.pass).length;
console.log(JSON.stringify({ stand: "2026-12-14", testdaten: "synthetisch, keine echten News", gesamt: cases.length, bestanden: passed, fehlgeschlagen: cases.length - passed, cases }, null, 2));
if (passed !== cases.length) process.exit(1);
