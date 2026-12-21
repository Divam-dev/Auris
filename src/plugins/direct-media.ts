import { definePlugin, Track } from 'discord-player';

import { allowUnsafeMediaUrls, maxQueryLength } from '../config/player.ts';

const discordHosts = new Set(['cdn.discordapp.com', 'media.discordapp.net']);
const attachmentPath = /^\/attachments\/\d+\/\d+\/[^/]+$/;
const audioExtension = /\.(mp3|ogg|wav|flac|m4a|aac|opus)$/i;

function isDiscordAttachment(url: URL) {
  return discordHosts.has(url.hostname) && attachmentPath.test(url.pathname);
}

function mediaURL(query: string) {
  if (query.length > maxQueryLength) return null;

  const url = URL.parse(query);

  if (!url || url.href.length > maxQueryLength) return null;
  if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
  if (!allowUnsafeMediaUrls && !isDiscordAttachment(url)) return null;

  return url;
}

function getTrackTitle(url: URL) {
  let filename = url.pathname.split('/').pop() ?? '';

  try {
    filename = decodeURIComponent(filename);
  } catch {
    // Keep the filename if its encoding is invalid.
  }

  return filename.replace(audioExtension, '').trim() || 'Audio file';
}

export const directMedia = definePlugin({
  id: 'auris.direct-media',

  setup(ctx) {
    ctx.on('search.query.match', ({ query }) => (mediaURL(query) ? { score: 1 } : null));

    ctx.on('search.query.resolve', async ({ query, options }, { signal }) => {
      const url = mediaURL(query);
      if (!url) return { playlist: null, tracks: [] };

      const info = await ctx.player
        .getRemedia(false)
        ?.probe({ url: url.href }, { signal, timeoutMs: 5_000 })
        .catch(() => null);

      signal.throwIfAborted();

      if (!info?.codec?.trim()) return { playlist: null, tracks: [] };

      const title = info.metadata.title?.trim() || getTrackTitle(url);
      const track = new Track({
        url: url.href,
        title: [...title]
          .slice(0, 80)
          .join('')
          .replace(/[\p{Cc}\p{Bidi_Control}]/gu, ' '),
        author:
          info.metadata.artist?.trim() || (isDiscordAttachment(url) ? 'Discord' : url.hostname),
        durationMS: info.durationMs ?? undefined,
        requestedBy: options?.requestedBy,
      });

      return { playlist: null, tracks: [track] };
    });

    ctx.on('track.stream', ({ track }) => {
      const url = mediaURL(track.url);
      if (!url) throw new Error('Invalid or disallowed media URL.');

      return { url: url.href };
    });
  },
});
