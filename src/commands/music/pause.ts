import { useTimeline } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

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

    if (timeline.paused) {
      return interaction.reply({
        content: 'The song is already paused.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const paused = await timeline.pause();

    return interaction.reply({
      content: paused ? 'The song has been paused.' : 'There is no song currently playing.',
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default pause;
