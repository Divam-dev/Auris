import { Player } from 'discord-player';
import { SpotifyExtractor } from 'discord-player-spotify';
import { YoutubeExtractor } from 'discord-player-youtubei';
import { Events } from 'discord.js';

import { extractorRetryMs, searchSource } from '../config/player.ts';
import { directMedia } from '../plugins/direct-media.ts';
import { client } from './client.ts';

export const player = new Player({
  plugins: [directMedia()],

  send(guildId, payload) {
    const guild = client.guilds.cache.get(guildId);

    if (!guild) throw new Error(`Guild ${guildId} is not cached, so its shard is unknown.`);

    return guild.shard.send(payload);
  },

  async resolveVoiceChannelUsers(guildId, channelId) {
    const guild = client.guilds.cache.get(guildId);

    if (!guild) return null;

    return guild.voiceStates.cache
      .filter((state) => state.channelId === channelId && !state.member?.user.bot)
      .map((state) => state.id);
  },
});

async function registerExtractors() {
  try {
    if (!player.extractors.isRegistered(YoutubeExtractor.identifier)) {
      // @ts-expect-error v8 always supplies tracks.toArray() to legacy getRelatedTracks.
      await player.extractors.register(YoutubeExtractor, { bridge: { from: searchSource } });
    }

    // Spotify needs YouTube for audio.
    if (!player.extractors.isRegistered(SpotifyExtractor.identifier)) {
      // @ts-expect-error the extractor is typed for discord-player v7.
      await player.extractors.register(SpotifyExtractor, {});
    }
  } catch (error) {
    console.error('Could not register extractors, retrying in a minute:', error);
    setTimeout(registerExtractors, extractorRetryMs);
  }
}

client.on(Events.Raw, (packet) => player.receive(packet));

client.once(Events.ClientReady, async (ready) => {
  await player.initialize(ready.user.id);
  await registerExtractors();

  console.log(`Ready as ${ready.user.tag}`);
});

player.on('error', (error) => console.error('Player error:', error));
