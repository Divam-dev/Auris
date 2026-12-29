import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const skip: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'skip',
    description: 'Skip the current song',
  },

  async run(interaction) {
    const queue = useQueue();

    await reply.defer(interaction);

    const track = await queue?.skip();

    if (!queue || !track) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    if (!queue.isPlaying() && !queue.size) {
      await queue.stop();
    }

    return reply.success(interaction, `Skipped **${track.title}**`);
  },
};

export default skip;
