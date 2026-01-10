import { describe, expect, test } from "bun:test";
import { generateCountdownMessage } from "./index";

describe("generateCountdownMessage", () => {
  test("generates regular weekly message for non-milestone weeks", () => {
    // 20 weeks before September 26, 2026 is May 9, 2026 (140 days)
    const date = new Date(2026, 4, 9); // May 9, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(false);
    expect(result.useMention).toBe(false);
    expect(result.weeksRemaining).toBe(20);
    expect(result.message).toContain("20 weeks");
    expect(result.message).toContain("2026");
    expect(result.message).not.toContain("@everyone");
  });

  test("generates milestone message for 26 weeks (6 months)", () => {
    // 26 weeks = 182 days before September 26 is March 28
    const date = new Date(2026, 2, 28); // March 28, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.weeksRemaining).toBe(26);
    expect(result.message).toContain("@everyone");
    expect(result.message).toContain("6 MONTHS");
  });

  test("generates milestone message for 13 weeks (3 months)", () => {
    // 13 weeks = 91 days before September 26 is June 27
    const date = new Date(2026, 5, 27); // June 27, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.weeksRemaining).toBe(13);
    expect(result.message).toContain("3 MONTHS");
  });

  test("generates milestone message for 4 weeks (1 month)", () => {
    // 4 weeks = 28 days before September 26 is August 29
    const date = new Date(2026, 7, 29); // August 29, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.weeksRemaining).toBe(4);
    expect(result.message).toContain("1 MONTH");
  });

  test("generates Oktoberfest day message", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.weeksRemaining).toBe(0);
    expect(result.message).toContain("IT'S OKTOBERFEST");
    expect(result.message).toContain("O'zapft is");
  });

  test("uses singular 'week' for 1 week remaining", () => {
    // 1 week = 7 days before September 26 is September 19
    const date = new Date(2026, 8, 19); // September 19, 2026
    const result = generateCountdownMessage(date);

    expect(result.weeksRemaining).toBe(1);
    expect(result.message).toContain("1 week");
    expect(result.message).not.toContain("1 weeks");
  });

  test("includes year in message", () => {
    const date = new Date(2027, 5, 1); // June 1, 2027
    const result = generateCountdownMessage(date);
    expect(result.message).toContain("2027");
  });

  test("returns correct weeksRemaining value", () => {
    // 10 weeks = 70 days before September 26 is July 18
    const date = new Date(2026, 6, 18); // July 18, 2026
    const result = generateCountdownMessage(date);
    expect(result.weeksRemaining).toBe(10);
  });
});
