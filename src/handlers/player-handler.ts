import type { GuildQueue, Player } from 'discord-player';
import { MessageFlags } from 'discord.js';

import { maxConsecutiveErrors } from '../config/player.ts';
import { client } from '../core/client.ts';

const errorCounts = new WeakMap<GuildQueue, number>();

async function notify(queue: GuildQueue, content: string) {
  const { textChannelId } = (queue.metadata ?? {}) as { textChannelId?: string };
  const channel = textChannelId ? client.channels.cache.get(textChannelId) : null;

  if (!channel?.isSendable()) return;

  try {
    await channel.send({ content, flags: MessageFlags.SuppressEmbeds });
  } catch (error) {
    console.error('Could not send the message:', error);
  }
}

export function setupPlayerEvents(player: Player) {
  player.events.on('playerStart', (queue, track) => {
    console.log(`Now playing ${track.title} in ${queue.guildId}`);
  });

  // Reset here and not on playerStart, because a broken song can start and fail right away.
  player.events.on('playerFinish', (queue) => errorCounts.delete(queue));
  player.events.on('playerSkip', (queue) => errorCounts.delete(queue));

  player.events.on('playerError', (queue, error, track) => {
    const errorCount = (errorCounts.get(queue) ?? 0) + 1;

    errorCounts.set(queue, errorCount);
    console.error(`Could not play ${track.title}:`, error);

    // discord-player puts the failed track back in the queue after this event.
    setImmediate(() => {
      if (queue.destroyed || queue.isPlaying()) return;

      queue.removeTrack(track);

      const shouldStop = errorCount >= maxConsecutiveErrors;

      if (shouldStop) {
        void notify(queue, `Playback stopped after ${errorCount} failed songs in a row.`);
      } else if (errorCount > 1 || queue.stats.tracksStarted) {
        // The /play reply already reports the first song of a new queue.
        void notify(queue, `Could not play **${track.title}**.`);
      }

      if (queue.size && !shouldStop) {
        queue.playNext().catch((error) => console.error('Could not play next track:', error));
      } else {
        queue.destroy().catch((error) => console.error('Could not leave the channel:', error));
      }
    });
  });
}
