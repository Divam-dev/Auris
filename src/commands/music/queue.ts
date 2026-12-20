import type { Command } from '../../types/command.ts';
import { MessageFlags } from 'discord.js';
import { useQueue } from 'discord-player';

const queue: Command = {
  requireVoiceChannel: true,
  data: {
    name: 'queue',
    description: 'Show the current queue',
  },
  async run(interaction) {
    const queue = useQueue();

    if (!queue || !queue.isPlaying()) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const currentTrack = queue.currentTrack;

    const upcomingTracks = queue.tracks.toArray().slice(0, 10); // Show only the next 10 tracks

    const message =
      `Now playing: **${currentTrack?.title ?? 'unknown track'}**\n\n` +
      (upcomingTracks.length > 0
        ? `Up next:\n${upcomingTracks.map((track, index) => `${index + 1}. ${track.title}`).join('\n')}`
        : 'No more songs in the queue.');

    return interaction.reply({
      content: message,
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default queue;
