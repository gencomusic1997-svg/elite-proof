/* Journal: Nachrechnung nur als Aggregate (keine Rohdaten in der Ausgabe)
   plus synthetisches Testprotokoll fuer Import/Korrektur/Backup/Restore/
   Export/Loeschung. Das synthetische Protokoll beweist das Soll-Verhalten
   als Modell, NICHT die App-Implementierung. */
import { NOTION_TRADES } from "../../ts-spaces/forex-radar/server/src/journalImport";

const pct = (n: number, d: number) => (d === 0 ? null : Math.round((n / d) * 1000) / 10);
const sum = (xs: number[]) => Math.round(xs.reduce((a, b) => a + b, 0) * 100) / 100;
function agg(trades: typeof NOTION_TRADES) {
  const answered = trades.filter((t) => t.planKept !== null);
  const kept = answered.filter((t) => t.planKept === true);
  const wins = trades.filter((t) => t.resultPercent > 0);
  const losses = trades.filter((t) => t.resultPercent < 0);
  const be = trades.filter((t) => t.resultPercent === 0);
  const broken = trades.filter((t) => t.ruleBroken.trim() !== "");
  return {
    trades: trades.length,
    ergebnisSummeProzentpunkte: sum(trades.map((t) => t.resultPercent)),
    gewinne: wins.length, verluste: losses.length, breakEven: be.length,
    gewinnquoteProzent: pct(wins.length, trades.length),
    planBeantwortet: answered.length, planEingehalten: kept.length,
    regeltreueProzent: pct(kept.length, answered.length),
    regelbruchDokumentiert: broken.length,
    regelbruchAnteilProzent: pct(broken.length, trades.length),
  };
}
function isoWeek(d: Date) {
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = (t.getUTCDay() + 6) % 7; t.setUTCDate(t.getUTCDate() - day + 3);
  const first = new Date(Date.UTC(t.getUTCFullYear(), 0, 4));
  const fday = (first.getUTCDay() + 6) % 7; first.setUTCDate(first.getUTCDate() - fday + 3);
  return 1 + Math.round((t.getTime() - first.getTime()) / (7 * 864e5));
}
const byWeek: Record<string, ReturnType<typeof agg>> = {};
for (const kw of [47, 48, 49, 50, 51]) {
  byWeek[`KW${kw}`] = agg(NOTION_TRADES.filter((t) => isoWeek(new Date(t.tradedAt)) === kw));
}
// Letzte 4 Wochen laut Board: KW48-KW51
const last4 = NOTION_TRADES.filter((t) => [48, 49, 50, 51].includes(isoWeek(new Date(t.tradedAt))));
const fehlercluster = {
  nennerTradesGesamt: NOTION_TRADES.length,
  regelbruchDokumentiertGesamt: NOTION_TRADES.filter((t) => t.ruleBroken.trim() !== "").length,
  hinweis: "Cluster nur aggregiert; Einzeltexte sind private Rohdaten und stehen nicht in dieser Ausgabe. Kategorisierung je Cluster ist in der App nicht als Feld bewiesen.",
};

/* Synthetisches Soll-Modell */
type Rec = { id: string; result: number; deleted?: boolean; history: string[] };
class Store {
  map = new Map<string, Rec>(); conflicts: string[] = [];
  importBatch(batch: Rec[]) {
    for (const r of batch) {
      const old = this.map.get(r.id);
      if (!old) this.map.set(r.id, { ...r, history: [...r.history] });
      else if (old.result !== r.result) this.conflicts.push(r.id); // nicht still ueberschreiben
    }
  }
  correct(id: string, result: number) { const r = this.map.get(id)!; r.history.push(`${r.result}->${result}`); r.result = result; }
  backup() { return JSON.stringify([...this.map.values()]); }
  static restore(json: string) { const s = new Store(); for (const r of JSON.parse(json)) s.map.set(r.id, r); return s; }
  exportAll() { return [...this.map.values()].filter((r) => !r.deleted); }
  softDelete(id: string) { const r = this.map.get(id)!; r.deleted = true; r.history.push("soft-delete"); }
  hardDelete(id: string) { this.map.delete(id); }
  total() { return sum(this.exportAll().map((r) => r.result)); }
}
const proto: { test: string; soll: string; ist: string; pass: boolean; beleg: string }[] = [];
const beleg = "bun tests/journal-tests.ts, synthetische TESTDATEN, Soll-Modell, kein App-Beweis";
{
  const s = new Store(); s.importBatch([{ id: "T1", result: 1, history: [] }, { id: "T2", result: -0.5, history: [] }]);
  proto.push({ test: "Import ohne Konflikte", soll: "2 Datensaetze, Summe 0,5", ist: `n=${s.map.size}, Summe=${s.total()}`, pass: s.map.size === 2 && s.total() === 0.5, beleg });
  s.importBatch([{ id: "T1", result: 1, history: [] }]);
  proto.push({ test: "Importkonflikt gleiche ID gleiche Werte", soll: "Kein Duplikat", ist: `n=${s.map.size}`, pass: s.map.size === 2, beleg });
  s.importBatch([{ id: "T1", result: 9, history: [] }]);
  proto.push({ test: "Importkonflikt gleiche ID abweichende Werte", soll: "Konflikt gemeldet, nicht ueberschrieben", ist: `conflicts=${s.conflicts.join(",")}, T1=${s.map.get("T1")!.result}`, pass: s.conflicts.includes("T1") && s.map.get("T1")!.result === 1, beleg });
  s.correct("T2", 0.5);
  proto.push({ test: "Korrektur", soll: "Historie alt->neu, Summe neu 1,5", ist: `history=${s.map.get("T2")!.history.join(",")}, Summe=${s.total()}`, pass: s.total() === 1.5 && s.map.get("T2")!.history.length === 1, beleg });
  const restored = Store.restore(s.backup());
  proto.push({ test: "Backup und Restore", soll: "Restore ergibt identische Summe und Historie", ist: `Summe=${restored.total()}, n=${restored.map.size}`, pass: restored.total() === s.total() && restored.map.size === s.map.size, beleg });
  proto.push({ test: "Export", soll: "Alle aktiven IDs genau einmal", ist: `ids=${s.exportAll().map((r) => r.id).join(",")}`, pass: s.exportAll().length === 2, beleg });
  s.softDelete("T1");
  proto.push({ test: "Loeschung soft", soll: "Faellt aus Summe, Historie bleibt", ist: `Summe=${s.total()}, history=${s.map.get("T1")!.history.join(",")}`, pass: s.total() === 0.5 && s.map.get("T1")!.history.includes("soft-delete"), beleg });
  s.hardDelete("T1");
  proto.push({ test: "Loeschung endgueltig", soll: "Datensatz entfernt (Backup-Frist in App offen)", ist: `vorhanden=${s.map.has("T1")}`, pass: !s.map.has("T1"), beleg });
}
console.log(JSON.stringify({
  stand: "2026-12-14",
  quelle: "NOTION_TRADES Importdatei, nur Aggregate, keine Rohdaten",
  gesamt: agg(NOTION_TRADES),
  letzte4WochenKW48bis51: agg(last4),
  eurUsdLetzte4: agg(last4.filter((t) => t.market === "EUR/USD")),
  goldLetzte4: agg(last4.filter((t) => t.market === "XAU/USD")),
  wochen: byWeek,
  fehlercluster,
  synthetischesTestprotokoll: proto,
  appBeweis: "OFFEN: Protokoll ist Soll-Modell; App-Import/Backup/Restore/Export/Loeschung sind damit nicht bewiesen.",
}, null, 2));
