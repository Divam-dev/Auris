import { setTimeout as delay } from 'node:timers/promises';

import { buildPlaylistUrl, buildVideoUrl, isUrl, searchMusic } from 'discord-player-youtubei';

import { searchSource } from '../config/player.ts';

const searchTimeoutMs = 3_000;
const youtubeHosts = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtu.be',
]);
const youtubeWithoutScheme = /^(?:(?:www|m|music)\.)?(?:youtube\.com|youtu\.be)\//i;
// Song mixes end with the ID of the video they start from.
const songMix = /^RD(?:AMVM)?([\w-]{11})$/;

function getVideoId(url: URL) {
  const [, first, second] = url.pathname.split('/');

  if (url.hostname === 'youtu.be') return first;
  if (first === 'shorts') return second;
  if (first === 'watch') return url.searchParams.get('v');

  return null;
}

// The extractor only accepts youtube.com/watch and youtu.be links.
function normalizeUrl(query: string) {
  const url = URL.parse(query);

  if (!url || !youtubeHosts.has(url.hostname)) return query;

  const list = url.searchParams.get('list') ?? '';
  const isPlaylist = url.pathname === '/playlist' && /^[\w-]+$/.test(list);
  const id = isPlaylist ? songMix.exec(list)?.[1] : getVideoId(url);

  // The youtube: prefix routes /playlist links to the extractor.
  if (isPlaylist && !id) return `youtube:${buildPlaylistUrl(list)}`;
  if (!id) return query;

  // The extractor cannot load mix tracks, so play the starting video.
  if (!list || list.startsWith('RD')) return buildVideoUrl(id);

  return `${buildVideoUrl(id)}&list=${encodeURIComponent(list)}`;
}

export async function resolveQuery(input: string): Promise<string> {
  const query = youtubeWithoutScheme.test(input) ? `https://${input}` : input;

  if (isUrl(query)) return normalizeUrl(query);
  if (!query || searchSource === 'youtube') return query;

  const timer = new AbortController();

  try {
    const songs = await Promise.race([
      searchMusic(query),
      delay(searchTimeoutMs, null, { signal: timer.signal }),
    ]);

    if (songs === null) {
      console.warn('YouTube Music search timed out. Falling back to YouTube.');
      return query;
    }

    const song = songs.find((item) => item.id);

    return song?.id ? buildVideoUrl(song.id) : query;
  } catch (error) {
    console.warn('YouTube Music search failed. Falling back to YouTube.', error);
    return query;
  } finally {
    timer.abort();
  }
}
