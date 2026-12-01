# Welcome Bot — Greet, Auto-Role, DM & Goodbye

> A Discord bot that greets new members with an embed showing their avatar, member count and account age, gives them an auto role (and a separate one for bots), can send an optional DM, and says goodbye to those who leave. All texts and options live in config.js.

[🌐 Live page / صفحة المشروع](https://ahmadds.qzz.io/w/welcome-bot) · [⬇️ Download / تحميل](https://ahmadds.qzz.io/files/welcome_bot.zip)

**Version:** 1.1.0  
**Language:** JavaScript  
`Discord` `Bot` `JavaScript` `Node.js` `Welcome` `Auto Role` `discord.js` `Dark Studio`

## 🚀 Setup
1. Download the project and extract it, then install Node.js (18 or newer) on your PC, or make sure it's on your hosting
2. Create a bot in the Discord Developer Portal
3. Enable **Server Members Intent** in the Bot tab (required to receive member join/leave events)
4. Set the token in `DISCORD_TOKEN` and the welcome channel ID in `WELCOME_CHANNEL_ID` (optionally `LEAVE_CHANNEL_ID`, `AUTO_ROLE_ID` and `BOT_ROLE_ID`), or edit them directly in `config.js`
5. Make sure the bot's role is above the roles it gives in the role list
6. Tweak `ignoreBots`, `mentionMember`, `sendDm` and the message texts in `config.js`; you can use the placeholders `{user}` `{tag}` `{name}` `{server}` `{count}` `{created}`
7. Open a terminal in the project folder, then install the packages with the {{Install packages command}}
8. Start it with the {{Run command}}
9. Test it by joining the server with another account

```bash
# Install packages command
npm install
# Run command
node index.js
```

## 🚀 طريقة التشغيل
1. نزّل المشروع وفك الضغط عنه، وثبّت Node.js (الإصدار 18 أو أحدث) على جهازك أو تأكد إنه مثبت على الاستضافة
2. أنشئ بوتًا من Discord Developer Portal
3. فعّل **Server Members Intent** من تبويب Bot (مطلوب لاستقبال دخول وخروج الأعضاء)
4. أضف التوكن إلى `DISCORD_TOKEN` وآيدي روم الترحيب إلى `WELCOME_CHANNEL_ID` (واختياريًا `LEAVE_CHANNEL_ID` و`AUTO_ROLE_ID` و`BOT_ROLE_ID`)، أو عدّلها مباشرة في `config.js`
5. تأكد أن رتبة البوت أعلى من الرتب التي يعطيها في ترتيب الرتب
6. عدّل خيارات `ignoreBots` و`mentionMember` و`sendDm` ونصوص الرسائل من `config.js`، وتقدر تستخدم المتغيرات `{user}` `{tag}` `{name}` `{server}` `{count}` `{created}`
7. افتح الـ cmd داخل مجلد المشروع، ثم نزّل الحزم عن طريق {{أمر تثبيت الحزم}}
8. شغّل المشروع عن طريق {{أمر التشغيل}}
9. جرّب بدخول حساب آخر للسيرفر

## 📝 بالعربي

**بوت ترحيب وتوديع**

بوت ديسكورد يرحّب بالأعضاء الجدد برسالة Embed فيها صورة العضو وعدد الأعضاء وعمر الحساب، يعطيهم رتبة تلقائياً (ورتبة منفصلة للبوتات)، يرسل رسالة خاصة اختيارية، ويودّع من يغادر. كل النصوص والخيارات من ملف config.js.

---
Made with ❤️ — more projects at https://ahmadds.qzz.io

📦 [All versions / كل الإصدارات](https://github.com/lnmx7/welcome-bot/releases)
