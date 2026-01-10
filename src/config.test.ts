import { describe, expect, test } from "bun:test";
import {
  MILESTONES,
  isMilestone,
  getMilestone,
  formatMilestoneMessage,
} from "./config";

describe("MILESTONES", () => {
  test("contains expected milestone weeks (month markers)", () => {
    const expectedWeeks = [26, 22, 17, 13, 9, 4, 0]; // 6, 5, 4, 3, 2, 1 months + day 0
    for (const week of expectedWeeks) {
      expect(MILESTONES[week]).toBeDefined();
    }
  });

  test("all milestones have required properties", () => {
    for (const [week, config] of Object.entries(MILESTONES)) {
      expect(typeof config.mention).toBe("boolean");
      expect(typeof config.message).toBe("string");
      expect(config.message.length).toBeGreaterThan(0);
      expect(typeof config.label).toBe("string");
    }
  });

  test("week 0 (Oktoberfest day) is a milestone", () => {
    expect(MILESTONES[0]).toBeDefined();
    expect(MILESTONES[0].mention).toBe(true);
  });

  test("all month milestones use @everyone", () => {
    for (const config of Object.values(MILESTONES)) {
      expect(config.mention).toBe(true);
    }
  });
});

describe("isMilestone", () => {
  test("returns true for milestone weeks", () => {
    expect(isMilestone(26)).toBe(true); // 6 months
    expect(isMilestone(13)).toBe(true); // 3 months
    expect(isMilestone(4)).toBe(true);  // 1 month
    expect(isMilestone(0)).toBe(true);  // Oktoberfest day
  });

  test("returns false for non-milestone weeks", () => {
    expect(isMilestone(25)).toBe(false);
    expect(isMilestone(10)).toBe(false);
    expect(isMilestone(52)).toBe(false);
  });
});

describe("getMilestone", () => {
  test("returns config for milestone weeks", () => {
    const milestone = getMilestone(26);
    expect(milestone).not.toBeNull();
    expect(milestone?.mention).toBe(true);
    expect(milestone?.message).toContain("6 MONTHS");
    expect(milestone?.label).toBe("6 months");
  });

  test("returns null for non-milestone weeks", () => {
    expect(getMilestone(25)).toBeNull();
    expect(getMilestone(15)).toBeNull();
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
