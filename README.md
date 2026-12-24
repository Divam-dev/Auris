# Auris

A Discord music bot built with TypeScript, discord.js and discord-player.

## Roadmap

- [x] Basic project structure
- [x] Slash command handler
- [x] Audio playback
- [x] Plugin system
- [ ] Queue management
- [ ] Playback controls
- [ ] Music search
- [ ] Additional audio sources
- [ ] Interactive player controls
- [ ] Audio filters
- [ ] Autoplay
- [ ] Docker support

## Requirements

- Node.js >= 22.18.0
- pnpm

## Music search

Set `SEARCH_SOURCE` in `.env` to choose where `/play` searches by name:

- `youtube` (default)
- `yt-music`, which falls back to YouTube if the search fails

## Direct media

By default, `/play` accepts HTTPS attachment links from `cdn.discordapp.com` and `media.discordapp.net`.
To allow direct HTTPS links from other hosts, set `ALLOW_UNSAFE_MEDIA_URLS=true` in `.env` and restart the bot.

Only enable this on a host that blocks access to private networks and cloud metadata services.
Remedia can follow redirects, and external servers can see the bot's outbound IP address.
