<!-- Generated from docs/locales/zh.json by scripts/build-site-locales.mjs. -->
# Glove Windows 版 | 手机文件互传、Android 通知与无线投屏

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · **简体中文**

通过 Wi‑Fi 互传文件，在电脑上查看安卓通知并回复提供快捷回复选项的消息，或进入开发者工作区测试 Android 应用。

[Windows 版 Glove 界面](https://arpanjot-coding.github.io/Glove/zh/) · [观看演示](https://arpanjot-coding.github.io/Glove/demos/) · [设置指南（英文）](https://arpanjot-coding.github.io/Glove/setup/)

![Windows 版 Glove 界面中的文件传输和安卓通知选项。](../assets/glove-app.webp)

## 在 Windows 上安装 Glove

在 GitHub 发布页面的“Assets”下查找 Glove-Setup-0.2.0-x64.exe。如果有该文件，请下载并运行安装程序。此预览版未经过数字签名。 如需使用便携版，请完整解压 Glove-Portable-0.2.0-x64.zip，再从解压后的文件夹中运行 Glove.exe。

[查看 Windows 版本](https://github.com/arpanjot-coding/Glove/releases)

## 通过浏览器互传文件

用安卓手机或 iPhone 的相机扫描二维码，再打开浏览器链接即可收发文件。手机无需安装应用。请使用可信的专用 Wi‑Fi，文件通过局域网中的未加密 HTTP 传输。

**Personal → File sharing → Start file sharing** · [设置指南（英文）](https://arpanjot-coding.github.io/Glove/setup/#files)

## 安卓通知和快捷回复

在 Android 11 或更高版本的手机上用 Glove Companion 扫码配对，然后选择要共享通知的应用。如果通知提供回复选项，就能直接在电脑上回复。此功能无需开启开发者选项。

[下载 Android APK](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android 开发者工具

在开发者工作区开启无线调试，并使用单独安装的官方 scrcpy 投屏和控制安卓设备。也可通过本地 MCP 在已授权的 Android 测试设备上测试应用。

通过 USB 测试时，请使用支持数据传输的数据线，启用 USB 调试，并在已解锁的手机上确认此电脑的密钥。运行 adb devices -l，确认设备状态为 device。通过 Wi-Fi 连接时，需要在无线调试菜单中另行配对。

### MCP

Windows 版本已包含 MCP 运行环境。在 Developer → MCP testing 中选择设备，将配置复制到本地客户端。先调用 android_list_devices 和 android_screenshot 检查连接。测试应用时，在 Glove 中选择允许安装的 APK，指定要启动的应用 ID，然后调用 android_install_apk 和 android_launch_app。点按、滑动和返回需要另外启用输入权限。客户端可能将屏幕截图发送给其模型提供商。

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · 预览版验证进度

已在 Android 模拟器上验证配对和通知回复，仍需使用实体手机验证扫码。iPhone 屏幕查看是面向 iOS 27 及以上版本的实验功能，需要支持屏幕共享的 Safari，尚未在实体 iPhone 上验证。

[设置指南（英文）](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## 从源代码运行 Glove

如需从 GitHub 上的源代码构建 Glove，请在 64 位 Windows 上安装 Git 和 Node.js 24 或更高版本。

1. 从 GitHub 克隆 Glove 仓库，然后在 PowerShell 中打开仓库目录。
2. 运行 npm ci 安装依赖，再运行 node node_modules/electron/install.js 安装 Electron。
3. 运行 npm run build 构建应用，然后运行 npm start 启动。

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## 参与开发与测试

安装依赖后，运行 npm test 和 npm run build。报告问题时请提供系统版本和复现步骤，隐去私人截图和配对码。Glove 采用 MIT 许可证，第三方组件保留各自的许可证。

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
