/**
 * Main countdown logic for Oktoberfest Discord bot
 */

import { getMonthsUntilOktoberfest, getDaysUntilOktoberfest, getOktoberfestYear } from "./oktoberfest.js";
import { getMilestone, formatMilestoneMessage } from "./config.js";
import { createDiscordClient, getChannelId } from "./discord.js";

export interface CountdownResult {
  success: boolean;
  monthsRemaining: number;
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
  monthsRemaining: number;
} {
  const monthsRemaining = getMonthsUntilOktoberfest(date);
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
        monthsRemaining: 0,
      };
    }
  }

  // Check for month-based milestones
  const milestone = getMilestone(monthsRemaining);
  if (milestone) {
    const message = formatMilestoneMessage(milestone.message, year);
    return {
      message: milestone.mention ? `@everyone\n\n🍺🎉 **${message}** 🎉🍺` : `🍺 **${message}** 🍺`,
      isMilestone: true,
      useMention: milestone.mention,
      monthsRemaining,
    };
  }

  // Regular monthly message
  const monthsText = monthsRemaining === 1 ? "month" : "months";
  return {
    message: `🍺 **${monthsRemaining} ${monthsText}** until Oktoberfest ${year}!`,
    isMilestone: false,
    useMention: false,
    monthsRemaining,
  };
}

/**
 * Run the countdown and post to Discord
 */
export async function runCountdown(date: Date = new Date()): Promise<CountdownResult> {
  const { message, isMilestone: milestone, useMention, monthsRemaining } = generateCountdownMessage(date);

  try {
    const client = createDiscordClient();
    const channelId = getChannelId();

    await client.sendMessage(channelId, {
      content: message,
      allowMentions: useMention,
    });

    return {
      success: true,
      monthsRemaining,
      isMilestone: milestone,
      message,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      monthsRemaining,
      isMilestone: milestone,
      message,
      error: errorMessage,
    };
  }
}
