import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const leave: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'leave',
    description: 'Disconnect from the voice channel',
  },

  async run(interaction) {
    await reply.defer(interaction);

    const queue = useQueue();

    if (!queue) {
      return reply.error(interaction, 'I am not in a voice channel.');
    }

    await queue.destroy();

    return reply.success(interaction, 'Disconnected from the voice channel.');
  },
};

export default leave;
