/**
 * Vercel Cron endpoint for Oktoberfest countdown
 * Triggered monthly on the 26th at 9 AM PST (17:00 UTC)
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { runCountdown } from "../../src/index.js";

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  // Verify this is a legitimate cron request
  // Vercel automatically adds this header for cron jobs
  const authHeader = request.headers.authorization;
  const cronSecret = process.env.CRON_SECRET;

  // In production, verify the request is from Vercel cron or has valid secret
  if (process.env.NODE_ENV === "production") {
    // Check for Vercel's cron authorization or our custom secret
    if (authHeader !== `Bearer ${cronSecret}`) {
      // Also check if it's a Vercel cron job (they set a specific header)
      const isVercelCron = request.headers["x-vercel-cron"];
      if (!isVercelCron) {
        return response.status(401).json({ error: "Unauthorized" });
      }
    }
  }

  try {
    const result = await runCountdown();

    if (result.success) {
      return response.status(200).json({
        success: true,
        monthsRemaining: result.monthsRemaining,
        isMilestone: result.isMilestone,
        message: result.message,
      });
    } else {
      return response.status(500).json({
        success: false,
        error: result.error,
        monthsRemaining: result.monthsRemaining,
      });
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return response.status(500).json({
      success: false,
      error: errorMessage,
    });
  }
}
