// Handelszeiten der Börsen – die eine Tabelle für Uhren in der Kopfzeile, „Börse zu“-Hinweise und das Marktprofil.
// Hauptsitzung ohne Feiertage, Minuten nach Mitternacht in Ortszeit der Börse.

export interface SessionHours {
  tz: string;
  open: number;
  close: number;
}

const CET = (tz: string): SessionHours => ({ tz, open: 540, close: 1050 }); // 9:00–17:30 (Xetra, Euronext u. a.)

export const HOURS: Record<string, SessionHours> = {
  US: { tz: "America/New_York", open: 570, close: 960 },
  XETRA: CET("Europe/Berlin"),
  F: { tz: "Europe/Berlin", open: 480, close: 1320 }, // Parkett Frankfurt 8–22 Uhr
  LSE: { tz: "Europe/London", open: 480, close: 990 },
  IR: { tz: "Europe/Dublin", open: 480, close: 990 },
  LS: { tz: "Europe/Lisbon", open: 480, close: 990 },
  PA: CET("Europe/Paris"),
  AS: CET("Europe/Amsterdam"),
  BR: CET("Europe/Brussels"),
  MI: CET("Europe/Rome"),
  MC: CET("Europe/Madrid"),
  SW: CET("Europe/Zurich"),
  VI: CET("Europe/Vienna"),
  ST: CET("Europe/Stockholm"),
  CO: { tz: "Europe/Copenhagen", open: 540, close: 1020 },
  OL: { tz: "Europe/Oslo", open: 540, close: 980 },
  HE: { tz: "Europe/Helsinki", open: 600, close: 1110 },
  TSE: { tz: "Asia/Tokyo", open: 540, close: 930 }, // seit Nov. 2024 bis 15:30
  HK: { tz: "Asia/Hong_Kong", open: 570, close: 960 },
  TO: { tz: "America/Toronto", open: 570, close: 960 },
  AU: { tz: "Australia/Sydney", open: 600, close: 960 },
};

const INDEX_EXCHANGE: Record<string, string> = {
  GSPC: "US", NDX: "US", DJI: "US", RUT: "US", IXIC: "US", VIX: "US", GDAXI: "XETRA", MDAXI: "XETRA",
  STOXX50E: "PA", FCHI: "PA", FTSE: "LSE", SSMI: "SW", N225: "TSE", HSI: "HK", GSPTSE: "TO", AXJO: "AU",
};

/** Handelszeit der Börse eines Werts (null: rund um die Uhr oder unbekannt). */
export function sessionHours(ticker: string): SessionHours | null {
  const dot = ticker.lastIndexOf(".");
  const code = ticker.slice(0, dot);
  const exch = ticker.slice(dot + 1).toUpperCase();
  if (exch === "INDX") return HOURS[INDEX_EXCHANGE[code] ?? ""] ?? null;
  return HOURS[exch] ?? null;
}

export function localTime(now: number, tz: string): { mins: number; wd: string } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { mins: (Number(get("hour")) % 24) * 60 + Number(get("minute")), wd: get("weekday") };
}

/** Ist eine Börse mit diesen Zeiten gerade offen (Mo–Fr, ohne Feiertage)? */
export function hoursOpen(s: SessionHours, now = Date.now()): boolean {
  const { mins, wd } = localTime(now, s.tz);
  return !["Sat", "Sun"].includes(wd) && mins >= s.open && mins < s.close;
}

/** true/false je nach Handelszeit; null, wenn die Börse unbekannt ist. Krypto handelt immer,
 * Devisen von Sonntagabend bis Freitagabend (New Yorker Zeit, 17 Uhr). */
export function sessionOpen(ticker: string, now = Date.now()): boolean | null {
  const ex = ticker.split(".").pop()?.toUpperCase() ?? "";
  if (ex === "CC") return true;
  if (ex === "FOREX") {
    const { mins, wd } = localTime(now, "America/New_York");
    if (wd === "Sat") return false;
    if (wd === "Sun") return mins >= 17 * 60;
    if (wd === "Fri") return mins < 17 * 60;
    return true;
  }
  const s = sessionHours(ticker);
  return s ? hoursOpen(s, now) : null;
}
