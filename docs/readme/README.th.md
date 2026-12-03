<!-- Generated from docs/locales/th.json by scripts/build-site-locales.mjs. -->
# Glove สำหรับ Windows | โอนไฟล์และตอบการแจ้งเตือน Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · [Bahasa Indonesia](README.id.md) · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · **ไทย** · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

ส่งและรับไฟล์ผ่าน Wi‑Fi ดูการแจ้งเตือน Android จากพีซีและตอบกลับเมื่อมีตัวเลือกให้ตอบ หรือเปิดพื้นที่สำหรับนักพัฒนาเพื่อทดสอบแอป Android

[หน้าตา Glove บน Windows](https://arpanjot-coding.github.io/Glove/th/) · [ดูวิดีโอสาธิต](https://arpanjot-coding.github.io/Glove/demos/) · [คู่มือตั้งค่า (ภาษาอังกฤษ)](https://arpanjot-coding.github.io/Glove/setup/)

![หน้าต่าง Glove บน Windows แสดงตัวเลือกการโอนไฟล์และการแจ้งเตือน Android](../assets/glove-app.webp)

## ติดตั้ง Glove บน Windows

เปิดหน้า Releases บน GitHub แล้วมองหา Glove-Setup-0.2.0-x64.exe ในส่วน Assets หากมีไฟล์ให้ดาวน์โหลด ให้ดาวน์โหลดแล้วเรียกใช้ รุ่นทดลองนี้ไม่มีลายเซ็นดิจิทัล สำหรับรุ่นพกพา ให้แตกไฟล์ Glove-Portable-0.2.0-x64.zip ทั้งหมด แล้วเรียกใช้ Glove.exe จากโฟลเดอร์นั้น

[ดูรุ่นสำหรับ Windows](https://github.com/arpanjot-coding/Glove/releases)

## โอนไฟล์ผ่านเบราว์เซอร์

ใช้กล้อง Android หรือ iPhone สแกนคิวอาร์โค้ด แล้วเปิดลิงก์ในเบราว์เซอร์เพื่อส่งและรับไฟล์โดยไม่ต้องติดตั้งแอปบนโทรศัพท์ ใช้ Wi‑Fi ส่วนตัวที่เชื่อถือได้ การโอนไฟล์ใช้ HTTP แบบไม่เข้ารหัสบนเครือข่ายภายใน

**Personal → File sharing → Start file sharing** · [คู่มือตั้งค่า (ภาษาอังกฤษ)](https://arpanjot-coding.github.io/Glove/setup/#files)

## การแจ้งเตือน Android และการตอบกลับด่วน

จับคู่ Glove Companion บน Android 11 ขึ้นไปด้วยคิวอาร์โค้ด แล้วเลือกแอปที่จะแชร์การแจ้งเตือน ตอบกลับจากพีซีได้เมื่อการแจ้งเตือนมีตัวเลือกให้ตอบ โดยไม่ต้องเปิดตัวเลือกสำหรับนักพัฒนา

[ดาวน์โหลด APK สำหรับ Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## เครื่องมือสำหรับนักพัฒนา Android

ในพื้นที่สำหรับนักพัฒนา คุณสามารถแสดงและควบคุมหน้าจอ Android ผ่านการแก้ไขข้อบกพร่องแบบไร้สายและ scrcpy ทางการที่ติดตั้งแยกต่างหาก ใช้ MCP ในเครื่องเพื่อทดสอบอุปกรณ์ Android ที่อนุญาตแล้วได้

หากทดสอบผ่าน USB ให้ใช้สายรับส่งข้อมูล เปิดการแก้ไขข้อบกพร่อง USB แล้วปลดล็อกโทรศัพท์เพื่อยอมรับกุญแจของพีซีเครื่องนี้ ตรวจสอบว่า adb devices -l แสดงสถานะ device ส่วนการจับคู่ผ่าน Wi-Fi ให้ใช้เมนูการแก้ไขข้อบกพร่องแบบไร้สาย

### MCP

รุ่น Windows มีรันไทม์ MCP อยู่แล้ว ใน Developer → MCP testing ให้เลือกอุปกรณ์แล้วคัดลอกการตั้งค่าไปยังไคลเอนต์ในเครื่อง เริ่มด้วย android_list_devices และ android_screenshot เมื่อต้องการทดสอบแอป ให้เลือก APK ที่อนุญาตและระบุรหัสแอปที่จะเปิดใน Glove จากนั้นเรียก android_install_apk และ android_launch_app การแตะ ปัด และย้อนกลับต้องได้รับอนุญาตให้ป้อนคำสั่งแยกต่างหาก ไคลเอนต์อาจส่งภาพหน้าจอไปยังผู้ให้บริการโมเดล

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · สถานะการทดสอบรุ่นทดลอง

ทดสอบการจับคู่และตอบกลับบนอุปกรณ์ Android จำลองแล้ว การสแกนคิวอาร์โค้ดด้วยโทรศัพท์จริงยังรอการทดสอบ การดูหน้าจอ iPhone เป็นฟีเจอร์ทดลองสำหรับ iOS 27 ขึ้นไปและต้องใช้ Safari ที่รองรับการแชร์หน้าจอ ยังไม่ได้ทดสอบบน iPhone จริง

[คู่มือตั้งค่า (ภาษาอังกฤษ)](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## เรียกใช้ Glove จากซอร์สโค้ด

หากต้องการสร้าง Glove จากซอร์สโค้ดบน GitHub ให้ติดตั้ง Git และ Node.js 24 หรือใหม่กว่าบน Windows x64

1. โคลนที่เก็บโค้ด Glove จาก GitHub แล้วเปิดโฟลเดอร์นั้นใน PowerShell
2. ใช้ npm ci เพื่อติดตั้งแพ็กเกจที่จำเป็น จากนั้นใช้ node node_modules/electron/install.js เพื่อติดตั้ง Electron
3. ใช้ npm run build เพื่อสร้างแอป แล้วใช้ npm start เพื่อเปิดแอป

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## การมีส่วนร่วมและการทดสอบ

เมื่อติดตั้งแพ็กเกจที่จำเป็นแล้ว ให้รัน npm test และ npm run build หากรายงานปัญหา ให้ระบุรุ่นของระบบและขั้นตอนที่ทำให้เกิดปัญหาซ้ำ โดยไม่แนบภาพส่วนตัวหรือรหัสจับคู่ Glove ใช้สัญญาอนุญาต MIT ส่วนประกอบภายนอกใช้สัญญาอนุญาตของตนเอง

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
