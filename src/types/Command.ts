import { type ChatInputApplicationCommandData, type ChatInputCommandInteraction } from 'discord.js';

export interface Command {
  data: ChatInputApplicationCommandData;
  run(interaction: ChatInputCommandInteraction<'cached'>): Promise<unknown>;
}
