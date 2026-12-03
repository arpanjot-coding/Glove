<!-- Generated from docs/locales/fr.json by scripts/build-site-locales.mjs. -->
# Glove pour Windows – Fichiers et notifications Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · **Français** · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Échangez des fichiers entre votre téléphone et votre PC, répondez aux notifications Android compatibles et testez des applications Android avec MCP en local.

[Glove sur Windows](https://arpanjot-coding.github.io/Glove/fr/) · [Voir les démonstrations](https://arpanjot-coding.github.io/Glove/demos/) · [Ouvrir le guide](https://arpanjot-coding.github.io/Glove/setup/)

![Interface Windows de Glove avec les options de notifications Android et de transfert de fichiers](../assets/glove-app.webp)

## Installer Glove sous Windows

Dans la rubrique « Assets » des versions publiées sur GitHub, cherchez Glove-Setup-0.2.0-x64.exe. Si le fichier est disponible, téléchargez-le et exécutez-le. Cette version préliminaire n’est pas signée. Pour la version portable, extrayez tout le contenu de Glove-Portable-0.2.0-x64.zip puis lancez Glove.exe depuis le dossier obtenu.

[Consulter les versions Windows](https://github.com/arpanjot-coding/Glove/releases)

## Transférez vos fichiers par Wi-Fi

Scannez le QR code avec l’appareil photo de votre téléphone Android ou de votre iPhone. Le navigateur du téléphone suffit pour envoyer et recevoir des fichiers. Les échanges passent par une connexion HTTP locale sans chiffrement. Utilisez un réseau Wi-Fi privé de confiance.

**Personal → File sharing → Start file sharing** · [Ouvrir le guide](https://arpanjot-coding.github.io/Glove/setup/#files)

## Lisez vos notifications Android et répondez-y

Associez Glove Companion par QR code sur Android 11 ou version ultérieure. Choisissez les applications dont vous voulez recevoir les notifications. Si une notification propose une réponse, vous pouvez répondre depuis le PC. Les options pour les développeurs peuvent rester désactivées dans l’espace Personal.

[Télécharger l’APK Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Contrôlez et testez Android depuis Windows

L’espace Developer permet d’afficher et de contrôler par Wi-Fi l’écran d’un appareil Android autorisé. Installez séparément les outils officiels de scrcpy et activez le débogage sans fil. MCP en local permet de prendre des captures et de tester des interactions.

Pour tester en USB, utilisez un câble de données, activez le débogage USB et acceptez la clé du PC sur le téléphone déverrouillé. Vérifiez que la commande adb devices -l affiche l’état device. L’association sans fil se fait séparément dans les réglages de débogage sans fil.

### MCP

Le logiciel Windows inclut le moteur MCP. Dans Developer → MCP testing, choisissez l’appareil et copiez la configuration dans votre client local. Commencez par android_list_devices et android_screenshot. Pour tester une application, choisissez l’APK autorisé et l’identifiant de l’application à ouvrir dans Glove, puis appelez android_install_apk et android_launch_app. Les pressions, balayages et retours demandent une autorisation de saisie distincte. Le client peut envoyer les captures à son fournisseur de modèle.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · État de la version préliminaire

L’affichage de l’écran de l’iPhone est expérimental. Il nécessite une version de Safari compatible avec le partage d’écran et vise iOS 27 ou une version ultérieure. L’association par QR code sur un téléphone Android physique et l’affichage de l’écran d’un iPhone restent à vérifier.

[Ouvrir le guide](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Lancez la version préliminaire depuis le code source

Le code source est public et distribué sous licence MIT. Suivez ces étapes sur un PC Windows x64.

1. Installez Git et Node.js 24 ou une version ultérieure sur votre PC.
2. Clonez le dépôt Glove et installez les dépendances.
3. Lancez Glove et connectez le téléphone au même réseau Wi-Fi privé.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Contribuer et tester

Après l’installation des dépendances, lancez npm test puis npm run build. Pour signaler un problème, indiquez les versions des systèmes et les étapes de reproduction, sans captures privées ni codes d’association. Glove est sous licence MIT. Les composants tiers conservent leurs licences.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
