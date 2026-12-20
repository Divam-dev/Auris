import type { Command } from '../../types/command.ts';
import { MessageFlags } from 'discord.js';
import { useQueue } from 'discord-player';

const nowPlaying: Command = {
  requireVoiceChannel: true,
  data: {
    name: 'now-playing',
    description: 'Show the currently playing song',
  },
  async run(interaction) {
    const queue = useQueue();

    if (!queue || !queue.isPlaying()) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const track = queue.currentTrack;

    return interaction.reply({
      content: `Now playing: **${track?.title ?? 'unknown track'}**`,
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default nowPlaying;
