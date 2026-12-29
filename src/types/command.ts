import type {
  ChatInputApplicationCommandData,
  ChatInputCommandInteraction,
  VoiceBasedChannel,
} from 'discord.js';

export type Interaction = ChatInputCommandInteraction<'cached'>;

interface BaseCommand {
  data: ChatInputApplicationCommandData;
}

interface VoiceCommand extends BaseCommand {
  requireVoiceChannel: true;
  run(interaction: Interaction, channel: VoiceBasedChannel): Promise<unknown>;
}

interface TextCommand extends BaseCommand {
  requireVoiceChannel?: false;
  run(interaction: Interaction): Promise<unknown>;
}

export type Command = VoiceCommand | TextCommand;
