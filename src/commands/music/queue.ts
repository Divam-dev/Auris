import { useQueue } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const queue: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'queue',
    description: 'Show the current queue',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    const currentTitle = queue.currentTrack?.title ?? 'unknown track';
    const upcoming = queue.tracks
      .toArray()
      .slice(0, 10)
      .map((track, index) => `${index + 1}. ${track.title}`);

    const message =
      `Now playing: **${currentTitle}**\n\n` +
      (upcoming.length ? `Up next:\n${upcoming.join('\n')}` : 'No more songs in the queue.');

    return reply.info(interaction, message);
  },
};

export default queue;
