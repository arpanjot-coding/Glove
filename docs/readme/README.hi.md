<!-- Generated from docs/locales/hi.json by scripts/build-site-locales.mjs. -->
# Windows के लिए Glove | फ़ाइल ट्रांसफ़र और Android नोटिफ़िकेशन

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · **हिंदी** · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Wi‑Fi से फ़ाइलें भेजें और पाएँ। PC पर Android नोटिफ़िकेशन देखें और जवाब देने का विकल्प मिलने पर वहीं से जवाब दें। ऐप टेस्ट करने के लिए Developer वर्कस्पेस खोलें।

[Windows पर Glove](https://arpanjot-coding.github.io/Glove/hi/) · [डेमो देखें](https://arpanjot-coding.github.io/Glove/demos/) · [अंग्रेज़ी में सेटअप गाइड](https://arpanjot-coding.github.io/Glove/setup/)

![Windows पर Glove की स्क्रीन, जिसमें फ़ाइल ट्रांसफ़र और Android नोटिफ़िकेशन के विकल्प हैं।](../assets/glove-app.webp)

## Windows पर Glove इंस्टॉल करें

GitHub Releases में Assets के तहत Glove-Setup-0.2.0-x64.exe देखें। फ़ाइल उपलब्ध हो तो उसे डाउनलोड करके चलाएँ। इस प्रीव्यू पर डिजिटल हस्ताक्षर नहीं हैं। पोर्टेबल संस्करण के लिए Glove-Portable-0.2.0-x64.zip की सभी फ़ाइलें निकालें और उसी फ़ोल्डर से Glove.exe चलाएँ।

[Windows रिलीज़ देखें](https://github.com/arpanjot-coding/Glove/releases)

## ब्राउज़र से फ़ाइलें भेजें और पाएँ

Android या iPhone के कैमरे से QR कोड स्कैन करें और ब्राउज़र में लिंक खोलें। फ़ोन पर अलग ऐप की ज़रूरत नहीं है। भरोसेमंद निजी Wi‑Fi इस्तेमाल करें। फ़ाइलें स्थानीय नेटवर्क पर बिना एन्क्रिप्शन वाले HTTP के ज़रिए ट्रांसफ़र होती हैं।

**Personal → File sharing → Start file sharing** · [अंग्रेज़ी में सेटअप गाइड](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android नोटिफ़िकेशन और तुरंत जवाब

Android 11 या नए वर्शन पर Glove Companion में QR कोड स्कैन करें और चुनें कि किन ऐप्स के नोटिफ़िकेशन साझा करने हैं। अगर किसी नोटिफ़िकेशन में जवाब देने का विकल्प है, तो आप PC से जवाब दे सकते हैं। Developer options बंद रख सकते हैं।

[Android APK डाउनलोड करें](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android डेवलपर टूल

Developer वर्कस्पेस से Wireless debugging और अलग से इंस्टॉल किए गए आधिकारिक scrcpy की मदद से Android स्क्रीन देखें और नियंत्रित करें। अधिकृत टेस्ट डिवाइस के लिए स्थानीय MCP भी उपलब्ध है।

USB से परीक्षण के लिए डेटा केबल लगाएँ, USB डीबगिंग चालू करें और अनलॉक किए हुए फ़ोन पर इस PC की कुंजी स्वीकार करें। adb devices -l में फ़ोन की स्थिति device होनी चाहिए। Wi-Fi पेयरिंग के लिए अलग वायरलेस डीबगिंग मेनू है।

### MCP

Windows संस्करण में MCP रनटाइम शामिल है। Developer → MCP testing में डिवाइस चुनकर कॉन्फ़िगरेशन अपने स्थानीय क्लाइंट में कॉपी करें। पहले android_list_devices और android_screenshot चलाएं। ऐप जाँचने के लिए Glove में स्वीकृत APK और लॉन्च की जाने वाली ऐप की आईडी चुनें, फिर android_install_apk और android_launch_app चलाएं। टैप, स्वाइप और वापस जाने के लिए अलग से इनपुट की अनुमति दें। क्लाइंट स्क्रीनशॉट मॉडल प्रदाता को भेज सकता है।

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · प्रीव्यू की स्थिति

वर्चुअल Android डिवाइस पर पेयरिंग और जवाब भेजने की जाँच हुई है। असली फ़ोन से QR स्कैन की जाँच बाकी है। iPhone स्क्रीन देखने की सुविधा प्रायोगिक है और इसका लक्ष्य iOS 27 या नया वर्शन है। इसके लिए स्क्रीन शेयरिंग वाला संगत Safari चाहिए। असली iPhone पर जाँच बाकी है।

[अंग्रेज़ी में सेटअप गाइड](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## सोर्स कोड से Glove चलाएँ

GitHub पर उपलब्ध सोर्स कोड से Glove बनाने के लिए Windows x64 पर Git और Node.js 24 या नया वर्शन इंस्टॉल करें।

1. GitHub से Glove रिपॉज़िटरी क्लोन करें और उसका फ़ोल्डर PowerShell में खोलें।
2. ज़रूरी पैकेज के लिए npm ci चलाएँ, फिर Electron इंस्टॉल करने के लिए node node_modules/electron/install.js चलाएँ।
3. ऐप बिल्ड करने के लिए npm run build चलाएँ, फिर npm start से खोलें।

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## योगदान और परीक्षण

निर्भरताएँ इंस्टॉल करने के बाद npm test और npm run build चलाएँ। समस्या दर्ज करते समय सिस्टम के संस्करण और उसे दोहराने के चरण दें। निजी स्क्रीनशॉट और पेयरिंग कोड हटा दें। Glove पर MIT लाइसेंस लागू है और बाहरी घटकों के अपने लाइसेंस हैं।

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
