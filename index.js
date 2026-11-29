require('./env'); // يقرأ .env
const { Client, GatewayIntentBits, EmbedBuilder, Options } = require('discord.js');

/* تقليل استهلاك الذاكرة: ما نخزّن إلا اللي يحتاجه البوت فعلاً */
const LEAN = {
  makeCache: Options.cacheWithLimits({ MessageManager: 0, GuildEmojiManager: 0, GuildStickerManager: 0, StageInstanceManager: 0, GuildScheduledEventManager: 0, GuildInviteManager: 0, GuildBanManager: 0, PresenceManager: 0, ReactionManager: 0, ReactionUserManager: 0, GuildMemberManager: { maxSize: 100, keepOverLimit: m => m.id === m.client.user?.id } }),
  sweepers: { users: { interval: 3600, filter: () => u => u.id !== u.client.user?.id } },
};

const cfg = require('./config');

if (!cfg.token) {
  console.error('❌ ضع التوكن في متغير البيئة DISCORD_TOKEN');
  process.exit(1);
}

// ملاحظة: GuildMembers هو Privileged Intent — فعّله من Developer Portal > Bot
const client = new Client({ ...LEAN,
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

const fill = (text, member) =>
  text
    .replaceAll('{user}', `<@${member.id}>`)
    .replaceAll('{tag}', member.user.tag)
    .replaceAll('{name}', member.displayName)
    .replaceAll('{server}', member.guild.name)
    .replaceAll('{count}', String(member.guild.memberCount))
    .replaceAll('{created}', `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`);

async function getChannel(guild, id) {
  if (!id) return null;
  try {
    const ch = guild.channels.cache.get(id) ?? await guild.channels.fetch(id);
    return ch && ch.isTextBased() ? ch : null;
  } catch {
    return null;
  }
}

client.once('ready', () => console.log(`✅ تم تسجيل الدخول: ${client.user.tag}`));

client.on('guildMemberAdd', async (member) => {
  // 1) الرتبة التلقائية (رتبة منفصلة للبوتات إن وُجدت)
  const roleId = member.user.bot ? cfg.botRoleId : cfg.autoRoleId;
  if (roleId) {
    try { await member.roles.add(roleId); }
    catch (e) { console.error('تعذّر إعطاء الرتبة (تأكد أن رتبة البوت أعلى منها):', e.message); }
  }
  if (member.user.bot && cfg.ignoreBots) return;

  // 2) رسالة الترحيب
  const ch = await getChannel(member.guild, cfg.welcomeChannelId);
  if (ch) {
    const embed = new EmbedBuilder()
      .setColor(cfg.color)
      .setTitle(cfg.welcomeTitle)
      .setDescription(fill(cfg.welcomeText, member))
      .setThumbnail(member.user.displayAvatarURL({ size: 256 }))
      .setFooter({ text: member.guild.name, iconURL: member.guild.iconURL() || undefined })
      .setTimestamp();
    ch.send({ content: cfg.mentionMember ? `<@${member.id}>` : undefined, embeds: [embed] }).catch(() => {});
  }

  // 3) رسالة خاصة (اختيارية — قد تفشل لو العضو مقفل الخاص)
  if (cfg.sendDm && !member.user.bot) member.send(fill(cfg.dmText, member)).catch(() => {});
});

client.on('guildMemberRemove', async (member) => {
  if (member.user.bot && cfg.ignoreBots) return;
  const ch = await getChannel(member.guild, cfg.leaveChannelId);
  if (!ch) return;
  const embed = new EmbedBuilder()
    .setColor(cfg.color)
    .setTitle(cfg.leaveTitle)
    .setDescription(fill(cfg.leaveText, member))
    .setThumbnail(member.user.displayAvatarURL({ size: 128 }))
    .setTimestamp();
  ch.send({ embeds: [embed] }).catch(() => {});
});

process.on('unhandledRejection', (e) => console.error('unhandledRejection:', e));
client.login(cfg.token);
