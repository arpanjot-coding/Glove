<!-- Generated from docs/locales/uk.json by scripts/build-site-locales.mjs. -->
# Glove для Windows | Передавання файлів і тестування Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · **Українська** · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Обмінюйтеся файлами через браузер Android або iPhone. Відповідайте з ПК на підтримувані сповіщення та перевіряйте застосунки на авторизованому пристрої Android.

[Glove у Windows](https://arpanjot-coding.github.io/Glove/uk/) · [Переглянути демонстрації](https://arpanjot-coding.github.io/Glove/demos/) · [Відкрити посібник](https://arpanjot-coding.github.io/Glove/setup/)

![Вікно Glove у Windows з параметрами передавання файлів та сповіщень Android](../assets/glove-app.webp)

## Встановлення Glove у Windows

У розділі Assets на сторінці випусків GitHub знайдіть Glove-Setup-0.2.0-x64.exe. Якщо файл доступний, завантажте його та запустіть. Попередня версія не має цифрового підпису. Для портативної версії повністю розпакуйте Glove-Portable-0.2.0-x64.zip і запустіть Glove.exe з отриманої папки.

[Переглянути випуски для Windows](https://github.com/arpanjot-coding/Glove/releases)

## Передавання файлів через Wi-Fi

Почніть сеанс і відскануйте QR-код камерою телефона. Відкрийте посилання в браузері, щоб надсилати та завантажувати файли. Посилання надає доступ через незашифрований локальний HTTP. Використовуйте довірену приватну мережу й завершуйте сеанс після передавання.

**Personal → File sharing → Start file sharing** · [Відкрити посібник](https://arpanjot-coding.github.io/Glove/setup/#files)

## Читайте сповіщення Android і відповідайте на них

На Android 11 або новішій версії відскануйте QR-код у Glove Companion і звірте коди на обох екранах. Надайте доступ до сповіщень та виберіть застосунки. З ПК можна відповісти, якщо сповіщення підтримує текстову відповідь.

[Завантажити APK для Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Перегляд екрана та тестування Android

У розділі Developer виберіть папку з окремо встановленими офіційними інструментами scrcpy. Для з’єднання через Wi-Fi на Android 11 або новішій версії увімкніть бездротове налагодження та відскануйте QR-код у меню сполучення Android.

Для тестування через USB використайте кабель передавання даних, увімкніть налагодження через USB і підтвердьте ключ цього ПК на розблокованому телефоні. У виводі adb devices -l стан має бути device. Сполучення через Wi-Fi виконується окремо в меню бездротового налагодження.

### MCP

Версія для Windows містить середовище виконання MCP. У Developer → MCP testing виберіть пристрій та скопіюйте конфігурацію до локального клієнта. Почніть з android_list_devices і android_screenshot. Для тестування застосунку виберіть у Glove дозволений APK та ідентифікатор застосунку для запуску, потім викличте android_install_apk та android_launch_app. Для дотиків, жестів і повернення потрібен окремий дозвіл на введення. Клієнт може надсилати знімки екрана постачальнику моделі.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Обмеження попередньої версії

Перегляд екрана iPhone є експериментальним і розрахований на iOS 27 або новішу версію. Safari має підтримувати вибір екрана для трансляції. Перед підтвердженням довіри звірте відбиток сертифіката. Перегляд на фізичному iPhone ще потребує перевірки.

[Відкрити посібник](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Запуск із вихідного коду

На комп’ютері з Windows x64 відкрийте PowerShell і виконайте такі дії.

1. Встановіть Git і Node.js версії 24 або новішої.
2. Клонуйте репозиторій і встановіть залежності.
3. Зберіть і запустіть Glove. Під’єднайте телефон і комп’ютер до однієї приватної мережі.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Як долучитися й перевірити зміни

Після встановлення залежностей виконайте npm test і npm run build. У звіті про помилку вкажіть версії систем і кроки для відтворення проблеми. Не додавайте приватні знімки екрана та коди сполучення. Glove використовує ліцензію MIT, а сторонні компоненти зберігають власні ліцензії.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
