import { Events, type Client } from 'discord.js';

import ping from '../commands/info/ping.ts';
import back from '../commands/music/back.ts';
import clear from '../commands/music/clear.ts';
import join from '../commands/music/join.ts';
import leave from '../commands/music/leave.ts';
import loop from '../commands/music/loop.ts';
import nowPlaying from '../commands/music/now-playing.ts';
import pause from '../commands/music/pause.ts';
import play from '../commands/music/play.ts';
import queue from '../commands/music/queue.ts';
import resume from '../commands/music/resume.ts';
import seek from '../commands/music/seek.ts';
import shuffle from '../commands/music/shuffle.ts';
import skip from '../commands/music/skip.ts';
import stop from '../commands/music/stop.ts';
import { player } from '../core/player.ts';
import type { Command } from '../types/command.ts';
import { reply } from '../ui/reply.ts';

const commands: Command[] = [
  play,
  skip,
  nowPlaying,
  back,
  seek,
  ping,
  pause,
  resume,
  queue,
  stop,
  clear,
  shuffle,
  loop,
  join,
  leave,
];

export function setupCommands(client: Client) {
  client.once(Events.ClientReady, async (ready) => {
    await ready.application.commands.set(commands.map((command) => command.data));
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand() || !interaction.inCachedGuild()) return;

    const command = commands.find((entry) => entry.data.name === interaction.commandName);

    if (!command) return;

    try {
      // Provide guild context for useQueue() and useTimeline().
      await player.context.provide({ guildId: interaction.guildId }, async () => {
        if (!command.requireVoiceChannel) return command.run(interaction);

        const channel = interaction.member.voice.channel;
        const botChannel = interaction.guild.members.me?.voice.channel;

        if (!channel || (botChannel && channel.id !== botChannel.id)) {
          return reply.error(
            interaction,
            botChannel ? `Join <#${botChannel.id}> first.` : 'Join a voice channel first.',
          );
        }

        return command.run(interaction, channel);
      });
    } catch (error) {
      console.error(`/${interaction.commandName} failed:`, error);

      await reply.error(interaction, 'Something went wrong.').catch((cause) => {
        console.error('Could not send the error reply:', cause);
      });
    }
  });
}
