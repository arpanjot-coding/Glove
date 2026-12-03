<!-- Generated from docs/locales/it.json by scripts/build-site-locales.mjs. -->
# Glove per Windows – File e notifiche Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · **Italiano** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Scambia file tra telefono e PC, rispondi alle notifiche Android che lo consentono e prova le app Android con MCP in locale.

[Glove su Windows](https://arpanjot-coding.github.io/Glove/it/) · [Guarda le demo](https://arpanjot-coding.github.io/Glove/demos/) · [Apri la guida](https://arpanjot-coding.github.io/Glove/setup/)

![Interfaccia Windows di Glove con le opzioni per le notifiche Android e il trasferimento di file](../assets/glove-app.webp)

## Installa Glove su Windows

Cerca Glove-Setup-0.2.0-x64.exe nella sezione «Assets» delle versioni pubblicate su GitHub. Quando è disponibile, scarica il file ed eseguilo. Questa versione di anteprima è priva di firma digitale. Per la versione portatile, estrai tutto il contenuto di Glove-Portable-0.2.0-x64.zip e avvia Glove.exe dalla cartella estratta.

[Consulta le versioni per Windows](https://github.com/arpanjot-coding/Glove/releases)

## Trasferisci file via Wi-Fi

Inquadra il codice QR con la fotocamera del tuo telefono Android o iPhone. Per inviare e ricevere file ti basta il browser del telefono. Il trasferimento avviene via HTTP locale senza cifratura. Usa una rete Wi-Fi privata e affidabile.

**Personal → File sharing → Start file sharing** · [Apri la guida](https://arpanjot-coding.github.io/Glove/setup/#files)

## Leggi le notifiche Android e rispondi

Abbina Glove Companion con un codice QR su Android 11 o versioni successive. Scegli quali app possono condividere le loro notifiche. Se la notifica offre un’opzione per rispondere, puoi farlo dal PC. Le opzioni sviluppatore possono rimanere disattivate nello spazio Personal.

[Scarica l’APK per Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Controlla e prova Android da Windows

Nello spazio Developer puoi visualizzare e controllare via Wi-Fi lo schermo di un dispositivo Android autorizzato. Installa a parte gli strumenti ufficiali scrcpy e attiva il debug wireless. Con MCP in locale puoi acquisire schermate e provare le interazioni.

Per i test via USB, collega un cavo dati, abilita il debug USB e accetta la chiave del PC sul telefono sbloccato. Verifica che adb devices -l mostri lo stato device. Per il Wi-Fi l’associazione avviene separatamente dal menu di debug wireless.

### MCP

L’edizione Windows include il runtime MCP. In Developer → MCP testing scegli il dispositivo e copia la configurazione nel client locale. Inizia con android_list_devices e android_screenshot. Per provare un’app, seleziona in Glove l’APK autorizzato e l’ID dell’app da aprire, quindi richiama android_install_apk e android_launch_app. Per tocchi, scorrimenti e Indietro abilita separatamente l’input. Il client può inviare le schermate al proprio fornitore del modello.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Stato dell’anteprima

La visualizzazione dello schermo dell’iPhone è sperimentale. Richiede una versione di Safari compatibile con la condivisione dello schermo ed è pensata per iOS 27 o versioni successive. Restano da verificare l’abbinamento via QR su un dispositivo Android fisico e la visualizzazione dello schermo di un iPhone.

[Apri la guida](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Avvia l’anteprima dal codice sorgente

Il codice sorgente è pubblico e distribuito con licenza MIT. Segui questi passaggi su un PC Windows x64.

1. Installa Git e Node.js 24 o una versione successiva sul PC.
2. Clona il repository di Glove e installa le dipendenze.
3. Avvia Glove e collega il telefono alla stessa rete Wi-Fi privata.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Contributi e test

Dopo aver installato le dipendenze, esegui npm test e npm run build. Quando segnali un problema indica le versioni dei sistemi e i passaggi per riprodurlo, omettendo schermate private e codici di associazione. Glove usa la licenza MIT e i componenti esterni mantengono le proprie licenze.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
