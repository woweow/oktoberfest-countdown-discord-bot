import { describe, expect, test } from "bun:test";
import {
  MILESTONES,
  isMilestone,
  getMilestone,
  formatMilestoneMessage,
} from "./config";

describe("MILESTONES", () => {
  test("contains expected milestone days", () => {
    const expectedDays = [100, 75, 50, 30, 25, 14, 7, 3, 2, 1, 0];
    for (const day of expectedDays) {
      expect(MILESTONES[day]).toBeDefined();
    }
  });

  test("all milestones have required properties", () => {
    for (const [day, config] of Object.entries(MILESTONES)) {
      expect(typeof config.mention).toBe("boolean");
      expect(typeof config.message).toBe("string");
      expect(config.message.length).toBeGreaterThan(0);
    }
  });

  test("day 0 (Oktoberfest day) is a milestone", () => {
    expect(MILESTONES[0]).toBeDefined();
    expect(MILESTONES[0].mention).toBe(true);
  });
});

describe("isMilestone", () => {
  test("returns true for milestone days", () => {
    expect(isMilestone(100)).toBe(true);
    expect(isMilestone(50)).toBe(true);
    expect(isMilestone(0)).toBe(true);
  });

  test("returns false for non-milestone days", () => {
    expect(isMilestone(99)).toBe(false);
    expect(isMilestone(45)).toBe(false);
    expect(isMilestone(200)).toBe(false);
  });
});

describe("getMilestone", () => {
  test("returns config for milestone days", () => {
    const milestone = getMilestone(100);
    expect(milestone).not.toBeNull();
    expect(milestone?.mention).toBe(true);
    expect(milestone?.message).toContain("100");
  });

  test("returns null for non-milestone days", () => {
    expect(getMilestone(99)).toBeNull();
    expect(getMilestone(42)).toBeNull();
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
