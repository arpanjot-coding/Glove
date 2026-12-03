<!-- Generated from docs/locales/ar.json by scripts/build-site-locales.mjs. -->
# Glove لنظام Windows | نقل الملفات وإشعارات Android

[English](../../README.md) · **العربية** · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

انقل الملفات عبر Wi‑Fi، واعرض إشعارات Android على الكمبيوتر وردّ على الإشعارات التي تتيح الرد. استخدم مساحة المطوّرين لاختبار تطبيقات Android.

[واجهة Glove على Windows](https://arpanjot-coding.github.io/Glove/ar/) · [شاهد العروض التوضيحية](https://arpanjot-coding.github.io/Glove/demos/) · [دليل الإعداد بالإنجليزية](https://arpanjot-coding.github.io/Glove/setup/)

![واجهة Glove على Windows تعرض نقل الملفات وإشعارات Android.](../assets/glove-app.webp)

## تثبيت Glove على Windows

ابحث عن الملف Glove-Setup-0.2.0-x64.exe في قسم Assets في إصدارات GitHub. عند توفره، نزّل برنامج التثبيت وشغّله. هذه النسخة التجريبية غير موقّعة. للنسخة المحمولة، فك ضغط Glove-Portable-0.2.0-x64.zip بالكامل ثم شغّل Glove.exe من المجلد.

[عرض إصدارات Windows](https://github.com/arpanjot-coding/Glove/releases)

## نقل الملفات عبر المتصفح

امسح رمز QR بكاميرا هاتف Android أو iPhone وافتح الرابط في المتصفح لإرسال الملفات واستلامها دون تثبيت تطبيق على الهاتف. استخدم شبكة Wi‑Fi خاصة وموثوقة. يتم النقل محليًا عبر HTTP غير مشفّر.

**Personal → File sharing → Start file sharing** · [دليل الإعداد بالإنجليزية](https://arpanjot-coding.github.io/Glove/setup/#files)

## إشعارات Android والرد السريع

اربط تطبيق Glove Companion على Android 11 أو أحدث بمسح رمز QR، ثم اختر التطبيقات التي تريد مشاركة إشعاراتها. يمكنك الرد من الكمبيوتر إذا أتاح الإشعار الأصلي الرد. يمكنك إبقاء خيارات المطوّر مغلقة.

[تنزيل ملف APK لنظام Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## أدوات مطوّري Android

تتيح لك مساحة المطوّرين عرض شاشة Android والتحكم فيها عبر تصحيح الأخطاء اللاسلكي وأداة scrcpy الرسمية التي تُثبّت بشكل منفصل. استخدم MCP محليًا لاختبار جهاز Android مصرّح به.

للاختبار عبر USB، استخدم كابل بيانات وفعّل تصحيح USB ووافق على مفتاح هذا الكمبيوتر على الهاتف بعد فتح قفله. تأكد من ظهور الحالة device عند تشغيل adb devices -l. أما الاقتران اللاسلكي فيتم من إعدادات تصحيح الأخطاء اللاسلكي.

### MCP

يتضمن إصدار Windows محرك MCP. في Developer ← MCP testing اختر الجهاز وانسخ الإعدادات إلى العميل المحلي. ابدأ بـ android_list_devices وandroid_screenshot. لتثبيت تطبيق اختباري اختر ملف APK في Glove وحدد معرّف التطبيق لتشغيله، ثم استخدم android_install_apk وandroid_launch_app. اسمح بالإدخال للتحكم بالنقر والسحب والرجوع. قد يرسل عميلك لقطات الشاشة إلى مزوّد النموذج.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · حالة نسخة المعاينة

اختبرنا الاقتران والردود على جهاز Android افتراضي. ما زال مسح رمز QR بهاتف فعلي يحتاج إلى اختبار. عرض شاشة iPhone ميزة تجريبية تستهدف iOS 27 أو أحدث وتتطلب إصدارًا من Safari يدعم مشاركة الشاشة. ولم يُختبر تشغيلها بعد على جهاز iPhone فعلي.

[دليل الإعداد بالإنجليزية](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## شغّل Glove من الشفرة المصدرية

لبناء Glove من الشفرة المصدرية على GitHub، استخدم Windows x64 مع Git وNode.js 24 أو أحدث.

1. استنسخ مستودع Glove من GitHub وافتح مجلده في PowerShell.
2. ثبّت الاعتماديات باستخدام npm ci، ثم شغّل node node_modules/electron/install.js لتثبيت Electron.
3. نفّذ npm run build لبناء التطبيق، ثم npm start لتشغيله.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## المساهمة والاختبارات

بعد تثبيت الاعتماديات شغّل npm test ثم npm run build. عند الإبلاغ عن خلل، اذكر إصدار النظام وخطوات تكراره واحذف الصور والرموز الخاصة. يخضع كود Glove لترخيص MIT وللمكونات الخارجية تراخيصها الخاصة.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
