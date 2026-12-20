import { MessageFlags } from 'discord.js';
import { useQueue } from 'discord-player';
import type { Command } from '../../types/command.ts';

const skip: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'skip',
    description: 'Skip the current song',
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const track = queue.currentTrack;

    await interaction.deferReply();
    await queue.skip();

    return interaction.editReply(`Skipped **${track?.title ?? 'current track'}**`);
  },
};

export default skip;
