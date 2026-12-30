import { useQueue } from 'discord-player';
import { ApplicationCommandOptionType } from 'discord.js';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';
import { parseTime } from '../../utils/time.ts';

const seek: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'seek',
    description: 'Jump to a position in the current song',
    options: [
      {
        name: 'time',
        description: 'Position from the start of the song (90, 90s, 1:30 or 01:20:30)',
        type: ApplicationCommandOptionType.String,
        required: true,
      },
    ],
  },

  async run(interaction) {
    const time = interaction.options.getString('time', true).trim();
    const positionMs = parseTime(time);

    if (positionMs === null) {
      return reply.error(interaction, 'Invalid time. Use `90`, `90s`, `1:30` or `01:20:30`.');
    }

    await reply.defer(interaction);

    const queue = useQueue();

    if (!queue?.currentTrack) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    if (queue.currentTrack.live) {
      return reply.error(interaction, 'You cannot seek in a live stream.');
    }

    const durationMs = queue.node.totalDuration;

    if (durationMs > 0 && positionMs >= durationMs) {
      return reply.error(interaction, 'Choose a position before the end of the song.');
    }

    try {
      await queue.node.seek(positionMs);
    } catch (error) {
      console.warn('Seek failed:', error);
      return reply.error(interaction, 'Could not seek in this song.');
    }

    const label = time.includes(':') ? time : `${positionMs / 1000}s`;

    return reply.success(interaction, `Jumped to **${label}**.`);
  },
};

export default seek;
