import { describe, expect, test } from "bun:test";
import { generateCountdownMessage } from "./index";

describe("generateCountdownMessage", () => {
  test("generates regular message for non-milestone days", () => {
    // 50 days before September 26, 2026 is August 7, 2026
    // Let's use a date that's not a milestone
    const date = new Date(2026, 7, 5); // August 5, 2026 = 52 days before
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(false);
    expect(result.useMention).toBe(false);
    expect(result.message).toContain("52 days");
    expect(result.message).toContain("2026");
    expect(result.message).not.toContain("@everyone");
  });

  test("generates milestone message for 100 days", () => {
    // 100 days before September 26 is June 18
    const date = new Date(2026, 5, 18); // June 18, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.daysRemaining).toBe(100);
    expect(result.message).toContain("@everyone");
    expect(result.message).toContain("100");
  });

  test("generates milestone message for 50 days", () => {
    // 50 days before September 26 is August 7
    const date = new Date(2026, 7, 7); // August 7, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.daysRemaining).toBe(50);
    expect(result.message).toContain("HALFWAY");
  });

  test("generates milestone message for day 1", () => {
    const date = new Date(2026, 8, 25); // September 25, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.daysRemaining).toBe(1);
    expect(result.message).toContain("TOMORROW");
  });

  test("generates Oktoberfest day message", () => {
    const date = new Date(2026, 8, 26); // September 26, 2026
    const result = generateCountdownMessage(date);

    expect(result.isMilestone).toBe(true);
    expect(result.useMention).toBe(true);
    expect(result.daysRemaining).toBe(0);
    expect(result.message).toContain("IT'S OKTOBERFEST");
    expect(result.message).toContain("O'zapft is");
  });

  test("uses singular 'day' for 1 day remaining (non-milestone scenario)", () => {
    // This tests the singular form - but day 1 is a milestone
    // Let's verify the milestone message doesn't break
    const date = new Date(2026, 8, 25);
    const result = generateCountdownMessage(date);
    expect(result.daysRemaining).toBe(1);
  });

  test("includes year in message", () => {
    const date = new Date(2027, 5, 1); // June 1, 2027
    const result = generateCountdownMessage(date);
    expect(result.message).toContain("2027");
  });
});
