/**
 * Manual trigger endpoint for testing the Oktoberfest countdown
 *
 * Usage:
 *   POST /api/test              - Send a real message to Discord
 *   GET  /api/test              - Preview today's message (no Discord post)
 *   GET  /api/test?weeks=22     - Preview message for 22 weeks remaining
 *   POST /api/test?weeks=22     - Send message as if 22 weeks remaining
 *
 * Requires CRON_SECRET in Authorization header for POST requests
 */

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { generateCountdownMessage, runCountdown } from "../src/index.js";
import { getNextOktoberfest } from "../src/oktoberfest.js";

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  const { method } = request;
  const weeksParam = request.query.weeks;

  // Calculate the simulated date if weeks param is provided
  let simulatedDate: Date | undefined;
  if (weeksParam && typeof weeksParam === "string") {
    const weeks = parseInt(weeksParam, 10);
    if (isNaN(weeks) || weeks < 0) {
      return response.status(400).json({
        error: "Invalid 'weeks' parameter. Must be a non-negative integer.",
      });
    }
    // Calculate a date that would result in this many weeks remaining
    const nextOktoberfest = getNextOktoberfest();
    simulatedDate = new Date(nextOktoberfest);
    simulatedDate.setDate(simulatedDate.getDate() - weeks * 7);
  }

  // GET = Preview only (no Discord post)
  if (method === "GET") {
    const date = simulatedDate ?? new Date();
    const preview = generateCountdownMessage(date);

    return response.status(200).json({
      mode: "preview",
      note: "This is a preview. Use POST to send to Discord.",
      simulatedDate: simulatedDate?.toISOString(),
      ...preview,
    });
  }

  // POST = Actually send to Discord
  if (method === "POST") {
    // Verify authorization
    const authHeader = request.headers.authorization;
    const cronSecret = process.env.CRON_SECRET;

    if (!cronSecret) {
      return response.status(500).json({
        error: "CRON_SECRET not configured",
      });
    }

    if (authHeader !== `Bearer ${cronSecret}`) {
      return response.status(401).json({
        error: "Unauthorized. Include 'Authorization: Bearer <CRON_SECRET>' header.",
      });
    }

    try {
      const date = simulatedDate ?? new Date();
      const result = await runCountdown(date);

      if (result.success) {
        return response.status(200).json({
          mode: "live",
          success: true,
          simulatedDate: simulatedDate?.toISOString(),
          weeksRemaining: result.weeksRemaining,
          isMilestone: result.isMilestone,
          message: result.message,
        });
      } else {
        return response.status(500).json({
          mode: "live",
          success: false,
          error: result.error,
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      return response.status(500).json({
        mode: "live",
        success: false,
        error: errorMessage,
      });
    }
  }

  // Other methods not allowed
  return response.status(405).json({
    error: "Method not allowed. Use GET to preview or POST to send.",
  });
}
