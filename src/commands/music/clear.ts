import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const clear: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'clear',
    description: 'Clear the current queue',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue) {
      return interaction.reply({
        content: 'There is no queue to clear.',
        flags: MessageFlags.Ephemeral,
      });
    }

    queue.clear();

    return interaction.reply({
      content: 'The queue has been cleared.',
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default clear;
