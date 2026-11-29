const { Sparky } = require('../lib');

const warnCount = new Map();
const linkRegex = /https?:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+/i;

Sparky(
  {
    on: 'text',
    fromMe: false,
    desc: 'Anti-WhatsApp group link with 2-strike remove',
    category: 'group',
  },
  async ({ m, client }) => {
    try {
      if (!m.isGroup) return;
      if (m.sudo || await m.isAdmin(m.sender)) return;

      const body = m.body || m.text || '';
      if (!linkRegex.test(body)) return;

      try {
        await client.sendMessage(m.jid, { delete: m.key });
      } catch (e) {}

      const key = `${m.jid}:${m.sender}`;
      const count = (warnCount.get(key) || 0) + 1;
      warnCount.set(key, count);

      if (count === 1) {
        await m.reply(
          `⚠️ *Anti-Link Warning (1/2)*\n@${m.sender.split('@')[0]}, WhatsApp group links are not allowed here. Next time you will be removed!`,
          { mentions: [m.sender] }
        );
      } else {
        warnCount.delete(key);
        await m.reply(
          `🚫 *Anti-Link Limit Reached (2/2)*\nRemoving @${m.sender.split('@')[0]}...`,
          { mentions: [m.sender] }
        );
        try {
          await client.groupParticipantsUpdate(m.jid, [m.sender], 'remove');
        } catch (err) {
          await m.reply('⚠️ Failed to remove user. Make sure the bot is a group admin.');
        }
      }
    } catch (error) {
      console.error('AntiLink error:', error);
    }
  }
);
