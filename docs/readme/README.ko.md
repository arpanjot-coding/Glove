<!-- Generated from docs/locales/ko.json by scripts/build-site-locales.mjs. -->
# Windows용 Glove | 파일 전송, Android 알림 및 앱 테스트

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · **한국어** · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Android나 iPhone의 브라우저로 파일을 주고받고, 답장을 지원하는 Android 알림에 응답하거나 PC에서 Android 앱을 테스트하세요.

[Windows용 Glove](https://arpanjot-coding.github.io/Glove/ko/) · [데모 보기](https://arpanjot-coding.github.io/Glove/demos/) · [안내서 열기](https://arpanjot-coding.github.io/Glove/setup/)

![Android 알림 설정과 파일 전송을 보여 주는 Glove의 Windows 화면](../assets/glove-app.webp)

## Windows에 Glove 설치

GitHub 릴리스의 Assets 항목에서 Glove-Setup-0.2.0-x64.exe를 찾으세요. 파일이 제공되면 내려받아 실행합니다. 미리 보기 설치 프로그램에는 디지털 서명이 없습니다. 포터블 버전은 Glove-Portable-0.2.0-x64.zip 전체를 압축 해제한 뒤 해당 폴더에서 Glove.exe를 실행하세요.

[Windows 릴리스 확인](https://github.com/arpanjot-coding/Glove/releases)

## Wi-Fi로 파일 주고받기

공유를 시작하고 휴대전화 카메라로 QR 코드를 스캔하세요. 브라우저에서 파일을 올리거나 내려받을 수 있습니다. 링크가 있는 사람은 암호화되지 않은 로컬 HTTP로 접속할 수 있으므로 신뢰하는 사설 네트워크를 사용하고 전송 후 공유를 종료하세요.

**Personal → File sharing → Start file sharing** · [안내서 열기](https://arpanjot-coding.github.io/Glove/setup/#files)

## Android 알림 확인 및 답장

Android 11 이상에서 Glove Companion으로 QR 코드를 스캔하고 두 화면의 코드를 확인하세요. 알림 접근 권한을 부여한 후 공유할 앱을 선택합니다. 알림에 답장 기능이 있으면 Windows에서 답할 수 있습니다.

[Android APK 다운로드](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Android 화면 미러링 및 테스트

공식 scrcpy 도구를 별도로 설치하고 Developer에서 해당 폴더를 선택하세요. Wi-Fi로 연결할 때는 Android 11 이상의 무선 디버깅 메뉴에서 페어링용 QR 코드를 스캔합니다.

USB로 테스트할 때는 데이터 케이블을 사용해 USB 디버깅을 켜고 잠금 해제한 휴대전화에서 이 PC의 키를 허용하세요. adb devices -l의 상태가 device인지 확인합니다. Wi-Fi 페어링은 무선 디버깅 메뉴에서 별도로 진행합니다.

### MCP

Windows 버전에는 MCP 런타임이 포함되어 있습니다. Developer → MCP testing에서 기기를 선택하고 설정을 로컬 클라이언트에 복사하세요. 먼저 android_list_devices와 android_screenshot으로 연결을 확인하세요. 앱을 테스트하려면 Glove에서 허용할 APK와 실행할 앱 ID를 선택한 후 android_install_apk와 android_launch_app을 호출하세요. 탭, 스와이프, 뒤로 가기는 별도의 입력 허용이 필요합니다. 클라이언트가 스크린샷을 모델 제공업체로 보낼 수 있습니다.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · 미리 보기 지원 범위

iPhone 화면 보기는 iOS 27 이상을 대상으로 하는 실험 기능입니다. Safari가 화면 선택기를 지원해야 합니다. 인증서를 신뢰하기 전에 지문을 대조하세요. 실제 iPhone 재생은 아직 검증되지 않았습니다.

[안내서 열기](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## 소스 코드로 실행

Windows x64 PC에서 PowerShell을 열고 다음 순서로 실행하세요.

1. Git과 Node.js 24 이상을 설치합니다.
2. 저장소를 복제하고 의존성을 설치합니다.
3. 앱을 빌드해 실행하고 휴대전화와 PC를 같은 사설 네트워크에 연결합니다.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## 기여 및 테스트

의존성 설치 후 npm test와 npm run build를 실행합니다. 문제를 보고할 때는 운영체제 버전과 재현 절차를 적고 개인 화면이나 페어링 코드는 제외하세요. Glove에는 MIT 라이선스가 적용되며 외부 구성 요소는 각자의 라이선스를 따릅니다.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
