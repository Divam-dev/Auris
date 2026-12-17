import type { Command } from '../../types/Command.ts';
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
