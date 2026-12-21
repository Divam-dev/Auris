import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const skip: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'skip',
    description: 'Skip the current song',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    await interaction.deferReply();

    const track = await queue.skip();

    if (!track) return interaction.editReply('There is no song currently playing.');

    return interaction.editReply({
      content: `Skipped **${track.title}**`,
      flags: MessageFlags.SuppressEmbeds,
    });
  },
};

export default skip;
