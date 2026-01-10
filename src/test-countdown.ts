/**
 * Test script to preview countdown messages without posting to Discord
 * Run with: bun run test:countdown
 */

import { generateCountdownMessage } from "./index";
import { getWeeksUntilOktoberfest, getNextOktoberfest } from "./oktoberfest";
import { MILESTONES } from "./config";

console.log("🍺 Oktoberfest Countdown Test\n");
console.log("=".repeat(50));

// Show next Oktoberfest date
const nextOktoberfest = getNextOktoberfest();
console.log(`\nNext Oktoberfest: ${nextOktoberfest.toDateString()}`);
console.log(`Weeks remaining: ${getWeeksUntilOktoberfest()}\n`);

// Show today's message
console.log("📅 This week's message:");
console.log("-".repeat(50));
const today = generateCountdownMessage();
console.log(today.message);
console.log(`\n  Is milestone: ${today.isMilestone}`);
console.log(`  Uses @everyone: ${today.useMention}\n`);

// Preview all milestone messages
console.log("=".repeat(50));
console.log("\n🎉 All Milestone Messages Preview (Month Markers):\n");

const milestoneWeeks = Object.keys(MILESTONES)
  .map(Number)
  .sort((a, b) => b - a);

for (const weeks of milestoneWeeks) {
  // Create a fake date that would result in this many weeks remaining
  const fakeDate = new Date(nextOktoberfest);
  fakeDate.setDate(fakeDate.getDate() - weeks * 7);

  const { message, useMention } = generateCountdownMessage(fakeDate);
  const milestone = MILESTONES[weeks];
  const mentionLabel = useMention ? " [📢 @everyone]" : "";

  console.log(`${weeks} weeks (${milestone.label})${mentionLabel}:`);
  console.log(`  ${message}\n`);
}
