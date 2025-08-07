async function sendDiscordNotification(client, channelId, message) {
  const channel = await client.channels.fetch(channelId);
  if (channel) {
    await channel.send(message);
  }
}

module.exports = sendDiscordNotification;