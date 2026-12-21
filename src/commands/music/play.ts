import { ApplicationCommandOptionType, MessageFlags } from 'discord.js';

import { maxQueryLength, nodeOptions } from '../../config/player.ts';
import { player } from '../../core/player.ts';
import type { Command } from '../../types/command.ts';
import { checkVoicePermissions } from '../../utils/voice.ts';

const play: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'play',
    description: 'Play a song',
    options: [
      {
        name: 'query',
        description: 'Provides the song name or URL',
        type: ApplicationCommandOptionType.String,
        required: true,
        maxLength: maxQueryLength,
      },
    ],
  },

  async run(interaction, channel) {
    const query = interaction.options.getString('query', true);
    const error = checkVoicePermissions(channel);

    if (error) {
      return interaction.reply({
        content: error,
        flags: MessageFlags.Ephemeral,
      });
    }

    await interaction.deferReply();

    const { track } = await player.play(channel, query, {
      requestedBy: interaction.user.id,
      nodeOptions: {
        ...nodeOptions,
        metadata: {
          textChannelId: interaction.channelId,
        },
      },
    });

    if (!track) {
      return interaction.editReply('No playable audio found.');
    }

    return interaction.editReply({
      content: `Queued **${track.title}**`,
      flags: MessageFlags.SuppressEmbeds,
    });
  },
};

export default play;
