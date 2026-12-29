import { useTimeline } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const pause: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'pause',
    description: 'Pause the current song',
  },

  async run(interaction) {
    const timeline = useTimeline();

    if (!timeline?.track) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    if (timeline.paused) {
      return reply.error(interaction, 'The song is already paused.');
    }

    const paused = await timeline.pause();

    if (!paused) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    return reply.success(interaction, 'The song has been paused.');
  },
};

export default pause;
