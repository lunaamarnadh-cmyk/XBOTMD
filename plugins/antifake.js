const { Sparky } = require('../lib');

Sparky(
  {
    on: 'group-participants.update',
    fromMe: false,
    desc: 'Allow only Indian (+91) numbers in groups',
    category: 'group',
  },
  async ({ event, client }) => {
    try {
      if (!event || event.action !== 'add') return;

      const groupId = event.id;
      const participants = event.participants || [];
      if (!groupId || participants.length === 0) return;

      for (const participant of participants) {
        const num = String(participant).replace(/[^0-9]/g, '');
        if (!num) continue;

        if (!num.startsWith('91')) {
          try {
            await client.sendMessage(groupId, {
              text: `🚫 *Anti-Fake*\n@${num} is not an Indian (+91) number. Removing...`,
              mentions: [participant],
            });
          } catch (e) {}

          try {
            await client.groupParticipantsUpdate(groupId, [participant], 'remove');
          } catch (err) {
            try {
              await client.sendMessage(groupId, {
                text: `⚠️ Failed to remove @${num}. Make sure the bot is a group admin.`,
                mentions: [participant],
              });
            } catch (e) {}
          }
        }
      }
    } catch (error) {
      console.error('AntiFake error:', error);
    }
  }
);
