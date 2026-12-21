import type { GuildQueueOptions } from 'discord-player';

export const maxQueryLength = 2048;

export const nodeOptions: GuildQueueOptions = {
  lifecycle: {
    leaveOnEnd: true,
    leaveOnEndCooldown: 60_000,
    leaveOnStop: true,
  },
};

export const allowUnsafeMediaUrls = process.env.ALLOW_UNSAFE_MEDIA_URLS === 'true';
