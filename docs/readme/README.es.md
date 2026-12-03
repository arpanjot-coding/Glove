<!-- Generated from docs/locales/es.json by scripts/build-site-locales.mjs. -->
# Glove para Windows – Archivos y notificaciones de Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · **Español** · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Transfiere archivos entre tu teléfono y tu equipo, responde a notificaciones compatibles de Android y prueba aplicaciones con MCP local.

[Glove en Windows](https://arpanjot-coding.github.io/Glove/es/) · [Ver las demostraciones](https://arpanjot-coding.github.io/Glove/demos/) · [Abrir la guía](https://arpanjot-coding.github.io/Glove/setup/)

![Interfaz de Glove en Windows con opciones para notificaciones de Android y transferencia de archivos](../assets/glove-app.webp)

## Instala Glove en Windows

Busca Glove-Setup-0.2.0-x64.exe en la sección «Assets» de las publicaciones de GitHub. Cuando esté disponible, descarga el instalador y ejecútalo. Esta versión preliminar no tiene firma digital. Para usar la versión portátil, extrae todo el contenido de Glove-Portable-0.2.0-x64.zip y ejecuta Glove.exe desde esa carpeta.

[Consultar versiones para Windows](https://github.com/arpanjot-coding/Glove/releases)

## Transfiere archivos por Wi-Fi

Escanea el código QR con la cámara de tu teléfono Android o iPhone. Para enviar y recibir archivos solo necesitas el navegador del teléfono. La transferencia usa HTTP local sin cifrar. Utiliza una red Wi-Fi privada de confianza.

**Personal → File sharing → Start file sharing** · [Abrir la guía](https://arpanjot-coding.github.io/Glove/setup/#files)

## Lee y responde a notificaciones de Android

Vincula Glove Companion con un código QR en Android 11 o posterior y elige qué aplicaciones pueden compartir sus notificaciones. Cuando la aplicación ofrezca una opción de respuesta, podrás contestar desde el equipo. Puedes dejar desactivadas las opciones de desarrollador en el espacio Personal.

[Descargar APK para Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Controla y prueba Android desde Windows

En el espacio Developer puedes ver y controlar por Wi-Fi la pantalla de un dispositivo Android autorizado. Instala por separado las herramientas oficiales de scrcpy y activa la depuración inalámbrica. Con MCP local puedes tomar capturas y probar interacciones.

Para probar por USB, usa un cable de datos, activa la depuración USB y acepta la clave de este PC en el teléfono desbloqueado. Comprueba que adb devices -l muestre el estado device. La vinculación por Wi-Fi se realiza desde el menú de depuración inalámbrica.

### MCP

La edición para Windows incluye el entorno MCP. En Developer → MCP testing, elige el dispositivo y copia la configuración al cliente local. Empieza con android_list_devices y android_screenshot. Para probar una app, selecciona el APK autorizado y el ID de aplicación en Glove y usa android_install_apk y android_launch_app. Habilita la entrada para tocar, deslizar y volver. El cliente puede enviar las capturas al proveedor de su modelo.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Estado de la versión preliminar

La visualización de la pantalla del iPhone es experimental. Requiere una versión de Safari compatible con la captura de pantalla y está orientada a iOS 27 o posterior. Queda pendiente verificar la vinculación por QR en un Android físico y la visualización de la pantalla en un iPhone.

[Abrir la guía](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Ejecuta la versión preliminar desde el código fuente

El código fuente es público y se distribuye con licencia MIT. Sigue estos pasos en un equipo con Windows x64.

1. Instala Git y Node.js 24 o posterior en tu equipo.
2. Clona el repositorio de Glove e instala las dependencias.
3. Inicia Glove y conecta tu teléfono a la misma red Wi-Fi privada.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Contribuciones y pruebas

Tras instalar las dependencias, ejecuta npm test y npm run build. Al informar de un error, incluye las versiones del sistema y los pasos para reproducirlo. Omite las capturas privadas y los códigos de vinculación. Glove usa la licencia MIT y cada dependencia conserva la suya.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
