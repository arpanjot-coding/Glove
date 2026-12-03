<!-- Generated from docs/locales/vi.json by scripts/build-site-locales.mjs. -->
# Glove cho Windows – Truyền tệp và thông báo Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · **Tiếng Việt** · [简体中文](README.zh.md)

Truyền tệp giữa điện thoại và máy tính, trả lời các thông báo Android có hỗ trợ phản hồi và kiểm thử ứng dụng Android bằng MCP chạy cục bộ.

[Glove trên Windows](https://arpanjot-coding.github.io/Glove/vi/) · [Xem bản trình diễn](https://arpanjot-coding.github.io/Glove/demos/) · [Mở hướng dẫn](https://arpanjot-coding.github.io/Glove/setup/)

![Giao diện Glove trên Windows với các tùy chọn thông báo Android và truyền tệp](../assets/glove-app.webp)

## Cài đặt Glove trên Windows

Tìm Glove-Setup-0.2.0-x64.exe trong mục Assets của bản phát hành trên GitHub. Khi có tệp này, hãy tải xuống và chạy trình cài đặt. Bản xem trước này chưa có chữ ký số. Với bản di động, hãy giải nén toàn bộ Glove-Portable-0.2.0-x64.zip rồi chạy Glove.exe trong thư mục vừa giải nén.

[Xem các bản phát hành cho Windows](https://github.com/arpanjot-coding/Glove/releases)

## Truyền tệp qua Wi-Fi

Dùng camera của điện thoại Android hoặc iPhone để quét mã QR. Bạn chỉ cần trình duyệt trên điện thoại để gửi và nhận tệp. Tệp được truyền qua HTTP cục bộ không mã hóa. Hãy dùng mạng Wi-Fi riêng mà bạn tin cậy.

**Personal → File sharing → Start file sharing** · [Mở hướng dẫn](https://arpanjot-coding.github.io/Glove/setup/#files)

## Đọc và trả lời thông báo Android

Ghép đôi Glove Companion bằng mã QR trên Android 11 trở lên rồi chọn các ứng dụng được phép chia sẻ thông báo. Nếu thông báo có nút trả lời, bạn có thể phản hồi từ máy tính. Mục Personal hoạt động khi Tùy chọn nhà phát triển đang tắt.

[Tải APK cho Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Điều khiển và kiểm thử Android trên Windows

Trong mục Developer, bạn có thể chiếu và điều khiển màn hình của thiết bị Android đã cấp quyền qua Wi-Fi. Hãy cài riêng bộ công cụ scrcpy chính thức và bật gỡ lỗi không dây. MCP chạy cục bộ hỗ trợ chụp màn hình và kiểm thử thao tác.

Để kiểm thử qua USB, hãy dùng cáp truyền dữ liệu, bật gỡ lỗi USB và chấp nhận khóa của PC trên điện thoại đã mở khóa. Lệnh adb devices -l phải hiển thị trạng thái device. Khi dùng Wi-Fi, hãy ghép đôi riêng trong mục gỡ lỗi không dây.

### MCP

Bản Windows đã có môi trường chạy MCP. Trong Developer → MCP testing, chọn thiết bị và sao chép cấu hình vào máy khách cục bộ. Bắt đầu với android_list_devices và android_screenshot. Để thử ứng dụng, chọn APK được phép và ID ứng dụng cần mở trong Glove rồi gọi android_install_apk và android_launch_app. Bạn cần cấp riêng quyền nhập để chạm, vuốt và quay lại. Máy khách có thể gửi ảnh chụp màn hình đến nhà cung cấp mô hình.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Tình trạng bản xem trước

Tính năng xem màn hình iPhone đang trong giai đoạn thử nghiệm. Tính năng này cần Safari có hỗ trợ chia sẻ màn hình và hướng tới iOS 27 trở lên. Việc ghép đôi bằng mã QR trên điện thoại Android thật và xem màn hình iPhone vẫn cần được kiểm tra trên thiết bị.

[Mở hướng dẫn](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Chạy bản xem trước từ mã nguồn

Mã nguồn được công khai theo giấy phép MIT. Thực hiện các bước sau trên máy tính chạy Windows x64.

1. Cài đặt Git và Node.js 24 trở lên trên máy tính.
2. Sao chép kho mã nguồn Glove và cài đặt các gói phụ thuộc.
3. Khởi động Glove và kết nối điện thoại với cùng mạng Wi-Fi riêng.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Đóng góp và kiểm thử

Sau khi cài các gói phụ thuộc, chạy npm test và npm run build. Khi báo lỗi, hãy ghi phiên bản hệ điều hành và các bước tái hiện, đồng thời loại bỏ ảnh riêng tư và mã ghép đôi. Glove dùng giấy phép MIT. Các thành phần bên thứ ba giữ giấy phép riêng.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
