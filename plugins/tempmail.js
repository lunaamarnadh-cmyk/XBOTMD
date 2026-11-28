const { Sparky } = require("../lib");

Sparky(
  {
    name: "tempmail",
    fromMe: false,
    desc: "Generate a temporary email address",
    category: "tools",
  },
  async ({ m }) => {
    try {
      const domainRes = await fetch("https://api.mail.tm/domains");
      const domainData = await domainRes.json();
      const domain = domainData["hydra:member"]?.[0]?.domain;

      if (!domain) {
        return await m.reply("ഇപ്പോൾ ടെമ്പററി മെയിൽ ഡൊമെയ്ൻ ലഭ്യമല്ല. പിന്നീട് ശ്രമിക്കുക.");
      }

      const randomUser = "xbot" + Math.random().toString(36).substring(2, 8);
      const address

cat << 'EOF' > ~/XBOTMD/plugins/tempmail.js
const { Sparky } = require("../lib");

Sparky(
  {
    name: "tempmail",
    fromMe: false,
    desc: "Generate a temporary email address",
    category: "tools",
  },
  async ({ m }) => {
    try {
      const domainRes = await fetch("https://api.mail.tm/domains");
      const domainData = await domainRes.json();
      const domain = domainData["hydra:member"]?.[0]?.domain;

      if (!domain) {
        return await m.reply("ഇപ്പോൾ ടെമ്പററി മെയിൽ ഡൊമെയ്ൻ ലഭ്യമല്ല. പിന്നീട് ശ്രമിക്കുക.");
      }

      const randomUser = "xbot" + Math.random().toString(36).substring(2, 8);
      const address = `${randomUser}@${domain}`;
      const password = Math.random().toString(36).substring(2, 12);

      const accRes = await fetch("https://api.mail.tm/accounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ address, password }),
      });

      if (!accRes.ok) {
        return await m.reply("ടെമ്പററി മെയിൽ അക്കൗണ്ട് ഉണ്ടാക്കാൻ കഴിഞ്ഞില്ല.");
      }

      return await m.reply(
        `📧 *Temp Mail Generated*\n\n` +
          `• *Email:* \`${address}\`\n` +
          `• *Password:* \`${password}\`\n\n` +
          `_ഈ വിവരങ്ങൾ സൂക്ഷിച്ചു വയ്ക്കുക._`
      );
    } catch (err) {
      return await m.reply("ടെമ്പററി മെയിൽ സൃഷ്ടിക്കുന്നതിൽ പിശക് സംഭവിച്ചു.");
    }
  }
);
