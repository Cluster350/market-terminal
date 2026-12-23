// Kurschart (GP): reine Rechenfunktionen ohne React – Balken, Zeiträume, Indikatoren (SMA, Bollinger, RSI, VWAP),
// Achsenbeschriftung und CSV-Zeiten. Die Ansicht selbst steht in screens/GP.tsx.

import { TickMarkType, type Time, type UTCTimestamp } from "lightweight-charts";
import { isNum, shiftMonths } from "./format";
import { PAL } from "../theme/palette";
import type { EarningsItem, History, Intraday } from "./types";

export type Range = "1T" | "5T" | "1M" | "3M" | "6M" | "YTD" | "1J" | "5J" | "MAX";

export interface Bar {
  time: Time;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number | null;
  ts?: number; // Intraday: Original-Zeitstempel (UTC-Sekunden) für die Anzeige
}

export function rangeStart(range: Range, last: string): string {
  const shift = (months: number) => shiftMonths(last, months); // mit Monatsende-Begrenzung
  switch (range) {
    case "1M": return shift(1);
    case "3M": return shift(3);
    case "6M": return shift(6);
    // Stichtag 31.12. des Vorjahres: Der erste Balken des Jahres (auch ein 1. Januar, z. B. bei
    // Krypto) liegt danach. Mit "01-01" als Stichtag fand sich am 1.1. kein Balken und der Chart
    // fiel auf die gesamte Historie zurück.
    case "YTD": return `${Number(last.slice(0, 4)) - 1}-12-31`;
    case "1J": return shift(12);
    case "5J": return shift(60);
    default: return "0000-00-00";
  }
}

// Zeitstempel so verschieben, dass die Achse lokale Uhrzeit zeigt
export const toLocal = (ts: number) => (ts - new Date(ts * 1000).getTimezoneOffset() * 60) as UTCTimestamp;

export function sma(values: (number | null)[], n: number): (number | null)[] {
  const out: (number | null)[] = [];
  let sum = 0;
  let count = 0;
  const window: number[] = [];
  for (const v of values) {
    if (isNum(v)) {
      window.push(v);
      sum += v;
      count++;
      if (window.length > n) {
        sum -= window.shift()!;
        count--;
      }
    }
    out.push(count === n ? sum / n : null);
  }
  return out;
}

/**
 * Intraday-Balken mit Ortszeit-Achse. lightweight-charts verlangt streng aufsteigende Zeiten:
 * Bei der Zeitumstellung im Herbst wiederholt sich eine Ortsstunde (z. B. BTC rund um die Uhr),
 * deren zweite Hälfte wird übersprungen statt den Chart mit ungeordneten Daten zu füttern.
 */
export function intradayBars(d: Intraday, toTime: (ts: number) => UTCTimestamp = toLocal): Bar[] {
  const bars: Bar[] = [];
  d.t.forEach((ts, i) => {
    const o = d.o[i], h = d.h[i], l = d.l[i], c = d.c[i];
    const time = toTime(ts);
    if (bars.length && time <= (bars[bars.length - 1].time as number)) return;
    if (isNum(o) && isNum(h) && isNum(l) && isNum(c)) bars.push({ time, open: o, high: h, low: l, close: c, volume: d.v[i], ts });
  });
  return bars;
}

/** Tagesbalken; doppelte oder unsortierte Tage (Datenfehler der Quelle) werden übersprungen. */
export function dailyBars(h: History): Bar[] {
  const all: Bar[] = [];
  h.t.forEach((t, i) => {
    const c = h.c[i];
    if (!isNum(c)) return;
    if (all.length && t <= (all[all.length - 1].time as string)) return;
    const o = isNum(h.o[i]) ? h.o[i]! : c;
    const hi = isNum(h.h[i]) ? Math.max(h.h[i]!, o, c) : Math.max(o, c);
    const lo = isNum(h.l[i]) ? Math.min(h.l[i]!, o, c) : Math.min(o, c);
    all.push({ time: t as Time, open: o, high: hi, low: lo, close: c, volume: h.v[i] });
  });
  return all;
}

const MONTHS_DE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];

/**
 * Achsenbeschriftung auf Deutsch. Tagesmarken mit Monat ("12.10." statt "12"), damit sie
 * zwischen Monatsnamen nicht wie eine Jahreszahl oder ein Monat wirken.
 */
export function tickLabel(time: Time, type: TickMarkType): string {
  let d: Date;
  if (typeof time === "number") d = new Date(time * 1000);
  else if (typeof time === "string") d = new Date(`${time}T00:00:00Z`);
  else d = new Date(Date.UTC(time.year, time.month - 1, time.day));
  const dd = String(d.getUTCDate()).padStart(2, "0");
  const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
  switch (type) {
    case TickMarkType.Year:
      return String(d.getUTCFullYear());
    case TickMarkType.Month:
      return MONTHS_DE[d.getUTCMonth()];
    case TickMarkType.DayOfMonth:
      return `${dd}.${mm}.`;
    default:
      return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  }
}

/** VWAP je Handelstag (setzt an jedem neuen Tag zurück); ohne Volumen leer. */
export function vwapSeries(bars: Bar[]): { time: Time; value: number; color?: string }[] {
  // Je Tag eine eigene Linie: kein Sprung über die Nacht
  const out: { time: Time; value: number; color?: string }[] = [];
  let day = "";
  let lastDay = "";
  let pv = 0;
  let vol = 0;
  for (const b of bars) {
    // b.ts sind UTC-Sekunden: als Millisekunden gelesen lagen alle Balken im Januar 1970 am
    // selben Tag, und der VWAP setzte über die 5T-Ansicht nie zurück
    const d = b.ts !== undefined ? new Date(b.ts * 1000).toISOString().slice(0, 10) : String(b.time);
    if (d !== day) {
      day = d;
      pv = 0;
      vol = 0;
    }
    if (!isNum(b.volume) || b.volume <= 0) continue;
    pv += ((b.high + b.low + b.close) / 3) * b.volume;
    vol += b.volume;
    // Tageswechsel: das Stück vom letzten Punkt des Vortags zum ersten des neuen Tages unsichtbar machen
    // (in Lightweight Charts färbt die Punktfarbe das folgende Stück)
    if (out.length && day !== lastDay) out[out.length - 1] = { ...out[out.length - 1], color: "rgba(0,0,0,0)" };
    out.push({ time: b.time, value: pv / vol });
    lastDay = day;
  }
  return out;
}

/**
 * Earnings-Marker: am Reaktionstag (vorbörslich: Berichtstag, nachbörslich: nächster Handelstag),
 * grün bei Übertreffen, rot bei Verfehlen der Schätzung.
 */
export function earningsMarkers(items: EarningsItem[], bars: Bar[]) {
  const times = bars.map((b) => String(b.time));
  const out: { time: Time; position: "aboveBar"; color: string; shape: "circle"; text: string }[] = [];
  for (const e of items) {
    if (!e.reportDate || !isNum(e.epsActual)) continue;
    if (times.length && e.reportDate < times[0]) continue; // Berichte vor dem Zeitraum stapelten sich am ersten Balken
    const after = e.timing === "AfterMarket";
    const idx = times.findIndex((t) => (after ? t > e.reportDate! : t >= e.reportDate!));
    if (idx < 0) continue;
    const beat = isNum(e.epsEstimate) ? e.epsActual >= e.epsEstimate : true;
    out.push({ time: bars[idx].time, position: "aboveBar", color: beat ? PAL.up : PAL.down, shape: "circle", text: "E" });
  }
  return out.sort((a, b) => String(a.time).localeCompare(String(b.time)));
}

/** Datum/Zeit im Fadenkreuz auf Deutsch (statt "29 Sep '26"). */
export function crosshairTime(time: Time): string {
  if (typeof time === "number") {
    const d = new Date(time * 1000);
    return `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}. ${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  }
  const iso = typeof time === "string" ? time : `${time.year}-${String(time.month).padStart(2, "0")}-${String(time.day).padStart(2, "0")}`;
  return `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}`;
}

/** Bollinger-Bänder (n, k·σ) über Schlusskurse. */
export function bollinger(values: number[], n = 20, k = 2): { upper: (number | null)[]; lower: (number | null)[] } {
  const upper: (number | null)[] = [];
  const lower: (number | null)[] = [];
  for (let i = 0; i < values.length; i++) {
    if (i < n - 1) {
      upper.push(null);
      lower.push(null);
      continue;
    }
    const w = values.slice(i - n + 1, i + 1);
    const m = w.reduce((a, b) => a + b, 0) / n;
    const sd = Math.sqrt(w.reduce((a, b) => a + (b - m) ** 2, 0) / n);
    upper.push(m + k * sd);
    lower.push(m - k * sd);
  }
  return { upper, lower };
}

/** RSI nach Wilder für jede Position (null in der Anlaufphase). */
export function rsiSeries(values: number[], period = 14): (number | null)[] {
  const out: (number | null)[] = values.map(() => null);
  if (values.length <= period) return out;
  let g = 0;
  let l = 0;
  for (let i = 1; i <= period; i++) {
    const d = values[i] - values[i - 1];
    g += Math.max(d, 0);
    l += Math.max(-d, 0);
  }
  g /= period;
  l /= period;
  out[period] = l === 0 ? (g > 0 ? 100 : 50) : 100 - 100 / (1 + g / l); // wie der Server: ohne Bewegung 50
  for (let i = period + 1; i < values.length; i++) {
    const d = values[i] - values[i - 1];
    g = (g * (period - 1) + Math.max(d, 0)) / period;
    l = (l * (period - 1) + Math.max(-d, 0)) / period;
    out[i] = l === 0 ? (g > 0 ? 100 : 50) : 100 - 100 / (1 + g / l);
  }
  return out;
}

/**
 * Basis für die Periodenrendite: Schlusskurs vor Periodenbeginn (wie Bloomberg/Reuters),
 * nicht der Eröffnungskurs des ersten Balkens. Nur ohne Vorperiode (MAX) zählt der erste Kurs.
 */
export function periodBase(all: Bar[], from: number): number | null {
  if (!all.length) return null;
  return from > 0 ? all[from - 1].close : all[0].open;
}

/** Letzter Tagesschluss vor einem Datum (Basis für 1T/5T). */
export function closeBefore(h: History | undefined, isoDate: string): number | null {
  if (!h) return null;
  let base: number | null = null;
  for (let i = 0; i < h.t.length; i++) {
    if (h.t[i] >= isoDate) break;
    if (isNum(h.c[i])) base = h.c[i];
  }
  return base;
}

export type RsiPoint = { time: Time; value?: number };

/**
 * RSI-Punkte auf die Zeitachse des Kurscharts bringen. Im Vergleichsmodus enthält die Achse
 * auch Handelstage der Vergleichswerte (andere Feiertage); ohne Leerpunkte für diese Tage
 * liefe der über den logischen Bereich gekoppelte RSI-Chart seitlich versetzt.
 */
export function alignRsi(rsi: RsiPoint[], lines: { data: { time: Time }[] }[]): RsiPoint[] {
  const times = new Set(rsi.map((p) => String(p.time)));
  const before = times.size;
  for (const l of lines) for (const p of l.data) times.add(String(p.time));
  if (times.size === before) return rsi;
  const by = new Map(rsi.map((p) => [String(p.time), p]));
  return Array.from(times)
    .sort()
    .map((t) => by.get(t) ?? { time: t as Time });
}

/**
 * Zeitspalte im CSV: Tagesdatum wie gezeigt; Intraday die Originalzeit in UTC aus ``ts`` (Spalte „Zeit (UTC)“).
 * ``time`` ist dort für die Achse auf Ortszeit verschoben – damit stand vorher Ortszeit unter „UTC“.
 */
export function csvTime(time: Time, ts?: number): string {
  if (ts !== undefined) return new Date(ts * 1000).toISOString().slice(0, 16).replace("T", " ");
  return typeof time === "number" ? new Date(time * 1000).toISOString().slice(0, 16).replace("T", " ") : String(time);
}

/**
 * Monatswerte (KGV-Band) auf den letzten Handelstag am oder vor ihrem Datum legen; Punkte vor dem ersten Balken
 * fallen weg. Monatsenden am Wochenende oder Feiertag (31.10.2026 = Samstag) fügten der Zeitachse sonst einen
 * Zeitpunkt ohne Kurs hinzu: Lücke zwischen den Kerzen, und das über den logischen Bereich gekoppelte
 * Unterfenster lief ab dort um einen Balken versetzt. ``points`` und ``barTimes`` aufsteigend.
 */
export function snapToBars<T extends { time: string }>(points: T[], barTimes: string[]): T[] {
  const out: T[] = [];
  let j = 0;
  for (const p of points) {
    while (j + 1 < barTimes.length && barTimes[j + 1] <= p.time) j++;
    if (!barTimes.length || barTimes[j] > p.time) continue;
    const q = { ...p, time: barTimes[j] };
    if (out.length && out[out.length - 1].time === q.time) out[out.length - 1] = q;
    else out.push(q);
  }
  return out;
}

export type FitRow = { time: Time; t: number | null; slope: number | null; fitAt: number | null; fitOther: number | null; other: { time: Time } | null };

/**
 * Trend-Scan: gefundene Gerade zum Balken ``rows[idx]`` als zwei Punkte für die Linienreihe. Liegt das andere
 * Trendende außerhalb der gezeigten Balken (laufend: Trendbeginn vor dem Zeitraum oder im 1T-Vorlauf), wird die
 * Gerade am ersten bzw. letzten gezeigten Balken abgeschnitten. Ein Punkt außerhalb fügte der Zeitachse einen
 * fremden Zeitpunkt direkt neben dem ersten Balken hinzu – die Gerade war dann auf eine Balkenbreite gestaucht.
 */
export function scanFitPoints(rows: FitRow[], idx: number): { time: Time; value: number }[] {
  const r = rows[idx];
  if (!r || r.t === null || !r.other || !isNum(r.fitAt) || !isNum(r.fitOther)) return [];
  const before = (x: Time, y: Time) => (typeof x === "number" && typeof y === "number" ? x < y : String(x) < String(y));
  const a = { time: r.time, value: r.fitAt };
  let b = { time: r.other.time, value: r.fitOther };
  const lastIdx = rows.length - 1;
  if (before(b.time, rows[0].time)) {
    if (idx === 0 || !isNum(r.slope)) return [];
    b = { time: rows[0].time, value: r.fitAt - r.slope * idx };
  } else if (before(rows[lastIdx].time, b.time)) {
    if (idx === lastIdx || !isNum(r.slope)) return [];
    b = { time: rows[lastIdx].time, value: r.fitAt + r.slope * (lastIdx - idx) };
  }
  return before(a.time, b.time) ? [a, b] : [b, a];
}

