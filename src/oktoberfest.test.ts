import { describe, expect, test } from "bun:test";
import {
  getNextOktoberfest,
  getDaysUntilOktoberfest,
  getWeeksUntilOktoberfest,
  getMonthsUntilOktoberfest,
  isOktoberfestDay,
  getOktoberfestYear,
} from "./oktoberfest";

describe("getNextOktoberfest", () => {
  test("returns this year's date when before September 26", () => {
    const date = new Date(2026, 0, 15); // January 15, 2026
    const result = getNextOktoberfest(date);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(8); // September
    expect(result.getDate()).toBe(26);
  });

  test("returns this year's date on September 26", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    const result = getNextOktoberfest(date);
    expect(result.getFullYear()).toBe(2026);
    expect(result.getMonth()).toBe(8);
    expect(result.getDate()).toBe(26);
  });

  test("returns next year's date when after September 26", () => {
    const date = new Date(2026, 8, 27); // September 27, 2026
    const result = getNextOktoberfest(date);
    expect(result.getFullYear()).toBe(2027);
    expect(result.getMonth()).toBe(8);
    expect(result.getDate()).toBe(26);
  });

  test("returns next year's date in December", () => {
    const date = new Date(2026, 11, 25); // December 25, 2026
    const result = getNextOktoberfest(date);
    expect(result.getFullYear()).toBe(2027);
    expect(result.getMonth()).toBe(8);
    expect(result.getDate()).toBe(26);
  });
});

describe("getDaysUntilOktoberfest", () => {
  test("returns 0 on Oktoberfest day", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    expect(getDaysUntilOktoberfest(date)).toBe(0);
  });

  test("returns 1 the day before", () => {
    const date = new Date(2026, 8, 25); // September 25, 2026
    expect(getDaysUntilOktoberfest(date)).toBe(1);
  });

  test("returns 7 one week before", () => {
    const date = new Date(2026, 8, 19); // September 19, 2026
    expect(getDaysUntilOktoberfest(date)).toBe(7);
  });

  test("returns correct count from January 1", () => {
    const date = new Date(2026, 0, 1); // January 1, 2026
    // Days from Jan 1 to Sep 26 = 31 (Jan) + 28 (Feb) + 31 (Mar) + 30 (Apr) + 31 (May) + 30 (Jun) + 31 (Jul) + 31 (Aug) + 26 (Sep) - 1 = 268
    expect(getDaysUntilOktoberfest(date)).toBe(268);
  });

  test("counts to next year after Oktoberfest passes", () => {
    const date = new Date(2026, 8, 27); // September 27, 2026
    // Should count to September 26, 2027 = 364 days (non-leap year)
    expect(getDaysUntilOktoberfest(date)).toBe(364);
  });
});

describe("getWeeksUntilOktoberfest", () => {
  test("returns 0 on Oktoberfest day", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    expect(getWeeksUntilOktoberfest(date)).toBe(0);
  });

  test("returns 0 for days within the same week (1-6 days before)", () => {
    const date = new Date(2026, 8, 25); // September 25, 2026 (1 day before)
    expect(getWeeksUntilOktoberfest(date)).toBe(0);
  });

  test("returns 1 for 7-13 days before", () => {
    const date = new Date(2026, 8, 19); // September 19, 2026 (7 days before)
    expect(getWeeksUntilOktoberfest(date)).toBe(1);
  });

  test("returns 4 for approximately 1 month before", () => {
    const date = new Date(2026, 7, 29); // August 29, 2026 (28 days before)
    expect(getWeeksUntilOktoberfest(date)).toBe(4);
  });

  test("returns 13 for approximately 3 months before", () => {
    const date = new Date(2026, 5, 27); // June 27, 2026 (91 days before)
    expect(getWeeksUntilOktoberfest(date)).toBe(13);
  });

  test("returns 26 for approximately 6 months before", () => {
    const date = new Date(2026, 2, 28); // March 28, 2026 (182 days before)
    expect(getWeeksUntilOktoberfest(date)).toBe(26);
  });
});

describe("getMonthsUntilOktoberfest", () => {
  test("returns 0 on Oktoberfest day", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(0);
  });

  test("returns 0 when less than 1 month away", () => {
    const date = new Date(2026, 8, 1); // September 1, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(0);
  });

  test("returns 1 for 1 month before", () => {
    const date = new Date(2026, 7, 26); // August 26, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(1);
  });

  test("returns 1 when on August 25 (one day before exact 1 month)", () => {
    const date = new Date(2026, 7, 25); // August 25, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(1);
  });

  test("returns 2 when on July 26", () => {
    const date = new Date(2026, 6, 26); // July 26, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(2);
  });

  test("returns 3 for 3 months before", () => {
    const date = new Date(2026, 5, 26); // June 26, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(3);
  });

  test("returns 6 for 6 months before", () => {
    const date = new Date(2026, 2, 26); // March 26, 2026
    expect(getMonthsUntilOktoberfest(date)).toBe(6);
  });

  test("returns correct count from January 1", () => {
    const date = new Date(2026, 0, 1); // January 1, 2026
    // From Jan 1 to Sep 26 is about 8 months
    expect(getMonthsUntilOktoberfest(date)).toBe(8);
  });

  test("counts to next year after Oktoberfest passes", () => {
    const date = new Date(2026, 8, 27); // September 27, 2026
    // Should count to September 26, 2027 = about 12 months
    expect(getMonthsUntilOktoberfest(date)).toBe(11);
  });
});

describe("isOktoberfestDay", () => {
  test("returns true on September 26", () => {
    const date = new Date(2026, 8, 26);
    expect(isOktoberfestDay(date)).toBe(true);
  });

  test("returns false on September 25", () => {
    const date = new Date(2026, 8, 25);
    expect(isOktoberfestDay(date)).toBe(false);
  });

  test("returns false on September 27", () => {
    const date = new Date(2026, 8, 27);
    expect(isOktoberfestDay(date)).toBe(false);
  });

  test("returns false in January", () => {
    const date = new Date(2026, 0, 15);
    expect(isOktoberfestDay(date)).toBe(false);
  });
});

describe("getOktoberfestYear", () => {
  test("returns current year when before Oktoberfest", () => {
    const date = new Date(2026, 5, 15); // June 15, 2026
    expect(getOktoberfestYear(date)).toBe(2026);
  });

  test("returns current year on Oktoberfest day", () => {
    const date = new Date(2026, 8, 26);
    expect(getOktoberfestYear(date)).toBe(2026);
  });

  test("returns next year after Oktoberfest", () => {
    const date = new Date(2026, 9, 1); // October 1, 2026
    expect(getOktoberfestYear(date)).toBe(2027);
  });
});
