import type { GuildQueueOptions } from 'discord-player';

export const nodeOptions: GuildQueueOptions = {
  lifecycle: {
    leaveOnEnd: true,
    leaveOnEndCooldown: 60_000,
    leaveOnStop: true,
  },
};
