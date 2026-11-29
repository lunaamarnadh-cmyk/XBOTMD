const { Sparky } = require('../lib');

Sparky(
  {
    name: 'ping',
    fromMe: false,
    desc: 'Check bot speed with RFK BOT tag',
    category: 'utility',
  },
  async ({ m }) => {
    const start = Date.now();
    const speed = Date.now() - start;
    return await m.reply(`⚡ *RFK BOT* Speed: *${speed} ms*`);
  }
);
