// كل الإعدادات هنا — تقدر تحطها كمتغيرات بيئة أو تعدّل القيم مباشرة
module.exports = {
  token: process.env.DISCORD_TOKEN || '',
  welcomeChannelId: process.env.WELCOME_CHANNEL_ID || '',  // روم الترحيب
  leaveChannelId: process.env.LEAVE_CHANNEL_ID || '',      // روم التوديع (اختياري)
  autoRoleId: process.env.AUTO_ROLE_ID || '',              // رتبة للأعضاء (اختياري)
  botRoleId: process.env.BOT_ROLE_ID || '',                // رتبة للبوتات (اختياري)

  ignoreBots: true,        // لا ترحّب بالبوتات
  mentionMember: true,     // منشن للعضو فوق الرسالة
  sendDm: false,           // أرسل رسالة خاصة للعضو الجديد
  color: 0x2b2d31,

  welcomeTitle: 'أهلاً بك في السيرفر 👋',
  // المتغيرات: {user} {tag} {name} {server} {count} {created}
  welcomeText: 'نورتنا يا {user}!\nأنت العضو رقم **{count}** في **{server}**.\nحسابك أُنشئ {created}.',
  dmText: 'أهلاً {name}! سعيدين بانضمامك إلى **{server}** 🎉',
  leaveTitle: 'غادر السيرفر',
  leaveText: '**{tag}** غادر السيرفر. صرنا الحين **{count}** عضو.',
};
