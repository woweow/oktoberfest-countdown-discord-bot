/**
 * Oktoberfest date calculations
 * Target date: September 26th each year
 */

const OKTOBERFEST_MONTH = 8; // September (0-indexed)
const OKTOBERFEST_DAY = 26;

/**
 * Get the next Oktoberfest date from a given reference date
 */
export function getNextOktoberfest(from: Date = new Date()): Date {
  const year = from.getFullYear();

  // Create this year's Oktoberfest date
  const thisYearOktoberfest = new Date(year, OKTOBERFEST_MONTH, OKTOBERFEST_DAY);

  // If this year's date has passed, use next year
  if (from > thisYearOktoberfest) {
    return new Date(year + 1, OKTOBERFEST_MONTH, OKTOBERFEST_DAY);
  }

  return thisYearOktoberfest;
}

/**
 * Calculate days remaining until Oktoberfest
 * Returns 0 on the day itself, negative if past
 */
export function getDaysUntilOktoberfest(from: Date = new Date()): number {
  const oktoberfest = getNextOktoberfest(from);

  // Normalize both dates to midnight for accurate day calculation
  const fromMidnight = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const oktoberfestMidnight = new Date(
    oktoberfest.getFullYear(),
    oktoberfest.getMonth(),
    oktoberfest.getDate()
  );

  const diffTime = oktoberfestMidnight.getTime() - fromMidnight.getTime();
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  return diffDays;
}

/**
 * Calculate weeks remaining until Oktoberfest
 * Returns 0 on the week of Oktoberfest
 */
export function getWeeksUntilOktoberfest(from: Date = new Date()): number {
  const days = getDaysUntilOktoberfest(from);
  return Math.floor(days / 7);
}

/**
 * Calculate months remaining until Oktoberfest
 * Uses calendar months for accurate month counting
 * Returns 0 when less than 1 month away
 */
export function getMonthsUntilOktoberfest(from: Date = new Date()): number {
  const oktoberfest = getNextOktoberfest(from);

  // Calculate the difference in months
  const fromYear = from.getFullYear();
  const fromMonth = from.getMonth();
  const fromDay = from.getDate();

  const oktYear = oktoberfest.getFullYear();
  const oktMonth = oktoberfest.getMonth();
  const oktDay = oktoberfest.getDate();

  // Total months difference
  let months = (oktYear - fromYear) * 12 + (oktMonth - fromMonth);

  // If we haven't reached the day of the month yet, subtract one month
  if (fromDay > oktDay) {
    months--;
  }

  return Math.max(0, months);
}

/**
 * Check if today is Oktoberfest
 */
export function isOktoberfestDay(date: Date = new Date()): boolean {
  return getDaysUntilOktoberfest(date) === 0;
}

/**
 * Get the year of the next Oktoberfest
 */
export function getOktoberfestYear(from: Date = new Date()): number {
  return getNextOktoberfest(from).getFullYear();
}
