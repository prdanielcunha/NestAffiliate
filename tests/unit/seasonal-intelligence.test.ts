import { describe, expect, it } from "vitest";
import { seasonalWindows } from "../../packages/radar/seasonal-intelligence";

describe("seasonal research windows", () => {
  it("distinguishes Christmas, New Year and Reyes", () => {
    const windows = seasonalWindows("2026-12-17", "ES", 10);
    expect(windows.find(w => w.event.id === "christmas-26")).toMatchObject({daysRemaining:8,stage:"TOO_LATE"});
    expect(windows.find(w => w.event.id === "new-year-26")).toMatchObject({daysRemaining:14,stage:"RESEARCH_NOW"});
    expect(windows.find(w => w.event.id === "reyes-27")).toMatchObject({daysRemaining:20,stage:"RESEARCH_NOW"});
  });
  it("never treats a calendar date as commercial evidence", () => {
    expect(seasonalWindows("2026-12-17","PT",0).every(w=>w.demand==="UNVERIFIED"&&!w.paidLaunchAllowed)).toBe(true);
  });
  it("localizes Mother's Day", () => {
    expect(seasonalWindows("2027-01-01","PL",0).find(w=>w.event.name==="Dia da Mãe")?.event.date).toBe("2027-05-26");
    expect(seasonalWindows("2027-01-01","PT",0).find(w=>w.event.name==="Dia da Mãe")?.event.date).toBe("2027-05-02");
  });
  it("rejects invalid dates and readiness", () => {
    expect(()=>seasonalWindows("2027-02-30","PT",0)).toThrow();
    expect(()=>seasonalWindows("2027-01-01","PT",-1)).toThrow();
  });
});
