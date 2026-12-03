<!-- Generated from docs/locales/pl.json by scripts/build-site-locales.mjs. -->
# Glove dla Windows | Przesyłanie plików i testowanie aplikacji Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · **Polski** · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Wymieniaj pliki przez przeglądarkę telefonu z Androidem lub iPhone’a. Na komputerze możesz też odpowiadać na obsługiwane powiadomienia i testować aplikacje na autoryzowanym urządzeniu z Androidem.

[Glove w Windows](https://arpanjot-coding.github.io/Glove/pl/) · [Zobacz demonstracje](https://arpanjot-coding.github.io/Glove/demos/) · [Otwórz instrukcję](https://arpanjot-coding.github.io/Glove/setup/)

![Okno programu Glove w Windows z opcjami udostępniania plików i powiadomień Androida](../assets/glove-app.webp)

## Zainstaluj Glove w Windows

W sekcji Assets na stronie wydań GitHub poszukaj pliku Glove-Setup-0.2.0-x64.exe. Jeśli jest dostępny, pobierz i uruchom instalator. Wersja testowa nie ma podpisu cyfrowego. Aby użyć wersji przenośnej, rozpakuj całe archiwum Glove-Portable-0.2.0-x64.zip i uruchom Glove.exe z rozpakowanego katalogu.

[Sprawdź wydania dla Windows](https://github.com/arpanjot-coding/Glove/releases)

## Przesyłaj pliki przez Wi-Fi

Rozpocznij udostępnianie i zeskanuj kod QR aparatem telefonu. W przeglądarce możesz wysyłać i pobierać pliki. Łącze daje dostęp do sesji przez nieszyfrowany lokalny protokół HTTP. Używaj zaufanej sieci prywatnej i zakończ sesję po przesłaniu plików.

**Personal → File sharing → Start file sharing** · [Otwórz instrukcję](https://arpanjot-coding.github.io/Glove/setup/#files)

## Czytaj powiadomienia Androida i odpowiadaj na nie

Na Androidzie 11 lub nowszym zeskanuj kod QR w aplikacji Glove Companion, porównaj kody i wybierz aplikacje, którym zezwalasz na udostępnianie powiadomień. Możesz odpowiedzieć z komputera, jeśli dane powiadomienie obsługuje odpowiedzi.

[Pobierz APK na Androida](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Wyświetlaj ekran Androida i testuj aplikacje

W obszarze Developer wskaż katalog oddzielnie zainstalowanych oficjalnych narzędzi scrcpy. Aby połączyć urządzenie przez Wi-Fi, włącz debugowanie bezprzewodowe na Androidzie 11 lub nowszym i zeskanuj kod QR w menu parowania Androida.

Do testów przez USB użyj kabla do transmisji danych, włącz debugowanie USB i zaakceptuj klucz komputera na odblokowanym telefonie. Polecenie adb devices -l powinno pokazać stan device. Parowanie przez Wi-Fi odbywa się osobno w menu debugowania bezprzewodowego.

### MCP

Wydanie dla Windows zawiera środowisko MCP. W Developer → MCP testing wybierz urządzenie i skopiuj konfigurację do lokalnego klienta. Zacznij od android_list_devices i android_screenshot. Do testu aplikacji wybierz w Glove dozwolony plik APK i identyfikator uruchamianej aplikacji, po czym wywołaj android_install_apk oraz android_launch_app. Dotknięcia, przesunięcia i cofanie wymagają osobnej zgody na sterowanie. Klient może przesyłać zrzuty ekranu do dostawcy modelu.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Ograniczenia wersji testowej

Podgląd ekranu iPhone’a jest eksperymentalny i przeznaczony dla iOS 27 lub nowszego. Safari musi obsługiwać wybór ekranu do udostępnienia. Porównaj odcisk certyfikatu, zanim go zaakceptujesz. Podgląd na fizycznym iPhonie wciąż wymaga weryfikacji.

[Otwórz instrukcję](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Uruchom z kodu źródłowego

Otwórz PowerShell na komputerze z Windows x64 i wykonaj poniższe kroki.

1. Zainstaluj Git i Node.js w wersji co najmniej 24.
2. Sklonuj repozytorium i zainstaluj zależności.
3. Zbuduj i uruchom Glove. Połącz telefon z tą samą siecią prywatną co komputer.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Współpraca i testy

Po zainstalowaniu zależności uruchom npm test oraz npm run build. W zgłoszeniu błędu podaj wersje systemów i kroki odtworzenia problemu. Pomiń prywatne zrzuty ekranu i kody parowania. Kod Glove jest objęty licencją MIT, a zewnętrzne składniki zachowują własne licencje.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
