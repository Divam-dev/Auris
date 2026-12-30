import { useHistory } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const back: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'back',
    description: 'Play the previous song',
  },

  async run(interaction) {
    await reply.defer(interaction);

    const history = useHistory();

    if (!history) {
      return reply.error(interaction, 'There is no active queue.');
    }

    const previous = history.previousTrack;

    if (!previous) {
      return reply.error(interaction, 'There is no previous song.');
    }

    await history.back();

    return reply.success(interaction, `Playing **${previous.title}** again.`);
  },
};

export default back;
