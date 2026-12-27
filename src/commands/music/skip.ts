import { useQueue } from 'discord-player';
import { MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

const skip: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'skip',
    description: 'Skip the current song',
  },

  async run(interaction) {
    const queue = useQueue();

    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

    const track = await queue?.skip();

    if (!queue || !track) {
      return interaction.editReply('There is no song currently playing.');
    }

    if (!queue.isPlaying() && !queue.size) {
      await queue.stop();
    }

    return interaction.editReply({
      content: `Skipped **${track.title}**`,
      flags: MessageFlags.SuppressEmbeds,
    });
  },
};

export default skip;
