import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const nowPlaying: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'now-playing',
    description: 'Show the currently playing song',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    const title = queue.currentTrack?.title ?? 'unknown track';

    return reply.info(interaction, `Now playing: **${title}**`);
  },
};

export default nowPlaying;
