import { PermissionFlagsBits, type VoiceBasedChannel } from 'discord.js';

export function checkVoicePermissions(channel: VoiceBasedChannel) {
  const permissions = channel.permissionsFor(channel.client.user);

  if (!permissions?.has(PermissionFlagsBits.Connect)) {
    return "I don't have permission to join your voice channel.";
  }

  if (!permissions.has(PermissionFlagsBits.Speak)) {
    return "I don't have permission to speak in your voice channel.";
  }

  return null;
}
