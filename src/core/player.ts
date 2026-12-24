import { Player } from 'discord-player';
import { YoutubeExtractor } from 'discord-player-youtubei';
import { Events } from 'discord.js';

import { youtubeRetryMs } from '../config/player.ts';
import { directMedia } from '../plugins/direct-media.ts';
import { client } from './client.ts';

export const player = new Player({
  plugins: [directMedia()],

  send(guildId, payload) {
    const guild = client.guilds.cache.get(guildId);

    if (!guild) throw new Error(`Guild ${guildId} is not cached, so its shard is unknown.`);

    return guild.shard.send(payload);
  },
});

async function registerYoutube() {
  try {
    // @ts-expect-error v8 always supplies tracks.toArray() to legacy getRelatedTracks.
    await player.extractors.register(YoutubeExtractor, {});
  } catch (error) {
    console.error('YouTube is unavailable, retrying in a minute:', error);
    setTimeout(registerYoutube, youtubeRetryMs);
  }
}

client.on(Events.Raw, (packet) => player.receive(packet));

client.once(Events.ClientReady, async (ready) => {
  await player.initialize(ready.user.id);
  await registerYoutube();

  console.log(`Ready as ${ready.user.tag}`);
});

player.on('error', (error) => console.error('Player error:', error));
