import { MessageFlags, type EmbedBuilder } from 'discord.js';

import type { Interaction } from '../types/command.ts';
import { embed } from './embed.ts';

async function send(interaction: Interaction, message: EmbedBuilder) {
  const options = { embeds: [message], flags: MessageFlags.Ephemeral } as const;

  if (!interaction.deferred && !interaction.replied) {
    return interaction.reply(options);
  }

  if (interaction.ephemeral) {
    return interaction.editReply({ content: null, embeds: [message] });
  }

  if (!interaction.replied) {
    // A public deferred reply cannot be edited into a private one.
    await interaction.deleteReply();
  }

  return interaction.followUp(options);
}

export const reply = {
  defer: (interaction: Interaction) => interaction.deferReply({ flags: MessageFlags.Ephemeral }),

  success: (interaction: Interaction, text: string) => send(interaction, embed.success(text)),
  error: (interaction: Interaction, text: string) => send(interaction, embed.error(text)),
  info: (interaction: Interaction, text: string) => send(interaction, embed.info(text)),
};
