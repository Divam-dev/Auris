import type { Command } from '../../types/command.ts';

const ping: Command = {
  data: {
    name: 'ping',
    description: 'Replies with Pong!',
  },

  async run(interaction) {
    await interaction.reply('Pong!');
  },
};

export default ping;
