/**
 * Milestone configuration for Oktoberfest countdown
 */

export interface MilestoneConfig {
  /** Whether to use @everyone mention */
  mention: boolean;
  /** Custom message for this milestone */
  message: string;
}

/**
 * Milestone definitions
 * Key is the number of days remaining
 */
export const MILESTONES: Record<number, MilestoneConfig> = {
  100: {
    mention: true,
    message: "100 DAYS until Oktoberfest {year}! The official countdown has begun!",
  },
  75: {
    mention: true,
    message: "75 days to go! Time to start planning your Oktoberfest adventure!",
  },
  50: {
    mention: true,
    message: "HALFWAY THERE! Only 50 days until Oktoberfest {year}!",
  },
  30: {
    mention: true,
    message: "One month to go! 30 days until the beer starts flowing!",
  },
  25: {
    mention: true,
    message: "25 days remaining! Have you picked out your lederhosen or dirndl yet?",
  },
  14: {
    mention: true,
    message: "Two weeks! 14 days until Oktoberfest {year}!",
  },
  7: {
    mention: true,
    message: "ONE WEEK TO GO! 7 days until Oktoberfest! The excitement is building!",
  },
  3: {
    mention: true,
    message: "Just 3 days! Oktoberfest {year} is almost here!",
  },
  2: {
    mention: true,
    message: "2 DAYS! The countdown is almost over!",
  },
  1: {
    mention: true,
    message: "TOMORROW IS THE DAY! 1 day until Oktoberfest {year}!",
  },
  0: {
    mention: true,
    message: "IT'S OKTOBERFEST! O'zapft is! (The keg is tapped!) Prost!",
  },
};

/**
 * Check if a given day count is a milestone
 */
export function isMilestone(days: number): boolean {
  return days in MILESTONES;
}

/**
 * Get milestone config for a given day count
 */
export function getMilestone(days: number): MilestoneConfig | null {
  return MILESTONES[days] ?? null;
}

/**
 * Format a milestone message with the year
 */
export function formatMilestoneMessage(message: string, year: number): string {
  return message.replace(/{year}/g, year.toString());
}
