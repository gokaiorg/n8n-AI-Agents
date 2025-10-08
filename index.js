const n8n = require('n8n-node');

async function main() {
  try {
    // Create a new bot
    const bot = await n8n.createBot({
      name: 'My N8N Bot',
      description: 'This is my first N8N bot',
      tags: ['home automation', 'light control'],
      triggerActions: [
        {
          name: 'Open Light',
          actionId: 'Light.On',
          target: { arg: 1 },
          type: 'open'
        }
      ]
    });

    // Configure the agent to run on startup
    await n8n.runBot(bot);

    console.log('N8N Agent started');
  } catch (error) {
    console.error(error);
  }
}

main();
