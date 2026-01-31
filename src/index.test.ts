import { describe, expect, test } from "bun:test";
import { generateCountdownMessage } from "./index";

describe("generateCountdownMessage", () => {
  test("generates regular monthly message for non-milestone months", () => {
    // 7 months before September 26, 2026 is February 26, 2026
    const date = new Date(2026, 1, 26); // February 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(false);
    expect(result.useMention).toBe(false);
    expect(result.monthsRemaining).toBe(7);
    expect(result.message).toContain("7 months");
    expect(result.message).toContain("2026");
    expect(result.message).not.toContain("@everyone");
  });

  test("generates milestone message for 6 months", () => {
    const date = new Date(2026, 2, 26); // March 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.monthsRemaining).toBe(6);
    expect(result.message).toContain("6 MONTHS");
  });

  test("generates milestone message for 3 months", () => {
    const date = new Date(2026, 5, 26); // June 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.monthsRemaining).toBe(3);
    expect(result.message).toContain("3 MONTHS");
  });

  test("generates milestone message for 1 month", () => {
    const date = new Date(2026, 7, 26); // August 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.monthsRemaining).toBe(1);
    expect(result.message).toContain("1 MONTH");
  });

  test("generates Oktoberfest day message", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.monthsRemaining).toBe(0);
    expect(result.message).toContain("IT'S OKTOBERFEST");
    expect(result.message).toContain("O'zapft is");
  });

  test("uses singular 'month' for 1 month remaining", () => {
    const date = new Date(2026, 7, 26); // August 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.monthsRemaining).toBe(1);
    expect(result.message).toContain("1 MONTH");
  });

  test("includes year in message", () => {
    const date = new Date(2027, 1, 1); // February 1, 2027
    const result = generateCountdownMessage(date);
    expect(result.message).toContain("2027");
  });

  test("returns correct monthsRemaining value", () => {
    const date = new Date(2026, 4, 26); // May 26, 2026
    const result = generateCountdownMessage(date);
    expect(result.monthsRemaining).toBe(4);
  });
});
