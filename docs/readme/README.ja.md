<!-- Generated from docs/locales/ja.json by scripts/build-site-locales.mjs. -->
# Windows 用 Glove | ファイル転送・Android 通知・画面ミラーリング

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · **日本語** · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Wi‑Fi でファイルを送受信し、PC から Android の通知を確認できます。返信に対応した通知にはその場で返信できます。アプリのテストには開発者用ワークスペースを使えます。

[Windows 版 Glove の画面](https://arpanjot-coding.github.io/Glove/ja/) · [デモを見る](https://arpanjot-coding.github.io/Glove/demos/) · [セットアップガイド（英語）](https://arpanjot-coding.github.io/Glove/setup/)

![ファイル転送と Android 通知の項目がある Windows 版 Glove の画面。](../assets/glove-app.webp)

## Windows に Glove をインストールする

GitHub のリリースページで「Assets」を開き、Glove-Setup-0.2.0-x64.exe を探します。ファイルが公開されていれば、ダウンロードして実行します。このプレビュー版にはデジタル署名がありません。 ポータブル版では Glove-Portable-0.2.0-x64.zip をすべて展開してから、そのフォルダー内の Glove.exe を実行します。

[Windows 版のリリースを確認](https://github.com/arpanjot-coding/Glove/releases)

## ブラウザーでファイル転送

Android または iPhone のカメラで QR コードを読み取り、ブラウザーでファイルを送受信します。スマートフォンへのアプリのインストールは不要です。信頼できるプライベート Wi‑Fi を使ってください。ファイル転送には暗号化されていないローカル HTTP を使用します。

**Personal → File sharing → Start file sharing** · [セットアップガイド（英語）](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android の通知とクイック返信

Android 11 以降で Glove Companion を開き、QR コードでペアリングします。共有するアプリを選ぶと、返信に対応した通知に PC から返信できます。開発者向けオプションを有効にする必要はありません。

[Android APK をダウンロード](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android 開発ツール

開発者用ワークスペースでは、ワイヤレスデバッグと別途インストールした公式 scrcpy を使って Android の画面を表示・操作できます。ローカル MCP では、許可した Android 端末でアプリをテストできます。

USB でテストするにはデータ通信対応のケーブルを使い、USB デバッグを有効にします。ロックを解除した端末でこの PC の鍵を承認し、adb devices -l で状態が device になったことを確認します。Wi-Fi 接続ではワイヤレス デバッグのペア設定を別途行います。

### MCP

Windows 版に MCP ランタイムが含まれています。Developer → MCP testing で端末を選び、設定をローカルのクライアントにコピーします。まず android_list_devices と android_screenshot で接続を確認します。アプリのテストでは、Glove で許可する APK と起動するアプリ ID を指定し、android_install_apk と android_launch_app を実行します。タップ、スワイプ、戻る操作には別途入力の許可が必要です。クライアントがスクリーンショットをモデル提供元へ送信する場合があります。

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · プレビューの検証状況

Android エミュレーターでペアリングと返信を検証しました。実機のカメラでの QR コード読み取りは未検証です。iPhone の画面表示は iOS 27 以降を対象とした実験機能で、画面共有に対応する Safari が必要です。iPhone 実機での動作は未確認です。

[セットアップガイド（英語）](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## ソースコードから Glove を起動する

GitHub で公開しているソースコードからビルドする場合は、64 ビット版 Windows に Git と Node.js 24 以降をインストールしてください。

1. GitHub から Glove のリポジトリをクローンし、そのフォルダーを PowerShell で開きます。
2. npm ci で依存パッケージを入れ、node node_modules/electron/install.js で Electron をインストールします。
3. npm run build でアプリをビルドし、npm start で起動します。

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## 開発への参加とテスト

依存関係のインストール後に npm test と npm run build を実行してください。不具合を報告する際は OS のバージョンと再現手順を示し、個人情報を含む画面やペア設定コードは除いてください。Glove は MIT ライセンスで、外部の構成要素にはそれぞれのライセンスが適用されます。

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
