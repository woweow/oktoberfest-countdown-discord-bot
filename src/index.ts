/**
 * Main countdown logic for Oktoberfest Discord bot
 */

import { getWeeksUntilOktoberfest, getDaysUntilOktoberfest, getOktoberfestYear } from "./oktoberfest.js";
import { getMilestone, formatMilestoneMessage } from "./config.js";
import { createDiscordClient, getChannelId } from "./discord.js";

export interface CountdownResult {
  success: boolean;
  weeksRemaining: number;
  isMilestone: boolean;
  message: string;
  error?: string;
}

/**
 * Generate the countdown message for today
 */
export function generateCountdownMessage(date: Date = new Date()): {
  message: string;
  isMilestone: boolean;
  useMention: boolean;
  weeksRemaining: number;
} {
  const weeksRemaining = getWeeksUntilOktoberfest(date);
  const daysRemaining = getDaysUntilOktoberfest(date);
  const year = getOktoberfestYear(date);

  // Special case: Oktoberfest day itself
  if (daysRemaining === 0) {
    const milestone = getMilestone(0);
    if (milestone) {
      const message = formatMilestoneMessage(milestone.message, year);
      return {
        message: `@everyone\n\n🍺🎉 **${message}** 🎉🍺`,
        isMilestone: true,
        useMention: true,
        weeksRemaining: 0,
      };
    }
  }

  // Check for week-based milestones (month markers)
  const milestone = getMilestone(weeksRemaining);
  if (milestone) {
    const message = formatMilestoneMessage(milestone.message, year);
    return {
      message: milestone.mention ? `@everyone\n\n🍺🎉 **${message}** 🎉🍺` : `🍺 **${message}** 🍺`,
      isMilestone: true,
      useMention: milestone.mention,
      weeksRemaining,
    };
  }

  // Regular weekly message
  const weeksText = weeksRemaining === 1 ? "week" : "weeks";
  return {
    message: `🍺 **${weeksRemaining} ${weeksText}** until Oktoberfest ${year}!`,
    isMilestone: false,
    useMention: false,
    weeksRemaining,
  };
}

/**
 * Run the countdown and post to Discord
 */
export async function runCountdown(date: Date = new Date()): Promise<CountdownResult> {
  const { message, isMilestone: milestone, useMention, weeksRemaining } = generateCountdownMessage(date);

  try {
    const client = createDiscordClient();
    const channelId = getChannelId();

    await client.sendMessage(channelId, {
      content: message,
      allowMentions: useMention,
    });

    return {
      success: true,
      weeksRemaining,
      isMilestone: milestone,
      message,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      weeksRemaining,
      isMilestone: milestone,
      message,
      error: errorMessage,
    };
  }
}
