# Oktoberfest Countdown Discord Bot

A serverless Discord bot that posts weekly countdown messages to Oktoberfest (September 26th). Features milestone alerts with @everyone mentions at monthly intervals.

## Features

- **Weekly countdown** - Posts the weeks remaining until Oktoberfest every Saturday at 9 AM PST
- **Month milestones** - Special messages with @everyone mentions at 6, 5, 4, 3, 2, and 1 month(s) remaining
- **Oktoberfest day alert** - Special celebration message on the day itself
- **Serverless architecture** - Runs on Vercel with cron triggers (no always-on server needed)
- **Zero dependencies** - Uses Discord REST API directly

## Tech Stack

- **Runtime**: Bun / Node.js
- **Language**: TypeScript
- **Hosting**: Vercel (serverless functions)
- **Scheduling**: Vercel Cron

## Setup

### 1. Create a Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name (e.g., "Oktoberfest Countdown")
3. Go to the "Bot" section in the left sidebar
4. Click "Add Bot"
5. Under "Token", click "Copy" to copy your bot token (keep this secret!)
6. Under "Privileged Gateway Intents", you don't need any special intents for this bot

### 2. Invite the Bot to Your Server

1. In the Developer Portal, go to "OAuth2" > "URL Generator"
2. Under "Scopes", select `bot`
3. Under "Bot Permissions", select:
   - Send Messages
   - Mention Everyone (for milestone alerts)
4. Copy the generated URL and open it in your browser
5. Select your server and authorize the bot

### 3. Get Your Channel ID

1. In Discord, enable Developer Mode: User Settings > App Settings > Advanced > Developer Mode
2. Right-click the channel where you want countdown messages
3. Click "Copy ID"

### 4. Deploy to Vercel

1. Fork or clone this repository
2. Install the [Vercel CLI](https://vercel.com/docs/cli): `npm i -g vercel`
3. Run `vercel` to deploy
4. Set up environment variables in Vercel:
   ```
   DISCORD_BOT_TOKEN=your_bot_token_here
   DISCORD_CHANNEL_ID=your_channel_id_here
   CRON_SECRET=generate_a_random_secret
   ```

### 5. Configure Environment Variables

In the Vercel dashboard:
1. Go to your project settings
2. Navigate to "Environment Variables"
3. Add the following:

| Variable | Description |
|----------|-------------|
| `DISCORD_BOT_TOKEN` | Your bot token from the Discord Developer Portal |
| `DISCORD_CHANNEL_ID` | The channel ID where messages will be posted |
| `CRON_SECRET` | A random secret string to secure the endpoint |

## Local Development

### Prerequisites

- [Bun](https://bun.sh/) installed

### Setup

```bash
# Install dependencies
bun install

# Copy environment template
cp .env.example .env

# Edit .env with your values
```

### Run Unit Tests

```bash
bun test
```

### Preview Messages

Preview countdown messages without posting to Discord:

```bash
bun run test:countdown
```

### Local Server

```bash
bun run dev
```

## Manual Trigger Endpoint

After deploying, you can use the `/api/test` endpoint to trigger messages manually:

### Preview (no Discord post)

```bash
# Preview this week's message
curl https://your-app.vercel.app/api/test

# Preview a specific milestone (e.g., 13 weeks / 3 months remaining)
curl https://your-app.vercel.app/api/test?weeks=13
```

### Send to Discord

```bash
# Send this week's actual message
curl -X POST https://your-app.vercel.app/api/test \
  -H "Authorization: Bearer YOUR_CRON_SECRET"

# Send a simulated milestone message (e.g., test the 6-month message)
curl -X POST "https://your-app.vercel.app/api/test?weeks=26" \
  -H "Authorization: Bearer YOUR_CRON_SECRET"
```

This is useful for:
- Testing your deployment works correctly
- Previewing what messages look like
- Manually triggering a message without waiting for the cron

## Customization

### Milestones

Edit `src/config.ts` to customize which weeks trigger milestone alerts and their messages:

```typescript
export const MILESTONES: Record<number, MilestoneConfig> = {
  26: {  // ~6 months
    mention: true,  // Use @everyone
    message: "6 MONTHS until Oktoberfest {year}!",
    label: "6 months",
  },
  // Add more milestones...
};
```

### Schedule

Edit `vercel.json` to change when the weekly message is posted:

```json
{
  "crons": [{
    "path": "/api/cron/countdown",
    "schedule": "0 17 * * 6"  // Every Saturday at 17:00 UTC = 9 AM PST
  }]
}
```

**Note**: Vercel cron uses UTC. The default schedule (17:00 UTC on Saturdays) equals 9 AM PST / 10 AM PDT.

## Message Examples

**Regular weekly message:**
> 🍺 **22 weeks** until Oktoberfest 2026!

**Milestone message (3 months / 13 weeks):**
> @everyone
>
> 🍺🎉 **3 MONTHS remaining! Oktoberfest 2026 is getting closer!** 🎉🍺

**Oktoberfest day:**
> @everyone
>
> 🍺🎉 **IT'S OKTOBERFEST! O'zapft is! (The keg is tapped!) Prost!** 🎉🍺

## Milestone Schedule

| Weeks | Approximate | Alert |
|-------|-------------|-------|
| 26 | 6 months | @everyone |
| 22 | 5 months | @everyone |
| 17 | 4 months | @everyone |
| 13 | 3 months | @everyone |
| 9 | 2 months | @everyone |
| 4 | 1 month | @everyone |
| 0 | Oktoberfest! | @everyone |

## License

MIT
