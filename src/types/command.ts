import type {
  VoiceBasedChannel,
  ChatInputApplicationCommandData,
  ChatInputCommandInteraction,
} from 'discord.js';

type Interaction = ChatInputCommandInteraction<'cached'>;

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
