import { Colors, EmbedBuilder } from 'discord.js';

const maxDescriptionLength = 4096;

function create(color: number, description: string) {
  if (description.length > maxDescriptionLength) {
    description =
      description.slice(0, maxDescriptionLength - 1).replace(/[\uD800-\uDBFF]$/u, '') + '…';
  }

  return new EmbedBuilder().setColor(color).setDescription(description);
}

export const embed = {
  success: (text: string) => create(Colors.Green, text),
  error: (text: string) => create(Colors.Red, text),
  info: (text: string) => create(Colors.Gold, text),
};
