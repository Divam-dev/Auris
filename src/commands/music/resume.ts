import { useTimeline } from 'discord-player';

import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';

const resume: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'resume',
    description: 'Resume the current song',
  },

  async run(interaction) {
    const timeline = useTimeline();

    if (!timeline?.track) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    if (!timeline.paused) {
      return reply.error(interaction, 'The song is already playing.');
    }

    const resumed = await timeline.resume();

    if (!resumed) {
      return reply.error(interaction, 'There is no song currently playing.');
    }

    return reply.success(interaction, 'The song has been resumed.');
  },
};

export default resume;
