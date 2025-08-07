require('dotenv').config();
config.token = process.env.DISCORD_TOKEN;
config.channelId = process.env.CHANNEL_ID;

const { Client, GatewayIntentBits } = require('discord.js');
const cron = require('node-cron');
const config = require('./config.json');
const checkWalmart = require('./scraper/walmart');
const checkPokemonCenter = require('./scraper/pokemoncenter');
const notify = require('./utils/notifier');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages] });

const trackedItems = new Set();

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);

  cron.schedule(config.monitorInterval, async () => {
    for (const url of config.walmartUrls) {
      try {
        const data = await checkWalmart(url);
        const key = `walmart:${url}`;
        if (data.available && !trackedItems.has(key)) {
          await notify(client, config.channelId, `🟢 Walmart restock: **${data.title}**\n${url}`);
          trackedItems.add(key);
        }
      } catch (err) {
        console.error("Walmart Error:", err.message);
      }
    }

    for (const url of config.pokemonCenterUrls) {
      try {
        const data = await checkPokemonCenter(url);
        const key = `pokemon:${url}`;
        if (data.available && !trackedItems.has(key)) {
          await notify(client, config.channelId, `🟢 Pokémon Center restock: **${data.title}**\n${url}`);
          trackedItems.add(key);
        }
      } catch (err) {
        console.error("Pokemon Center Error:", err.message);
      }
    }
  });
});

client.login(config.token);