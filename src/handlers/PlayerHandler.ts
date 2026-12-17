import type { Player } from 'discord-player';

export function setupPlayerEvents(player: Player) {
  player.events.on('playerStart', (queue, track) => {
    console.log(`Now playing ${track.title} in ${queue.guildId}`);
  });

  player.events.on('playerError', (queue, error, track) => {
    console.error(`Could not play ${track.title}:`, error);
  });
}
