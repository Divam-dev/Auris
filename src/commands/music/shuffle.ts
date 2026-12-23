import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const shuffle: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'shuffle',
    description: 'Shuffle the upcoming songs',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue || queue.size < 2) {
      return interaction.reply({
        content: 'You need at least two upcoming songs to shuffle.',
        flags: MessageFlags.Ephemeral,
      });
    }

    queue.enableShuffle(false);

    return interaction.reply({
      content: `Shuffled **${queue.size}** upcoming songs.`,
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default shuffle;
