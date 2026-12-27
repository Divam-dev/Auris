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

    await interaction.reply({
      content: 'Searching…',
      flags: MessageFlags.Ephemeral,
    });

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

    const metadata = { textChannelId: interaction.channelId };

    // nodeOptions only apply to a new queue, so update an existing one here.
    player.getQueue(interaction.guildId)?.setMetadata(metadata);

    try {
      await player.play(channel, searchResult, {
        nodeOptions: {
          ...nodeOptions,
          metadata,
        },
      });
    } catch (cause) {
      console.warn('Playback failed:', cause);

      const queued = player.getQueue(interaction.guildId)?.tracks.toArray() ?? [];
      const pending = new Set(queued);

      await interaction.editReply({
        content: `Could not play **${track.title}**.`,
        flags: MessageFlags.SuppressEmbeds,
      });

      // The remaining playlist tracks may still be queued.
      if (playlist && tracks.slice(1).some((item) => pending.has(item))) {
        await interaction.followUp({
          content: `Added songs from **${playlist.title}** to the queue.`,
          flags: MessageFlags.SuppressEmbeds,
        });
      }

      return;
    }

    await interaction.followUp({
      content,
      flags: MessageFlags.SuppressEmbeds,
    });

    await interaction.deleteReply().catch((error) => {
      console.warn('Could not delete the private reply:', error);
    });
  },
};

export default play;
