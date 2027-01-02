import { nodeOptions } from '../../config/player.ts';
import { player } from '../../core/player.ts';
import type { Command } from '../../types/command.ts';
import { reply } from '../../ui/reply.ts';
import { checkVoicePermissions } from '../../utils/voice.ts';

const join: Command = {
  requireVoiceChannel: true,

  data: {
    name: 'join',
    description: 'Join your voice channel',
  },

  async run(interaction, channel) {
    const error = checkVoicePermissions(channel);

    if (error) return reply.error(interaction, error);

    await reply.defer(interaction);

    const queue = await player.createQueue(interaction.guildId, {
      ...nodeOptions,
      metadata: { textChannelId: interaction.channelId },
    });

    const session = queue.node.session;

    if (session?.connectionState === 'connected') {
      return reply.info(interaction, `I am already in <#${session.channelId}>.`);
    }

    try {
      await queue.connect({ channelId: channel.id });
    } catch (cause) {
      console.warn('Voice connection failed:', cause);

      if (!queue.node.session && !queue.isPlaying() && !queue.size) {
        await queue.destroy();
      }

      return reply.error(interaction, 'Could not join your voice channel.');
    }

    return reply.success(interaction, `Joined <#${channel.id}>.`);
  },
};

export default join;
