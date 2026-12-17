import 'dotenv/config';

import { client } from './core/client.ts';
import { player } from './core/player.ts';

import { setupCommands } from './handlers/CommandHandler.ts';
import { setupPlayerEvents } from './handlers/PlayerHandler.ts';

setupCommands(client);
setupPlayerEvents(player);

await client.login(process.env.DISCORD_TOKEN);
