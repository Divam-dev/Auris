import { ApplicationCommandOptionType, MessageFlags } from 'discord.js';
import type { Command } from '../../types/Command.ts';
import { player } from '../../core/player.ts';

const play: Command = {
  data: {
    name: 'play',
    description: 'Play a song',
    options: [
      {
        name: 'query',
        description: 'Provides the song name or URL',
        type: ApplicationCommandOptionType.String,
        required: true,
      },
    ],
  },

  async run(interaction) {
    const channel = interaction.member.voice.channel;

    if (!channel) {
      return interaction.reply({
        content: 'Join a voice channel first.',
        flags: MessageFlags.Ephemeral,
      });
    }

    // Searching and connecting can take longer than Discord's 3 second reply window.
    await interaction.deferReply();

    const { track } = await player.play(channel, interaction.options.getString('query', true), {
      requestedBy: interaction.user.id,
      nodeOptions: { lifecycle: { leaveOnEnd: true, leaveOnEndCooldown: 30_000 } },
    });

    return interaction.editReply(
      track ? `Queued **${track.title}**` : 'No playable audio found at that link.',
    );
  },
};

export default play;
