import { definePlugin, Track } from 'discord-player';

const audioUrl = /^https?:\/\/.+\.(mp3|ogg|wav)(\?.*)?$/i;

export const directMedia = definePlugin({
  id: 'example.direct-media',

  setup(ctx) {
    // Claim queries that look like audio links.
    ctx.on('search.query.match', ({ query }) => (audioUrl.test(query) ? { score: 100 } : null));

    // Describe the track for the queue.
    ctx.on('search.query.resolve', ({ query }) => ({
      playlist: null,
      tracks: [
        new Track({
          title: new URL(query).pathname.split('/').pop() || 'Audio file',
          url: query,
        }),
      ],
    }));

    // Return the audio location when the track plays.
    ctx.on('track.stream', ({ track }) => ({ url: track.url }));
  },
});
