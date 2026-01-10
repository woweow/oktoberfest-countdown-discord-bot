/**
 * Test script to preview countdown messages without posting to Discord
 * Run with: bun run test:countdown
 */

import { generateCountdownMessage } from "./index";
import { getDaysUntilOktoberfest, getNextOktoberfest } from "./oktoberfest";
import { MILESTONES } from "./config";

console.log("🍺 Oktoberfest Countdown Test\n");
console.log("=".repeat(50));

// Show next Oktoberfest date
const nextOktoberfest = getNextOktoberfest();
console.log(`\nNext Oktoberfest: ${nextOktoberfest.toDateString()}`);
console.log(`Days remaining: ${getDaysUntilOktoberfest()}\n`);

// Show today's message
console.log("📅 Today's message:");
console.log("-".repeat(50));
const today = generateCountdownMessage();
console.log(today.message);
console.log(`\n  Is milestone: ${today.isMilestone}`);
console.log(`  Uses @everyone: ${today.useMention}\n`);

// Preview all milestone messages
console.log("=".repeat(50));
console.log("\n🎉 All Milestone Messages Preview:\n");

const milestoneDays = Object.keys(MILESTONES)
  .map(Number)
  .sort((a, b) => b - a);

for (const days of milestoneDays) {
  // Create a fake date that would result in this many days remaining
  const fakeDate = new Date(nextOktoberfest);
  fakeDate.setDate(fakeDate.getDate() - days);

  const { message, useMention } = generateCountdownMessage(fakeDate);
  const mentionLabel = useMention ? " [📢 @everyone]" : "";

  console.log(`${days} days${mentionLabel}:`);
  console.log(`  ${message}\n`);
}
