/**
 * Main countdown logic for Oktoberfest Discord bot
 */

import { getDaysUntilOktoberfest, getOktoberfestYear } from "./oktoberfest";
import { getMilestone, isMilestone, formatMilestoneMessage } from "./config";
import { createDiscordClient, getChannelId } from "./discord";

export interface CountdownResult {
  success: boolean;
  daysRemaining: number;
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
  daysRemaining: number;
} {
  const daysRemaining = getDaysUntilOktoberfest(date);
  const year = getOktoberfestYear(date);
  const milestone = getMilestone(daysRemaining);

  if (milestone) {
    // It's a milestone day!
    const message = formatMilestoneMessage(milestone.message, year);
    return {
      message: milestone.mention ? `@everyone\n\n🍺🎉 **${message}** 🎉🍺` : `🍺 **${message}** 🍺`,
      isMilestone: true,
      useMention: milestone.mention,
      daysRemaining,
    };
  }

  // Regular daily message
  const daysText = daysRemaining === 1 ? "day" : "days";
  return {
    message: `🍺 **${daysRemaining} ${daysText}** until Oktoberfest ${year}!`,
    isMilestone: false,
    useMention: false,
    daysRemaining,
  };
}

/**
 * Run the countdown and post to Discord
 */
export async function runCountdown(date: Date = new Date()): Promise<CountdownResult> {
  const { message, isMilestone: milestone, useMention, daysRemaining } = generateCountdownMessage(date);

  try {
    const client = createDiscordClient();
    const channelId = getChannelId();

    await client.sendMessage(channelId, {
      content: message,
      allowMentions: useMention,
    });

    return {
      success: true,
      daysRemaining,
      isMilestone: milestone,
      message,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return {
      success: false,
      daysRemaining,
      isMilestone: milestone,
      message,
      error: errorMessage,
    };
  }
}
