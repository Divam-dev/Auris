import type { GuildQueueOptions } from 'discord-player';

export const maxQueryLength = 2048;
export const maxConsecutiveErrors = 5;
export const extractorRetryMs = 60_000;

export const nodeOptions: GuildQueueOptions = {
  lifecycle: {
    leaveOnEmpty: true,
    leaveOnEmptyCooldown: 3 * 60_000,

    leaveOnEnd: true,
    leaveOnEndCooldown: 60_000,

    leaveOnStop: true,
    leaveOnStopCooldown: 60_000,
  },
};

export const searchSource = process.env.SEARCH_SOURCE === 'yt-music' ? 'yt-music' : 'youtube';
export const allowUnsafeMediaUrls = process.env.ALLOW_UNSAFE_MEDIA_URLS === 'true';
