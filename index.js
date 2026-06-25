import { Client, GatewayIntentBits } from 'discord.js';
import { getNewVideos } from './youtube.js';

const config = {
  discordToken: process.env.DISCORD_TOKEN,
  channelId: process.env.CHANNEL_ID,
  intervalMinutes: 30
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('ready', () => {
  console.log(`Logged in as ${client.user.tag}`);
  runCheck();
  setInterval(runCheck, config.intervalMinutes * 60 * 1000);
});

async function runCheck() {
  console.log('Checking playlist...');
  const channel = await client.channels.fetch(config.channelId);
  const newVideos = await getNewVideos();

  if (newVideos.length === 0) {
    console.log('No new videos.');
    return;
  }

  for (const video of newVideos) {
    await channel.send(`🎬 New video: **${video.title}**\n${video.url}`);
  }
}

client.login(config.discordToken);