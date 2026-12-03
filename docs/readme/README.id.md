<!-- Generated from docs/locales/id.json by scripts/build-site-locales.mjs. -->
# Glove untuk Windows | Transfer berkas dan notifikasi Android

[English](../../README.md) · [العربية](README.ar.md) · [বাংলা](README.bn.md) · [Deutsch](README.de.md) · [Español](README.es.md) · [Français](README.fr.md) · [हिंदी](README.hi.md) · **Bahasa Indonesia** · [Italiano](README.it.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português (Brasil)](README.pt-br.md) · [Русский](README.ru.md) · [Svenska](README.sv.md) · [ไทย](README.th.md) · [Türkçe](README.tr.md) · [Українська](README.uk.md) · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Gunakan peramban di Android atau iPhone untuk bertukar berkas dengan PC. Dari Windows, Anda juga dapat membalas notifikasi Android dan menguji aplikasi pada perangkat yang diizinkan.

[Glove di Windows](https://arpanjot-coding.github.io/Glove/id/) · [Lihat demo](https://arpanjot-coding.github.io/Glove/demos/) · [Buka panduan](https://arpanjot-coding.github.io/Glove/setup/)

![Tampilan Glove di Windows dengan pilihan berbagi berkas dan notifikasi Android](../assets/glove-app.webp)

## Pasang Glove di Windows

Cari Glove-Setup-0.2.0-x64.exe di bagian Assets pada rilis GitHub. Jika tersedia, unduh dan jalankan pemasang. Pratinjau ini belum memiliki tanda tangan digital. Untuk versi portabel, ekstrak seluruh isi Glove-Portable-0.2.0-x64.zip lalu jalankan Glove.exe dari folder tersebut.

[Periksa rilis Windows](https://github.com/arpanjot-coding/Glove/releases)

## Kirim berkas melalui Wi-Fi

Mulai sesi berbagi lalu pindai kode QR dengan kamera ponsel. Buka tautan di peramban untuk mengunggah atau mengunduh berkas. Tautan memberikan akses melalui HTTP lokal tanpa enkripsi. Gunakan jaringan pribadi tepercaya dan hentikan sesi setelah selesai.

**Personal → File sharing → Start file sharing** · [Buka panduan](https://arpanjot-coding.github.io/Glove/setup/#files)

## Baca dan balas notifikasi Android

Pada Android 11 atau lebih baru, pindai QR di Glove Companion dan cocokkan kode di kedua layar. Berikan akses notifikasi dan pilih aplikasi yang boleh berbagi. Balasan dari PC tersedia jika notifikasi menyediakan tindakan balas.

[Unduh APK Android](../downloads/Glove-Companion-0.2.0.apk) · [Glove Companion](../../android/README.md)

**Personal → Notifications → Pair Android**

## Cerminkan layar dan uji Android

Pilih folder alat scrcpy resmi di ruang Developer. Untuk Wi-Fi pada Android 11 atau lebih baru, aktifkan proses debug nirkabel dan pindai QR melalui menu penyandingan Android.

Untuk pengujian USB, gunakan kabel data, aktifkan debug USB, lalu setujui kunci PC ini pada ponsel yang sudah dibuka kuncinya. Pastikan adb devices -l menampilkan status device. Untuk Wi-Fi, lakukan penyandingan secara terpisah dari menu debug nirkabel.

### MCP

Edisi Windows menyertakan runtime MCP. Di Developer → MCP testing, pilih perangkat lalu salin konfigurasi ke klien lokal. Mulai dengan android_list_devices dan android_screenshot. Untuk menguji aplikasi, pilih APK yang diizinkan dan ID aplikasi yang akan dibuka di Glove, lalu panggil android_install_apk dan android_launch_app. Izin input terpisah diperlukan untuk mengetuk, mengusap, dan kembali. Klien dapat mengirim tangkapan layar ke penyedia modelnya.

[MCP](../MCP.md) · [Codex](../MCP.md#codex) · [Claude Code](../MCP.md#claude-code) · [VS Code](../MCP.md#vs-code-and-other-clients) · [Glove mobile QA](../../skills/glove-mobile-qa/SKILL.md)

## iPhone · Batasan pratinjau

Tampilan layar iPhone bersifat eksperimental dan menargetkan iOS 27 atau lebih baru. Safari harus mendukung pemilih layar. Cocokkan sidik jari sertifikat sebelum memercayainya. Pemutaran pada iPhone fisik masih perlu diuji.

[Buka panduan](https://arpanjot-coding.github.io/Glove/setup/#iphone) · [QA](../VERIFICATION.md)

## Jalankan dari kode sumber

Buka PowerShell pada PC Windows x64 untuk membangun pratinjau dari sumber.

1. Pasang Git dan Node.js versi 24 atau lebih baru.
2. Klon repositori dan pasang dependensi.
3. Bangun dan jalankan Glove, lalu sambungkan PC dan ponsel ke jaringan pribadi yang sama.

```powershell
git clone https://github.com/arpanjot-coding/Glove.git
cd Glove
npm ci
node node_modules/electron/install.js
npm run build
npm start
```

## Kontribusi dan pengujian

Setelah memasang dependensi, jalankan npm test dan npm run build. Saat melaporkan masalah, tuliskan versi sistem dan langkah untuk mengulanginya. Jangan sertakan tangkapan layar pribadi atau kode penyandingan. Glove memakai lisensi MIT dan komponen pihak ketiga mempertahankan lisensinya masing-masing.

[GitHub Issues](https://github.com/arpanjot-coding/Glove/issues) · [MIT](../../LICENSE) · [Third-party notices](../../THIRD-PARTY-NOTICES.txt)
