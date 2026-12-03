<!-- Generated from docs/locales/bn.json by scripts/build-site-locales.mjs. -->
# Windows-এর জন্য Glove | ফাইল আদানপ্রদান ও Android অ্যাপ পরীক্ষা

[English](../../README.md) · [العربية](README.ar.md) · **বাংলা** · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Android বা iPhone-এর ব্রাউজার দিয়ে কম্পিউটারে ফাইল পাঠান বা সেখান থেকে নিন। কম্পিউটারে বসেই সমর্থিত Android বিজ্ঞপ্তির উত্তর দিন এবং অনুমোদিত ডিভাইসে অ্যাপ পরীক্ষা করুন।

[Windows-এ Glove](https://arpanjot-coding.github.io/Glove/bn/) · [ডেমো দেখুন](https://arpanjot-coding.github.io/Glove/demos/) · [নির্দেশিকা খুলুন](https://arpanjot-coding.github.io/Glove/setup/)

![ফাইল শেয়ারিং এবং Android বিজ্ঞপ্তির বিকল্পসহ Windows-এ Glove-এর পর্দা](../assets/glove-app.webp)

## Windows-এ Glove ইনস্টল করুন

GitHub রিলিজের Assets অংশে Glove-Setup-0.2.0-x64.exe খুঁজুন। ফাইলটি থাকলে ডাউনলোড করে চালান। প্রিভিউ ইনস্টলারে ডিজিটাল স্বাক্ষর নেই। পোর্টেবল সংস্করণ ব্যবহার করতে Glove-Portable-0.2.0-x64.zip পুরোটা আনজিপ করে সেই ফোল্ডার থেকে Glove.exe চালান।

[Windows রিলিজ দেখুন](https://github.com/arpanjot-coding/Glove/releases)

## Wi-Fi দিয়ে ফাইল আদানপ্রদান

শেয়ারিং চালু করে ফোনের ক্যামেরা দিয়ে QR কোড স্ক্যান করুন। ব্রাউজারে লিংকটি খুলে ফাইল আপলোড ও ডাউনলোড করা যায়। লিংকটি থাকলে যে কেউ এনক্রিপশনবিহীন স্থানীয় HTTP সংযোগ দিয়ে সেশনে প্রবেশ করতে পারে। বিশ্বস্ত ব্যক্তিগত নেটওয়ার্ক ব্যবহার করুন এবং কাজ শেষে শেয়ারিং বন্ধ করুন।

**Personal → File sharing → Start file sharing** · [নির্দেশিকা খুলুন](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android বিজ্ঞপ্তি পড়ুন ও উত্তর দিন

Android 11 বা পরবর্তী সংস্করণে Glove Companion দিয়ে QR কোড স্ক্যান করুন এবং দুই পর্দার কোড মিলিয়ে নিন। বিজ্ঞপ্তি দেখার অনুমতি দিয়ে পছন্দের অ্যাপগুলো বেছে নিন। বিজ্ঞপ্তিতে উত্তর দেওয়ার ব্যবস্থা থাকলে কম্পিউটার থেকেই উত্তর দিতে পারবেন।

[অ্যান্ড্রয়েড APK ডাউনলোড করুন](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android-এর পর্দা দেখুন ও অ্যাপ পরীক্ষা করুন

আলাদাভাবে অফিসিয়াল scrcpy টুল ইনস্টল করে Developer বিভাগে তার ফোল্ডার বেছে নিন। Wi-Fi দিয়ে যুক্ত করতে Android 11 বা পরবর্তী সংস্করণে ওয়্যারলেস ডিবাগিং চালু করুন এবং Android-এর পেয়ারিং মেনু থেকে QR কোড স্ক্যান করুন।

USB দিয়ে পরীক্ষার জন্য ডেটা কেবল ব্যবহার করুন, USB ডিবাগিং চালু করুন এবং আনলক করা ফোনে এই কম্পিউটারের কী অনুমোদন করুন। adb devices -l চালিয়ে দেখুন ডিভাইসের অবস্থা device কি না। Wi-Fi-এর জন্য আলাদাভাবে ওয়্যারলেস ডিবাগিং মেনু থেকে পেয়ার করুন।

### MCP

Windows সংস্করণেই MCP চালানোর ব্যবস্থা আছে। Developer → MCP testing থেকে ডিভাইস বেছে স্থানীয় ক্লায়েন্টে কনফিগারেশন কপি করুন। প্রথমে android_list_devices ও android_screenshot চালান। অ্যাপ পরীক্ষা করতে Glove-এ অনুমোদিত APK এবং চালু করার অ্যাপ আইডি বেছে নিয়ে android_install_apk ও android_launch_app ব্যবহার করুন। ট্যাপ, সোয়াইপ ও পিছিয়ে যেতে আলাদা ইনপুট অনুমতি দিন। ক্লায়েন্টটি মডেল সরবরাহকারীকে স্ক্রিনশট পাঠাতে পারে।

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · প্রিভিউর সীমাবদ্ধতা

iPhone-এর পর্দা দেখার সুবিধাটি পরীক্ষামূলক এবং iOS 27 বা পরবর্তী সংস্করণের জন্য তৈরি। Safari-তে শেয়ার করার পর্দা বেছে নেওয়ার সুবিধা থাকতে হবে। সার্টিফিকেটকে বিশ্বস্ত হিসেবে চিহ্নিত করার আগে তার ফিঙ্গারপ্রিন্ট মিলিয়ে নিন। সরাসরি iPhone-এ এই সুবিধার পরীক্ষা এখনো বাকি।

[নির্দেশিকা খুলুন](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## সোর্স কোড থেকে চালান

Windows x64 কম্পিউটারে PowerShell খুলে নিচের ধাপগুলো অনুসরণ করুন।

1. Git এবং Node.js 24 বা পরবর্তী সংস্করণ ইনস্টল করুন।
2. রিপোজিটরি ক্লোন করে প্রয়োজনীয় প্যাকেজ ইনস্টল করুন।
3. Glove বিল্ড করে চালান। কম্পিউটার ও ফোন একই ব্যক্তিগত নেটওয়ার্কে সংযুক্ত করুন।

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## অবদান ও পরীক্ষা

নির্ভরতা ইনস্টল করার পর npm test এবং npm run build চালান। সমস্যার প্রতিবেদন দেওয়ার সময় সিস্টেমের সংস্করণ ও সমস্যাটি পুনরায় ঘটানোর ধাপ লিখুন। ব্যক্তিগত স্ক্রিনশট বা পেয়ারিং কোড বাদ দিন। Glove-এর লাইসেন্স MIT এবং বাইরের উপাদানগুলোর নিজস্ব লাইসেন্স রয়েছে।

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
