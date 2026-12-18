const { Events } = require('discord.js');

module.exports = { 
    name: Events.MessageUpdate,
	async execute(message) {
		const client = message.client;
		await client.reactionHandler.fireboard.refreshMessage(message.channel.id, message.id);
	},
};
