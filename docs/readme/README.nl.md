<!-- Generated from docs/locales/nl.json by scripts/build-site-locales.mjs. -->
# Glove voor Windows | Bestanden delen en Android-apps testen

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Nederlands** · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Verstuur bestanden via de browser op je Android-telefoon of iPhone. Op je pc kun je ook Android-meldingen beantwoorden en apps testen op een toestel waarvoor je toestemming hebt gegeven.

[Glove op Windows](https://arpanjot-coding.github.io/Glove/nl/) · [Demo’s bekijken](https://arpanjot-coding.github.io/Glove/demos/) · [Handleiding openen](https://arpanjot-coding.github.io/Glove/setup/)

![Windows-interface van Glove voor bestandsdeling en Android-meldingen](../assets/glove-app.webp)

## Glove installeren op Windows

Zoek bij Assets van een GitHub-release naar Glove-Setup-0.2.0-x64.exe. Download en start het installatieprogramma zodra het beschikbaar is. De preview is niet digitaal ondertekend. Pak voor de draagbare versie Glove-Portable-0.2.0-x64.zip volledig uit en start Glove.exe vanuit de uitgepakte map.

[Windows-releases bekijken](https://github.com/arpanjot-coding/Glove/releases)

## Bestanden delen via wifi

Start een deelsessie en scan de QR-code met de camera van je telefoon. Via de browser kun je bestanden uploaden en downloaden. Iedereen met de link heeft toegang via onversleutelde lokale HTTP. Gebruik een vertrouwd privénetwerk en stop de sessie na afloop.

**Personal → File sharing → Start file sharing** · [Handleiding openen](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android-meldingen lezen en beantwoorden

Scan op Android 11 of hoger de QR-code in Glove Companion en vergelijk de codes op beide apparaten. Geef toegang tot meldingen en kies welke apps mogen delen. Je kunt antwoorden als de melding zelf een antwoordoptie heeft.

[Android-APK downloaden](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android spiegelen en testen

Selecteer in Developer de map met de apart geïnstalleerde officiële scrcpy-tools. Schakel voor wifi op Android 11 of hoger draadloze foutopsporing in en scan de QR-code in het koppelmenu van Android.

Gebruik voor een USB-test een datakabel, schakel USB-foutopsporing in en accepteer de sleutel van deze pc op de ontgrendelde telefoon. Controleer of adb devices -l de status device toont. Koppelen via wifi gebeurt afzonderlijk in het menu voor draadloze foutopsporing.

### MCP

De Windows-versie bevat de MCP-runtime. Kies onder Developer → MCP testing het apparaat en kopieer de configuratie naar je lokale client. Begin met android_list_devices en android_screenshot. Kies voor een app-test de toegestane APK en de te starten app-ID in Glove en roep android_install_apk en android_launch_app aan. Geef apart toestemming voor tikken, vegen en teruggaan. De client kan schermafbeeldingen naar de modelaanbieder sturen.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Grenzen van de preview

iPhone-schermweergave is experimenteel en gericht op iOS 27 of hoger. Safari moet een schermkiezer aanbieden. Controleer de vingerafdruk voordat je het certificaat vertrouwt. Weergave op een fysieke iPhone moet nog worden getest.

[Handleiding openen](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Uit de broncode bouwen

Open PowerShell op een Windows x64-pc en voer de volgende stappen uit.

1. Installeer Git en Node.js 24 of hoger.
2. Kloon de repository en installeer de afhankelijkheden.
3. Bouw en start Glove en verbind de telefoon met hetzelfde privénetwerk als de pc.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Bijdragen en testen

Voer na het installeren van de afhankelijkheden npm test en npm run build uit. Vermeld bij een foutmelding de systeemversies en stappen om het probleem te reproduceren. Laat privéschermafbeeldingen en koppelcodes weg. Glove gebruikt de MIT-licentie. Onderdelen van derden behouden hun eigen licentie.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
