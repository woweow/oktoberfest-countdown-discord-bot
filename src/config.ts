/**
 * Milestone configuration for Oktoberfest countdown
 * Milestones are based on months remaining (triggered monthly)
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
 * Key is the number of MONTHS remaining (since we check monthly)
 */
export const MILESTONES: Record<number, MilestoneConfig> = {
  6: {
    mention: false,
    message: "6 MONTHS until Oktoberfest {year}! The countdown has officially begun!",
    label: "6 months",
  },
  5: {
    mention: false,
    message: "5 MONTHS to go! Time to start thinking about your Oktoberfest plans!",
    label: "5 months",
  },
  4: {
    mention: false,
    message: "4 MONTHS until Oktoberfest {year}! Summer is coming, and so is the beer!",
    label: "4 months",
  },
  3: {
    mention: false,
    message: "3 MONTHS remaining! Oktoberfest {year} is getting closer!",
    label: "3 months",
  },
  2: {
    mention: false,
    message: "2 MONTHS to go! Have you picked out your lederhosen or dirndl yet?",
    label: "2 months",
  },
  1: {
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
 * Check if a given month count is a milestone
 */
export function isMilestone(months: number): boolean {
  return months in MILESTONES;
}

/**
 * Get milestone config for a given month count
 */
export function getMilestone(months: number): MilestoneConfig | null {
  return MILESTONES[months] ?? null;
}

/**
 * Format a milestone message with the year
 */
export function formatMilestoneMessage(message: string, year: number): string {
  return message.replace(/{year}/g, year.toString());
}
