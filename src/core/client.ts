import { Client, GatewayIntentBits } from 'discord.js';

export const client = new Client({
  allowedMentions: { parse: [] },
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildVoiceStates],
});
