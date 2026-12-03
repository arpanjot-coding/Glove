<!-- Generated from docs/locales/sv.json by scripts/build-site-locales.mjs. -->
# Glove för Windows | Fildelning och test av Android-appar

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · **Svenska** · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Skicka filer via webbläsaren i Android eller iPhone. Från datorn kan du också svara på aviseringar som stöder svar och testa appar på en godkänd Android-enhet.

[Glove i Windows](https://arpanjot-coding.github.io/Glove/sv/) · [Visa demonstrationer](https://arpanjot-coding.github.io/Glove/demos/) · [Öppna guiden](https://arpanjot-coding.github.io/Glove/setup/)

![Gloves Windows-gränssnitt med fildelning och Android-aviseringar](../assets/glove-app.webp)

## Installera Glove i Windows

Leta efter Glove-Setup-0.2.0-x64.exe under Assets på GitHubs sida för utgåvor. Om filen finns, hämta och kör installationsprogrammet. Förhandsversionen är inte digitalt signerad. För den portabla versionen, packa upp hela Glove-Portable-0.2.0-x64.zip och starta Glove.exe från den uppackade mappen.

[Visa utgåvor för Windows](https://github.com/arpanjot-coding/Glove/releases)

## Överför filer via wifi

Starta delningen och skanna QR-koden med telefonens kamera. Öppna länken i webbläsaren för att ladda upp och hämta filer. Alla som har länken kan komma åt sessionen via okrypterad lokal HTTP. Använd ett privat nätverk som du litar på och avsluta delningen när du är klar.

**Personal → File sharing → Start file sharing** · [Öppna guiden](https://arpanjot-coding.github.io/Glove/setup/#files)

## Läs och besvara Android-aviseringar

I Android 11 eller senare skannar du QR-koden med Glove Companion och jämför koderna på skärmarna. Ge åtkomst till aviseringar och välj vilka appar som får dela dem. Du kan svara från datorn om aviseringen har en svarsfunktion.

[Ladda ned Android-APK](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Spegla och testa Android

Installera de officiella scrcpy-verktygen separat och välj deras mapp under Developer. För wifi på Android 11 eller senare aktiverar du trådlös felsökning och skannar QR-koden i Androids parkopplingsmeny.

För USB-test behövs en datakabel. Aktivera USB-felsökning och godkänn datorns nyckel på den upplåsta telefonen. Kontrollera att adb devices -l visar statusen device. Parkoppling via wifi görs separat i menyn för trådlös felsökning.

### MCP

Windows-versionen innehåller körmiljön för MCP. Välj enhet under Developer → MCP testing och kopiera konfigurationen till din lokala klient. Börja med android_list_devices och android_screenshot. Välj den tillåtna APK-filen och app-ID:t som ska startas i Glove för att testa en app. Anropa sedan android_install_apk och android_launch_app. Tryck, svep och bakåtnavigering kräver separat inmatningsbehörighet. Klienten kan skicka skärmbilder till sin modellleverantör.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Förhandsversionens begränsningar

Visning av iPhone-skärmen är en experimentell funktion för iOS 27 eller senare. Safari måste erbjuda ett sätt att välja skärm för delning. Jämför certifikatets fingeravtryck innan du litar på det. Uppspelning på en fysisk iPhone återstår att verifiera.

[Öppna guiden](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Kör från källkoden

Öppna PowerShell på en dator med Windows x64 och följ stegen nedan.

1. Installera Git och Node.js 24 eller senare.
2. Klona projektet och installera beroendena.
3. Bygg och starta Glove. Anslut telefonen och datorn till samma privata nätverk.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Bidra och testa

Kör npm test och npm run build efter att du installerat beroendena. Ange systemversioner och steg för att återskapa problemet när du rapporterar ett fel. Utelämna privata skärmbilder och parkopplingskoder. Glove använder MIT-licensen och tredjepartskomponenter behåller sina egna licenser.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
