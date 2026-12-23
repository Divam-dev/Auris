import { QueueRepeatMode, useQueue } from 'discord-player';
import { ApplicationCommandOptionType, MessageFlags } from 'discord.js';

import type { Command } from '../../types/command.ts';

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
      return interaction.reply({
        content: 'There is no song currently playing.',
        flags: MessageFlags.Ephemeral,
      });
    }

    const value = interaction.options.getInteger('mode', true);
    const mode = modes[value];

    if (mode?.value !== value) {
      return interaction.reply({
        content: 'Unknown repeat mode.',
        flags: MessageFlags.Ephemeral,
      });
    }

    queue.setRepeatMode(mode.value);

    return interaction.reply({
      content: `Repeat mode: **${mode.name}**`,
      flags: MessageFlags.Ephemeral,
    });
  },
};

export default loop;
