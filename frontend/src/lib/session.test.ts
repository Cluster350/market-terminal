import { describe, expect, it } from "vitest";
import { sessionOpen } from "./session";

describe("Handelszeiten", () => {
  it("US-Aktien nur zur Handelszeit, Krypto immer, Devisen nicht am Samstag", () => {
    expect(sessionOpen("NWND.US", Date.parse("2026-12-21T15:00:00Z"))).toBe(true); // Mo 10:00 New York
    expect(sessionOpen("NWND.US", Date.parse("2026-12-22T01:00:00Z"))).toBe(false); // nachts
    expect(sessionOpen("ELBT.XETRA", Date.parse("2026-12-19T10:00:00Z"))).toBe(false); // Samstag
    expect(sessionOpen("BTC-USD.CC", Date.parse("2026-12-19T10:00:00Z"))).toBe(true);
    expect(sessionOpen("EURUSD.FOREX", Date.parse("2026-12-19T10:00:00Z"))).toBe(false);
    expect(sessionOpen("EURUSD.FOREX", Date.parse("2026-12-22T01:00:00Z"))).toBe(true);
    expect(sessionOpen("GDAXI.INDX", Date.parse("2026-12-21T10:00:00Z"))).toBe(true); // Index wie seine Börse
    expect(sessionOpen("GDAXI.INDX", Date.parse("2026-12-19T10:00:00Z"))).toBe(false);
    expect(sessionOpen("TNX.INDX")).toBeNull();
    expect(sessionOpen("ABC.XYZ")).toBeNull();
  });
});
