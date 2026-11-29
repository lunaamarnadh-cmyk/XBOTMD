const { Sparky } = require('../lib');

const warnCount = new Map();

Sparky(
  {
    on: 'text',
    fromMe: false,
    desc: 'Anti-mass-tag with 2-strike remove (excludes admins)',
    category: 'group',
  },
  async ({ m, client }) => {
    try {
      if (!m.isGroup) return;
      if (m.sudo || await m.isAdmin(m.sender)) return;

      const mentions = m.mentions || m.mentionedJid || [];
      if (mentions.length <= 5) return;

      try {
        await client.sendMessage(m.jid, { delete: m.key });
      } catch (e) {}

      const key = `${m.jid}:${m.sender}`;
      const count = (warnCount.get(key) || 0) + 1;
      warnCount.set(key, count);

      if (count === 1) {
        await m.reply(
          `⚠️ *Anti-Tag Warning (1/2)*\n@${m.sender.split('@')[0]}, mass tagging is not allowed here. Next time you will be removed!`,
          { mentions: [m.sender] }
        );
      } else {
        warnCount.delete(key);
        await m.reply(
          `🚫 *Anti-Tag Limit Reached (2/2)*\nRemoving @${m.sender.split('@')[0]}...`,
          { mentions: [m.sender] }
        );
        try {
          await client.groupParticipantsUpdate(m.jid, [m.sender], 'remove');
        } catch (err) {
          await m.reply('⚠️ Failed to remove user. Make sure the bot is a group admin.');
        }
      }
    } catch (error) {
      console.error('AntiTag error:', error);
    }
  }
);
