import type { Command } from '../types/Command.ts';
import { MessageFlags, Events, type Client } from 'discord.js';

import play from '../commands/music/Play.ts';
import ping from '../commands/info/ping.ts';

const commands: Command[] = [play, ping];

export function setupCommands(client: Client) {
  client.once(Events.ClientReady, async (ready) => {
    await ready.application.commands.set(commands.map((command) => command.data));
  });

  client.on(Events.InteractionCreate, async (interaction) => {
    if (!interaction.isChatInputCommand() || !interaction.inCachedGuild()) return;

    const command = commands.find((entry) => entry.data.name === interaction.commandName);

    if (!command) return;

    try {
      await command.run(interaction);
    } catch (error) {
      console.error(`/${interaction.commandName} failed:`, error);

      const reply = { content: 'Something went wrong.', flags: MessageFlags.Ephemeral } as const;

      if (interaction.deferred || interaction.replied) await interaction.followUp(reply);
      else await interaction.reply(reply);
    }
  });
}
