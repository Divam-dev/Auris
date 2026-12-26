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

const spotifyLink =
  /^(?:https?:\/\/)?open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist)\/([a-z0-9]{22})\/?(?:[?#].*)?$/i;
const spotifyUri = /^spotify:(track|album|playlist):([a-z0-9]{22})$/i;
const spotifyInput =
  /^(?:spotify:|spsearch:|(?:https?:\/\/)?(?:open\.spotify\.com|spotify\.link)(?:[/?#]|$))/i;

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

export async function resolveQuery(input: string): Promise<string | null> {
  if (spotifyInput.test(input)) {
    const match = spotifyLink.exec(input) ?? spotifyUri.exec(input);

    return match ? `https://open.spotify.com/${match[1].toLowerCase()}/${match[2]}` : null;
  }

  const query = youtubeWithoutScheme.test(input) ? `https://${input}` : input;

  if (isUrl(query)) return normalizeUrl(query);
  if (!query) return null;

  // The youtube: prefix keeps text searches away from Spotify.
  const youtubeSearch = `youtube:${query}`;

  if (searchSource === 'youtube') return youtubeSearch;

  const timer = new AbortController();

  try {
    const songs = await Promise.race([
      searchMusic(query),
      delay(searchTimeoutMs, null, { signal: timer.signal }),
    ]);

    if (songs === null) {
      console.warn('YouTube Music search timed out. Falling back to YouTube.');
      return youtubeSearch;
    }

    const song = songs.find((item) => item.id);

    return song?.id ? buildVideoUrl(song.id) : youtubeSearch;
  } catch (error) {
    console.warn('YouTube Music search failed. Falling back to YouTube.', error);
    return youtubeSearch;
  } finally {
    timer.abort();
  }
}
