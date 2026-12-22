// Ist die Heimatbörse eines Werts gerade offen? (Handelszeiten ohne Feiertage – für Hinweise wie „Börse zu“.)

const SESSIONS: Record<string, { tz: string; open: number; close: number }> = {
  US: { tz: "America/New_York", open: 9 * 60 + 30, close: 16 * 60 },
  EU: { tz: "Europe/Berlin", open: 9 * 60, close: 17 * 60 + 30 },
  LSE: { tz: "Europe/London", open: 8 * 60, close: 16 * 60 + 30 },
  JP: { tz: "Asia/Tokyo", open: 9 * 60, close: 15 * 60 },
};

const EXCHANGE: Record<string, keyof typeof SESSIONS> = {
  US: "US", XETRA: "EU", F: "EU", PA: "EU", AS: "EU", MI: "EU", MC: "EU", SW: "EU", VI: "EU", BR: "EU", LS: "EU",
  ST: "EU", CO: "EU", HE: "EU", OL: "EU", IR: "EU", LSE: "LSE", TSE: "JP",
};

function local(now: number, tz: string): { mins: number; wd: string } {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return { mins: (Number(get("hour")) % 24) * 60 + Number(get("minute")), wd: get("weekday") };
}

/** true/false je nach Handelszeit; null, wenn die Börse unbekannt ist (Indizes u. a.). Krypto handelt immer,
 * Devisen von Sonntagabend bis Freitagabend (New Yorker Zeit, 17 Uhr). */
export function sessionOpen(ticker: string, now = Date.now()): boolean | null {
  const ex = ticker.split(".").pop()?.toUpperCase() ?? "";
  if (ex === "CC") return true;
  if (ex === "FOREX") {
    const { mins, wd } = local(now, "America/New_York");
    if (wd === "Sat") return false;
    if (wd === "Sun") return mins >= 17 * 60;
    if (wd === "Fri") return mins < 17 * 60;
    return true;
  }
  const key = EXCHANGE[ex];
  if (!key) return null;
  const s = SESSIONS[key];
  const { mins, wd } = local(now, s.tz);
  return !["Sat", "Sun"].includes(wd) && mins >= s.open && mins < s.close;
}
