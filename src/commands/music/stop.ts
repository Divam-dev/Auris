import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const stop: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'stop',
    description: 'Stop the current song and clear the queue',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue) {
      return reply.error(interaction, 'There is no queue to stop.');
    }

    await queue.destroy();

    return reply.success(interaction, 'The current song has been stopped.');
  },
};

export default stop;
