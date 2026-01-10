/**
 * Discord API client for sending messages
 * Uses the Discord REST API directly (no discord.js dependency)
 */

const DISCORD_API_BASE = "https://discord.com/api/v10";

export interface SendMessageOptions {
  /** The message content */
  content: string;
  /** Whether to allow @everyone mentions */
  allowMentions?: boolean;
}

export interface DiscordMessage {
  id: string;
  channel_id: string;
  content: string;
  timestamp: string;
}

/**
 * Discord client for sending messages to a channel
 */
export class DiscordClient {
  private botToken: string;

  constructor(botToken: string) {
    if (!botToken) {
      throw new Error("Discord bot token is required");
    }
    this.botToken = botToken;
  }

  /**
   * Send a message to a Discord channel
   */
  async sendMessage(
    channelId: string,
    options: SendMessageOptions
  ): Promise<DiscordMessage> {
    const url = `${DISCORD_API_BASE}/channels/${channelId}/messages`;

    const body: Record<string, unknown> = {
      content: options.content,
    };

    // Configure allowed mentions
    if (options.allowMentions) {
      body.allowed_mentions = {
        parse: ["everyone"],
      };
    } else {
      body.allowed_mentions = {
        parse: [],
      };
    }

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bot ${this.botToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(
        `Discord API error (${response.status}): ${error}`
      );
    }

    return response.json() as Promise<DiscordMessage>;
  }
}

/**
 * Create a Discord client from environment variables
 */
export function createDiscordClient(): DiscordClient {
  const token = process.env.DISCORD_BOT_TOKEN;
  if (!token) {
    throw new Error("DISCORD_BOT_TOKEN environment variable is required");
  }
  return new DiscordClient(token);
}

/**
 * Get the channel ID from environment variables
 */
export function getChannelId(): string {
  const channelId = process.env.DISCORD_CHANNEL_ID;
  if (!channelId) {
    throw new Error("DISCORD_CHANNEL_ID environment variable is required");
  }
  return channelId;
}
