import { QueueRepeatMode, useQueue } from 'discord-player';
import { ApplicationCommandOptionType } from 'discord.js';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const modes = [
  { name: 'Off', value: QueueRepeatMode.OFF },
  { name: 'Track', value: QueueRepeatMode.TRACK },
  { name: 'Queue', value: QueueRepeatMode.QUEUE },
] as const;

const loop: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'loop',
    description: 'Set the repeat mode',
    options: [
      {
        name: 'mode',
        description: 'Select a repeat mode',
        type: ApplicationCommandOptionType.Integer,
        choices: modes,
        required: true,
      },
    ],
  },

  async run(interaction) {
    const queue = useQueue();

    if (!queue?.isPlaying()) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    const value = interaction.options.getInteger('mode', true);
    const mode = modes[value];

    if (mode?.value !== value) {
      return reply.error(interaction, 'Unknown repeat mode.');
    }

    queue.setRepeatMode(mode.value);

    return reply.success(interaction, `Repeat mode: **${mode.name}**`);
  },
};

export default loop;
