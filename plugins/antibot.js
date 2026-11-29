const { Sparky } = require('../lib');

Sparky(
  {
    on: 'text',
    fromMe: false,
    desc: 'Delete messages sent by other bots in groups (excludes admins)',
    category: 'group',
  },
  async ({ m, client }) => {
    try {
      if (!m.isGroup) return;
      if (m.sudo || await m.isAdmin(m.sender)) return;

      const msgId = m.key?.id || '';
      const isBotId =
        msgId.startsWith('BAE5') ||
        msgId.startsWith('3EB0') ||
        msgId.startsWith('B1E') ||
        msgId.startsWith('F1E') ||
        Boolean(m.key?.participant && msgId.length > 20 && /^[A-F0-9]+$/i.test(msgId));

      if (!isBotId) return;

      try {
        await client.sendMessage(m.jid, { delete: m.key });
      } catch (err) {}
    } catch (error) {
      console.error('AntiBot error:', error);
    }
  }
);
