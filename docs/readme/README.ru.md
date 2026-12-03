<!-- Generated from docs/locales/ru.json by scripts/build-site-locales.mjs. -->
# Glove для Windows — передача файлов и уведомления Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · **Русский** · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Передавайте файлы между телефоном и компьютером, отвечайте на уведомления Android, где доступен ответ, и тестируйте приложения с помощью локального MCP.

[Glove на Windows](https://arpanjot-coding.github.io/Glove/ru/) · [Смотреть демонстрации](https://arpanjot-coding.github.io/Glove/demos/) · [Открыть руководство](https://arpanjot-coding.github.io/Glove/setup/)

![Интерфейс Glove для Windows с настройками уведомлений Android и передачи файлов](../assets/glove-app.webp)

## Установка Glove на Windows

Найдите файл Glove-Setup-0.2.0-x64.exe в разделе Assets на странице выпусков GitHub. Если установщик доступен, скачайте и запустите его. У этой предварительной версии нет цифровой подписи. Для переносной версии полностью распакуйте Glove-Portable-0.2.0-x64.zip и запустите Glove.exe из полученной папки.

[Посмотреть выпуски для Windows](https://github.com/arpanjot-coding/Glove/releases)

## Передавайте файлы по Wi-Fi

Отсканируйте QR-код камерой телефона Android или iPhone. Для отправки и получения файлов достаточно браузера на телефоне. Передача идёт по локальному HTTP без шифрования. Используйте доверенную частную сеть Wi-Fi.

**Personal → File sharing → Start file sharing** · [Открыть руководство](https://arpanjot-coding.github.io/Glove/setup/#files)

## Читайте уведомления Android и отвечайте на них

Подключите Glove Companion по QR-коду на Android 11 или новее и выберите приложения, уведомления которых хотите получать. Если уведомление поддерживает ответ, его можно отправить с компьютера. Для раздела Personal параметры разработчика можно оставить выключенными.

[Скачать APK для Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Управляйте Android и тестируйте приложения

В разделе Developer можно по Wi-Fi показать экран авторизованного устройства Android и управлять им. Установите отдельно официальные инструменты scrcpy и включите беспроводную отладку. Локальный MCP позволяет делать снимки экрана и проверять взаимодействие с приложением.

Для проверки через USB подключите кабель передачи данных, включите отладку по USB и подтвердите ключ этого ПК на разблокированном телефоне. Команда adb devices -l должна показать состояние device. Для подключения по Wi-Fi используйте отдельное меню беспроводной отладки.

### MCP

В сборку для Windows входит среда выполнения MCP. В разделе Developer → MCP testing выберите устройство и скопируйте конфигурацию в локальный клиент. Для начала вызовите android_list_devices и android_screenshot. Для проверки приложения выберите в Glove разрешённый APK и идентификатор запускаемого приложения, затем вызовите android_install_apk и android_launch_app. Для касаний, жестов и возврата нужно отдельно разрешить ввод. Клиент может отправлять снимки экрана поставщику модели.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Статус предварительной версии

Просмотр экрана iPhone пока экспериментальный. Для него нужна версия Safari с поддержкой демонстрации экрана, а целевая версия системы — iOS 27 или новее. Подключение по QR-коду на реальном устройстве Android и просмотр экрана iPhone ещё предстоит проверить.

[Открыть руководство](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Запустите предварительную версию из исходного кода

Исходный код открыт и распространяется по лицензии MIT. Выполните эти шаги на компьютере с Windows x64.

1. Установите Git и Node.js 24 или более новую версию.
2. Клонируйте репозиторий Glove и установите зависимости.
3. Запустите Glove и подключите телефон к той же частной сети Wi-Fi.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Участие в разработке и тесты

После установки зависимостей выполните npm test и npm run build. В отчёте об ошибке укажите версии систем и шаги для воспроизведения. Исключите личные снимки экрана и коды сопряжения. Код Glove распространяется под лицензией MIT, а сторонние компоненты сохраняют свои лицензии.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
