import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const stop: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'stop',
    description: 'Stop the current song and clear the queue',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue) {
      return interaction.reply({
        content: 'There is no queue to stop.',
        flags: MessageFlags.Ephemeral,
      });
    }

    await queue.destroy();

    return interaction.reply({
      content: 'The current song has been stopped.',
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default stop;
