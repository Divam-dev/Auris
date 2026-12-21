import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const nowPlaying: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'now-playing',
    description: 'Show the currently playing song',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const title = queue.currentTrack?.title ?? 'unknown track';

    return interaction.reply({
      content: `Now playing: **${title}**`,
      flags: MessageFlags.Ephemeral | MessageFlags.SuppressEmbeds,
    });
  },
};

export default nowPlaying;
