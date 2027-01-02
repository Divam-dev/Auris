import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const stop: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'stop',
    description: 'Stop playback and clear the queue',
  },

  async run(interaction) {
    await reply.defer(interaction);

    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return reply.error(interaction, 'There is nothing to stop.');
    }

    await queue.stop();
    queue.clear();

    return reply.success(interaction, 'Playback stopped and the queue has been cleared.');
  },
};

export default stop;
