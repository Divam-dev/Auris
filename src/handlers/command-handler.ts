import { Events, MessageFlags, type Client } from 'discord.js';

import ping from '../commands/info/ping.ts';
import clear from '../commands/music/clear.ts';
import loop from '../commands/music/loop.ts';
import nowPlaying from '../commands/music/now-playing.ts';
import pause from '../commands/music/pause.ts';
import play from '../commands/music/play.ts';
import queue from '../commands/music/queue.ts';
import resume from '../commands/music/resume.ts';
import shuffle from '../commands/music/shuffle.ts';
import skip from '../commands/music/skip.ts';
import stop from '../commands/music/stop.ts';
import { player } from '../core/player.ts';
import type { Command } from '../types/command.ts';

const commands: Command[] = [
  play,
  skip,
  nowPlaying,
  ping,
  pause,
  resume,
  queue,
  stop,
  clear,
  shuffle,
  loop,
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
          await interaction.reply({
            content: botChannel ? `Join <#${botChannel.id}> first.` : 'Join a voice channel first.',
            flags: MessageFlags.Ephemeral,
          });
          return;
        }

        return command.run(interaction, channel);
      });
    } catch (error) {
      console.error(`/${interaction.commandName} failed:`, error);

      const reply = { content: 'Something went wrong.', flags: MessageFlags.Ephemeral } as const;

      if (interaction.replied) {
        await interaction.followUp(reply);
      } else if (interaction.deferred) {
        await interaction.editReply({ content: reply.content });
      } else {
        await interaction.reply(reply);
      }
    }
  });
}
