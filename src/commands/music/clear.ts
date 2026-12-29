import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const clear: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'clear',
    description: 'Clear the current queue',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue) {
      return reply.error(interaction, 'There is no queue to clear.');
    }

    queue.clear();

    return reply.success(interaction, 'The queue has been cleared.');
  },
};

export default clear;
