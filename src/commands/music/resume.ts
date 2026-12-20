import type { Command } from '../../types/command.ts';
import { MessageFlags } from 'discord.js';
import { useTimeline } from 'discord-player';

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

    const wasPaused = timeline.paused;

    if (!wasPaused) {
      return interaction.reply({
        content: 'The song is already playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    await timeline.resume();

    return interaction.reply({
      content: 'The song has been resumed.',
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default resume;
