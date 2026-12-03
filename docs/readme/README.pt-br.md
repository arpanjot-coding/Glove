<!-- Generated from docs/locales/pt-br.json by scripts/build-site-locales.mjs. -->
# Glove para Windows | Arquivos, notificações e testes Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · **Português (Brasil)** · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Envie arquivos para um Android ou iPhone pelo navegador, responda a notificações compatíveis e teste apps Android a partir do PC.

[Glove no Windows](https://arpanjot-coding.github.io/Glove/pt-br/) · [Ver demonstrações](https://arpanjot-coding.github.io/Glove/demos/) · [Abrir o guia](https://arpanjot-coding.github.io/Glove/setup/)

![Interface do Glove no Windows com opções de transferência de arquivos e notificações do Android](../assets/glove-app.webp)

## Instalar o Glove no Windows

Procure Glove-Setup-0.2.0-x64.exe na seção Assets de uma versão publicada no GitHub. Quando disponível, baixe e execute o instalador. A prévia não tem assinatura digital. Para usar a versão portátil, extraia todo o conteúdo de Glove-Portable-0.2.0-x64.zip e execute Glove.exe a partir dessa pasta.

[Consultar versões para Windows](https://github.com/arpanjot-coding/Glove/releases)

## Transfira arquivos por Wi-Fi

Inicie uma sessão e leia o QR com a câmera do celular. Use o navegador para enviar e baixar arquivos. O endereço dá acesso à sessão por HTTP sem criptografia. Use uma rede privada de confiança e encerre o compartilhamento ao terminar.

**Personal → File sharing → Start file sharing** · [Abrir o guia](https://arpanjot-coding.github.io/Glove/setup/#files)

## Responda a notificações do Android

No Android 11 ou posterior, leia o QR no Glove Companion, compare o código nos dois aparelhos e escolha os apps autorizados. É possível responder quando a própria notificação oferece essa opção.

[Baixar APK para Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Espelhe e teste o Android no PC

Selecione no espaço Developer a pasta das ferramentas oficiais do scrcpy. Para usar Wi-Fi, ative a depuração sem fio no Android 11 ou posterior e leia o QR no menu de pareamento do sistema.

Para testar por USB, use um cabo de dados, ative a depuração USB e aceite a chave deste PC no celular desbloqueado. Confira se adb devices -l mostra o estado device. O pareamento por Wi-Fi é feito separadamente no menu de depuração sem fio.

### MCP

A versão para Windows inclui o runtime do MCP. Em Developer → MCP testing, escolha o dispositivo e copie a configuração para o cliente local. Comece com android_list_devices e android_screenshot. Para testar um app, selecione no Glove o APK autorizado e o ID do app a abrir e use android_install_apk e android_launch_app. Toques, gestos e a ação de voltar exigem autorização de entrada separada. O cliente pode enviar capturas de tela ao provedor do modelo.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Limitações da prévia

A visualização da tela do iPhone é experimental, requer um seletor de captura compatível no Safari e tem como alvo o iOS 27 ou posterior. Confira a impressão digital do certificado antes de confiar nele. A reprodução em um iPhone físico ainda precisa ser verificada.

[Abrir o guia](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Executar a partir do código-fonte

Para compilar a prévia em um PC com Windows x64, abra o PowerShell e siga estas etapas.

1. Instale o Git e o Node.js 24 ou posterior.
2. Clone o repositório e instale as dependências.
3. Compile, abra o Glove e conecte o celular e o PC à mesma rede privada.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Contribuições e testes

Após instalar as dependências, execute npm test e npm run build. Ao relatar um problema, inclua as versões dos sistemas e os passos para reproduzi-lo. Omita capturas privadas e códigos de pareamento. O Glove usa a licença MIT e os componentes externos mantêm as respectivas licenças.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
