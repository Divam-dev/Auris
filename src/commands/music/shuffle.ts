import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const shuffle: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'shuffle',
    description: 'Shuffle the upcoming songs',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue || queue.size < 2) {
      return reply.error(interaction, 'You need at least two upcoming songs to shuffle.');
    }

    queue.enableShuffle(false);

    return reply.success(interaction, `Shuffled **${queue.size}** upcoming songs.`);
  },
};

export default shuffle;
