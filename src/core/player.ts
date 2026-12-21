import { Player } from 'discord-player';
import { Events } from 'discord.js';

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

client.on(Events.Raw, (packet) => player.receive(packet));

client.once(Events.ClientReady, async (ready) => {
  await player.initialize(ready.user.id);
  console.log(`Ready as ${ready.user.tag}`);
});

player.on('error', (error) => console.error('Player error:', error));
