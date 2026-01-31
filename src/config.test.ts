import { describe, expect, test } from "bun:test";
import {
  MILESTONES,
  isMilestone,
  getMilestone,
  formatMilestoneMessage,
} from "./config";

describe("MILESTONES", () => {
  test("contains expected milestone months", () => {
    const expectedMonths = [6, 5, 4, 3, 2, 1, 0]; // 6 down to 1 months + day 0
    for (const month of expectedMonths) {
      expect(MILESTONES[month]).toBeDefined();
    }
  });

  test("all milestones have required properties", () => {
    for (const [month, config] of Object.entries(MILESTONES)) {
      expect(typeof config.mention).toBe("boolean");
      expect(typeof config.message).toBe("string");
      expect(config.message.length).toBeGreaterThan(0);
      expect(typeof config.label).toBe("string");
    }
  });

  test("month 0 (Oktoberfest day) is a milestone", () => {
    expect(MILESTONES[0]).toBeDefined();
    expect(MILESTONES[0].message).toContain("OKTOBERFEST");
  });
});

describe("isMilestone", () => {
  test("returns true for milestone months", () => {
    expect(isMilestone(6)).toBe(true); // 6 months
    expect(isMilestone(3)).toBe(true); // 3 months
    expect(isMilestone(1)).toBe(true); // 1 month
    expect(isMilestone(0)).toBe(true); // Oktoberfest day
  });

  test("returns false for non-milestone months", () => {
    expect(isMilestone(7)).toBe(false);
    expect(isMilestone(10)).toBe(false);
    expect(isMilestone(12)).toBe(false);
  });
});

describe("getMilestone", () => {
  test("returns config for milestone months", () => {
    const milestone = getMilestone(6);
    expect(milestone).not.toBeNull();
    expect(milestone?.message).toContain("6 MONTHS");
    expect(milestone?.label).toBe("6 months");
  });

  test("returns null for non-milestone months", () => {
    expect(getMilestone(7)).toBeNull();
    expect(getMilestone(10)).toBeNull();
  });
});

describe("formatMilestoneMessage", () => {
  test("replaces {year} placeholder with actual year", () => {
    const message = "Countdown to Oktoberfest {year}!";
    const result = formatMilestoneMessage(message, 2026);
    expect(result).toBe("Countdown to Oktoberfest 2026!");
  });

  test("replaces multiple {year} placeholders", () => {
    const message = "{year} is the year! See you in {year}!";
    const result = formatMilestoneMessage(message, 2027);
    expect(result).toBe("2027 is the year! See you in 2027!");
  });

  test("returns message unchanged if no placeholder", () => {
    const message = "Get ready for Oktoberfest!";
    const result = formatMilestoneMessage(message, 2026);
    expect(result).toBe("Get ready for Oktoberfest!");
  });
});
