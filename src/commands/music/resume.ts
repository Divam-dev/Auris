import { useTimeline } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const resume: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'resume',
    description: 'Resume the current song',
  },

  async run(interaction) {
    const timeline = useTimeline();

    if (!timeline?.track) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    if (!timeline.paused) {
      return interaction.reply({
        content: 'The song is already playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const resumed = await timeline.resume();

    return interaction.reply({
      content: resumed ? 'The song has been resumed.' : 'There is no song currently playing.',
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default resume;
