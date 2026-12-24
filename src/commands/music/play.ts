import { ApplicationCommandOptionType, MessageFlags } from 'discord.js';

import { maxQueryLength, nodeOptions } from '../../config/player.ts';
import { player } from '../../core/player.ts';
import type { Command } from '../../types/command.ts';
import { resolveQuery } from '../../utils/search.ts';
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
    const query = interaction.options.getString('query', true).trim();
    const error = checkVoicePermissions(channel);

    if (error) {
      return interaction.reply({
        content: error,
        flags: MessageFlags.Ephemeral,
      });
    }

    await interaction.deferReply();

    const resource = await resolveQuery(query);

    if (!resource) {
      return interaction.editReply('No songs found.');
    }

    const searchResult = await player
      .search(resource, { requestedBy: interaction.user.id })
      .catch((cause: unknown) => {
        console.warn('Search failed:', cause);
        return null;
      });

    if (!searchResult) {
      return interaction.editReply('Could not load the requested audio.');
    }

    const { playlist, tracks } = searchResult;
    const [track] = tracks;

    if (!track) {
      return interaction.editReply('No playable audio found.');
    }

    const content = playlist
      ? `Queued **${tracks.length}** songs from **${playlist.title}**`
      : `Queued **${track.title}**`;

    await player.play(channel, searchResult, {
      nodeOptions: {
        ...nodeOptions,
        metadata: {
          textChannelId: interaction.channelId,
        },
      },
    });

    return interaction.editReply({ content, flags: MessageFlags.SuppressEmbeds });
  },
};

export default play;
