# Auris

A Discord music bot built with TypeScript, discord.js and discord-player.

## Roadmap

- [x] Basic project structure
- [x] Slash command handler
- [x] Audio playback
- [x] Plugin system
- [x] Queue management
- [x] Playback controls
- [x] Music search
- [x] Additional audio sources
- [ ] Interactive player controls
- [ ] Audio filters
- [ ] Autoplay
- [ ] Docker support

## Requirements

- Node.js >= 22.18.0
- pnpm

## Getting started

1. Install dependencies from the project root.

   ```bash
   pnpm install
   ```

2. Copy [`.env.example`](.env.example) to `.env` in the project root.
   Set `DISCORD_TOKEN` in `.env` to your bot token from the [Discord Developer Portal](https://discord.com/developers/applications).
   You can leave the other settings at their defaults.

3. Build and start the bot.

   ```bash
   pnpm build
   pnpm start
   ```

For development, use `pnpm dev` to restart the bot automatically when the source files change.

## Music search

Set `SEARCH_SOURCE` in `.env` to choose where `/play` searches by name:

- `youtube` (default)
- `yt-music`, which falls back to YouTube if the search fails

## Spotify

`/play` accepts Spotify track, album and playlist links.
The audio comes from YouTube or YouTube Music, depending on `SEARCH_SOURCE`.

No setup is needed. To use the official Spotify API instead, set both `DP_SPOTIFY_CLIENT_ID` and `DP_SPOTIFY_CLIENT_SECRET` in `.env` and restart the bot.

## Direct media

By default, `/play` accepts HTTPS attachment links from `cdn.discordapp.com` and `media.discordapp.net`.
To allow direct HTTPS links from other hosts, set `ALLOW_UNSAFE_MEDIA_URLS=true` in `.env` and restart the bot.

Only enable this on a host that blocks access to private networks and cloud metadata services.
Remedia can follow redirects, and external servers can see the bot's outbound IP address.
