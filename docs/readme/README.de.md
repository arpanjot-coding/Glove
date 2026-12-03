<!-- Generated from docs/locales/de.json by scripts/build-site-locales.mjs. -->
# Glove für Windows – Dateien und Android-Benachrichtigungen

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · **Deutsch** · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Tausche Dateien mit deinem Smartphone aus, beantworte geeignete Android-Benachrichtigungen und teste Android-Apps mit lokalem MCP.

[Glove unter Windows](https://arpanjot-coding.github.io/Glove/de/) · [Demos ansehen](https://arpanjot-coding.github.io/Glove/demos/) · [Anleitung öffnen](https://arpanjot-coding.github.io/Glove/setup/)

![Windows-Oberfläche von Glove mit Optionen für Android-Benachrichtigungen und Dateiübertragung](../assets/glove-app.webp)

## Glove unter Windows installieren

Suchen Sie auf GitHub unter Releases im Abschnitt „Assets“ nach Glove-Setup-0.2.0-x64.exe. Wenn die Datei verfügbar ist, laden Sie sie herunter und führen Sie sie aus. Diese Vorschau ist unsigniert. Für die portable Version Glove-Portable-0.2.0-x64.zip vollständig entpacken und Glove.exe aus diesem Ordner starten.

[Windows-Versionen ansehen](https://github.com/arpanjot-coding/Glove/releases)

## Dateien per WLAN übertragen

Scanne den QR-Code mit der Kamera deines Android-Smartphones oder iPhones. Zum Senden und Empfangen von Dateien genügt der Browser auf dem Smartphone. Die Verbindung läuft über lokales, unverschlüsseltes HTTP. Nutze dafür ein vertrauenswürdiges privates WLAN.

**Personal → File sharing → Start file sharing** · [Anleitung öffnen](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android-Benachrichtigungen lesen und beantworten

Kopple Glove Companion ab Android 11 per QR-Code und wähle die Apps aus, deren Benachrichtigungen du sehen möchtest. Wenn die App eine Antwort anbietet, kannst du direkt am PC antworten. Für den Bereich Personal können die Entwickleroptionen ausgeschaltet bleiben.

[Android-APK herunterladen](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android am PC steuern und testen

Im Bereich Developer kannst du den Bildschirm eines autorisierten Android-Geräts per WLAN spiegeln und steuern. Installiere dafür die offiziellen scrcpy-Werkzeuge separat und aktiviere drahtloses Debugging. Mit lokalem MCP kannst du Bildschirmfotos erfassen und Eingaben testen.

Für USB-Tests ein Datenkabel anschließen, USB-Debugging aktivieren und den Schlüssel dieses PCs auf dem entsperrten Telefon bestätigen. Bei adb devices -l muss der Status device erscheinen. Für WLAN gilt das separate Verfahren zur drahtlosen Kopplung.

### MCP

Die Windows-Version bringt die MCP-Laufzeit mit. Wähle unter Developer → MCP testing das Gerät und kopiere die Konfiguration in deinen lokalen Client. Beginne mit android_list_devices und android_screenshot. Für einen App-Test wähle die freigegebene APK und die zu startende App-ID in Glove und rufe android_install_apk und android_launch_app auf. Tippen, Wischen und Zurück erfordern eine eigene Eingabefreigabe. Der Client kann Bildschirmfotos an seinen Modellanbieter senden.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Stand der Vorschau

Die Bildschirmansicht für das iPhone ist experimentell. Sie setzt eine kompatible Bildschirmfreigabe in Safari voraus und wird für iOS 27 oder neuer erprobt. Die QR-Kopplung auf einem echten Android-Gerät und die iPhone-Bildschirmübertragung müssen noch auf den Geräten geprüft werden.

[Anleitung öffnen](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Die Windows-Vorschau aus dem Quellcode starten

Der öffentliche Quellcode steht unter der MIT-Lizenz. So startest du die Vorschau auf einem Windows-x64-PC.

1. Installiere Git und Node.js 24 oder neuer auf deinem PC.
2. Klone das Glove-Repository und installiere die Abhängigkeiten.
3. Starte Glove und verbinde dein Smartphone im selben privaten WLAN.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Mitwirken und testen

Nach der Installation der Abhängigkeiten npm test und npm run build ausführen. Bei Fehlermeldungen Windows- und Android-Version sowie reproduzierbare Schritte angeben. Private Bildschirmfotos und Kopplungscodes weglassen. Glove steht unter MIT, eingebundene Komponenten behalten ihre Lizenzen.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
