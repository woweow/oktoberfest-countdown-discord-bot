/**
 * Milestone configuration for Oktoberfest countdown
 * Milestones are based on months remaining (triggered weekly)
 */

export interface MilestoneConfig {
  /** Whether to use @everyone mention */
  mention: boolean;
  /** Custom message for this milestone */
  message: string;
  /** Display label for the milestone */
  label: string;
}

/**
 * Milestone definitions
 * Key is the number of WEEKS remaining (since we check weekly)
 * Months are approximated as 4.33 weeks each
 */
export const MILESTONES: Record<number, MilestoneConfig> = {
  26: {
    mention: false,
    message: "6 MONTHS until Oktoberfest {year}! The countdown has officially begun!",
    label: "6 months",
  },
  22: {
    mention: false,
    message: "5 MONTHS to go! Time to start thinking about your Oktoberfest plans!",
    label: "5 months",
  },
  17: {
    mention: false,
    message: "4 MONTHS until Oktoberfest {year}! Summer is coming, and so is the beer!",
    label: "4 months",
  },
  13: {
    mention: false,
    message: "3 MONTHS remaining! Oktoberfest {year} is getting closer!",
    label: "3 months",
  },
  9: {
    mention: false,
    message: "2 MONTHS to go! Have you picked out your lederhosen or dirndl yet?",
    label: "2 months",
  },
  4: {
    mention: false,
    message: "1 MONTH until Oktoberfest {year}! The final countdown begins!",
    label: "1 month",
  },
  0: {
    mention: false,
    message: "IT'S OKTOBERFEST! O'zapft is! (The keg is tapped!) Prost!",
    label: "Oktoberfest day",
  },
};

/**
 * Check if a given week count is a milestone
 */
export function isMilestone(weeks: number): boolean {
  return weeks in MILESTONES;
}

/**
 * Get milestone config for a given week count
 */
export function getMilestone(weeks: number): MilestoneConfig | null {
  return MILESTONES[weeks] ?? null;
}

/**
 * Format a milestone message with the year
 */
export function formatMilestoneMessage(message: string, year: number): string {
  return message.replace(/{year}/g, year.toString());
}
