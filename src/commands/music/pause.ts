import type { Command } from '../../types/command.ts';
import { MessageFlags } from 'discord.js';
import { useTimeline } from 'discord-player';

const pause: Command = {
  requireVoiceChannel: true,
  data: {
    name: 'pause',
    description: 'Pause the current song',
  },
  async run(interaction) {
    const timeline = useTimeline();

    if (!timeline?.track) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const wasPaused = timeline.paused;

    if (wasPaused) {
      return interaction.reply({
        content: 'The song is already paused.',
        flags: MessageFlags.Ephemeral,
      });
    }

    await timeline.pause();

    return interaction.reply({
      content: 'The song has been paused.',
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default pause;
