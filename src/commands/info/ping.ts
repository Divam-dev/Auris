import type { Command } from '../../types/command.ts';
import { embed } from '../../ui/embed.ts';

const ping: Command = {
  data: {
    name: 'ping',
    description: 'Replies with Pong!',
  },

  async run(interaction) {
    return interaction.reply({ embeds: [embed.info('Pong!')] });
  },
};

export default ping;
