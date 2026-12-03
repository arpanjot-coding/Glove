<!-- Generated from docs/locales/tr.json by scripts/build-site-locales.mjs. -->
# Windows için Glove | Dosya aktarımı ve Android uygulama testi

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · **Türkçe** · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Android veya iPhone tarayıcısından dosya alışverişi yapın. Bilgisayarınızda yanıt destekleyen Android bildirimlerini yanıtlayabilir ve izin verdiğiniz bir cihazda uygulamaları test edebilirsiniz.

[Windows’ta Glove](https://arpanjot-coding.github.io/Glove/tr/) · [Demoları izleyin](https://arpanjot-coding.github.io/Glove/demos/) · [Kılavuzu açın](https://arpanjot-coding.github.io/Glove/setup/)

![Dosya paylaşımı ve Android bildirim seçeneklerini gösteren Glove penceresi](../assets/glove-app.webp)

## Glove’u Windows’a yükleyin

GitHub sürüm sayfasının Assets bölümünde Glove-Setup-0.2.0-x64.exe dosyasını arayın. Dosya yayımlanmışsa indirip çalıştırın. Önizleme yükleyicisinin dijital imzası yoktur. Taşınabilir sürüm için Glove-Portable-0.2.0-x64.zip dosyasının tamamını ayıklayıp ilgili klasörden Glove.exe dosyasını çalıştırın.

[Windows sürümlerine bakın](https://github.com/arpanjot-coding/Glove/releases)

## Wi-Fi üzerinden dosya aktarın

Paylaşımı başlatıp telefonun kamerasıyla QR kodunu tarayın. Tarayıcıdan dosya yükleyebilir ve indirebilirsiniz. Bağlantıya sahip herkes oturuma şifrelenmemiş yerel HTTP üzerinden erişebilir. Güvendiğiniz bir özel ağ kullanın ve işiniz bittiğinde paylaşımı durdurun.

**Personal → File sharing → Start file sharing** · [Kılavuzu açın](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android bildirimlerini okuyun ve yanıtlayın

Android 11 veya sonraki sürümlerde Glove Companion ile QR kodunu tarayın ve iki cihazdaki kodları karşılaştırın. Bildirim erişimi verip izin verdiğiniz uygulamaları seçin. Bildirimin yanıt seçeneği varsa bilgisayardan yanıtlayabilirsiniz.

[Android APK’sını indir](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android ekranını yansıtın ve uygulamaları test edin

Developer bölümünde ayrı olarak yüklediğiniz resmî scrcpy araçlarının klasörünü seçin. Wi-Fi bağlantısı için Android 11 veya sonraki sürümlerde kablosuz hata ayıklamayı açıp QR kodunu Android’in eşleme menüsünde tarayın.

USB testi için veri kablosu kullanın, USB hata ayıklamayı etkinleştirin ve kilidi açık telefonda bu bilgisayarın anahtarını onaylayın. adb devices -l çıktısında durumun device olduğunu kontrol edin. Wi-Fi eşlemesi kablosuz hata ayıklama menüsünden ayrıca yapılır.

### MCP

Windows sürümü MCP çalışma ortamını içerir. Developer → MCP testing bölümünde cihazı seçin ve yapılandırmayı yerel istemcinize kopyalayın. Önce android_list_devices ve android_screenshot çağrılarını yapın. Bir uygulamayı test etmek için Glove’da izin verilen APK’yı ve açılacak uygulama kimliğini seçip android_install_apk ve android_launch_app çağrılarını kullanın. Dokunma, kaydırma ve geri dönme için ayrıca giriş izni gerekir. İstemci, ekran görüntülerini model sağlayıcısına gönderebilir.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Önizlemenin sınırları

iPhone ekran görüntüleme özelliği deneyseldir. iOS 27 ve sonrasını hedefler ve Safari’nin ekran seçimini desteklemesini gerektirir. Sertifikaya güvenmeden önce parmak izini karşılaştırın. Fiziksel bir iPhone’da oynatma henüz doğrulanmamıştır.

[Kılavuzu açın](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Kaynak koddan çalıştırın

Windows x64 bilgisayarınızda PowerShell’i açıp aşağıdaki adımları izleyin.

1. Git ve Node.js 24 veya sonraki bir sürümü yükleyin.
2. Depoyu klonlayıp bağımlılıkları yükleyin.
3. Glove’u derleyip çalıştırın ve telefonu bilgisayarla aynı özel ağa bağlayın.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Katkı ve test

Bağımlılıkları yükledikten sonra npm test ve npm run build komutlarını çalıştırın. Hata bildirirken sistem sürümlerini ve sorunu yeniden oluşturma adımlarını ekleyin. Özel ekran görüntülerini ve eşleme kodlarını paylaşmayın. Glove MIT lisanslıdır ve üçüncü taraf bileşenlerin kendi lisansları geçerlidir.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
