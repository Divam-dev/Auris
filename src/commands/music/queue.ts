import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const queue: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'queue',
    description: 'Show the current queue',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const currentTitle = queue.currentTrack?.title ?? 'unknown track';
    const upcoming = queue.tracks
      .toArray()
      .slice(0, 10)
      .map((track, index) => `${index + 1}. ${track.title}`);

    const message =
      `Now playing: **${currentTitle}**\n\n` +
      (upcoming.length ? `Up next:\n${upcoming.join('\n')}` : 'No more songs in the queue.');

    return interaction.reply({
      content: message,
      flags: MessageFlags.Ephemeral | MessageFlags.SuppressEmbeds,
    });
  },
};

export default queue;
